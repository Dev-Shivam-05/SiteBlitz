// The radar's memory: one SQLite file (Node's built-in node:sqlite, same as bots/sitara/store.mjs).
// posted = every role that went into a WhatsApp queue, so a role is never queued twice (by key, by apply URL, and by
// company+title fingerprint); feeds = the last read of each rate-limited feed plus its jobs, so a run inside a feed's
// read limit reuses that read instead of calling the feed again.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export function openStore(file) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS posted (
      key TEXT PRIMARY KEY,
      fp TEXT NOT NULL,
      url TEXT NOT NULL,
      company TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      posted_at TEXT,
      queued_at TEXT NOT NULL,
      queue_file TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS posted_fp ON posted (fp);
    CREATE INDEX IF NOT EXISTS posted_url ON posted (url);
    CREATE TABLE IF NOT EXISTS feeds (
      name TEXT PRIMARY KEY,
      read_at INTEGER NOT NULL,
      jobs TEXT NOT NULL
    );
  `);

  const qKey = db.prepare('SELECT 1 FROM posted WHERE key = ? OR fp = ? OR url = ? LIMIT 1');
  const qInsert = db.prepare(`INSERT OR IGNORE INTO posted (key, fp, url, company, title, category, posted_at, queued_at, queue_file)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  // Always-open sign-up pages (partners.json) are the one exception to "never twice": the same key may be queued
  // again once its last queue is older than the repeat window, so the delivery group is not empty after month one.
  const qLastQueued = db.prepare('SELECT queued_at FROM posted WHERE key = ?');
  const qUpsert = db.prepare(`INSERT INTO posted (key, fp, url, company, title, category, posted_at, queued_at, queue_file)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(key) DO UPDATE SET queued_at = excluded.queued_at, queue_file = excluded.queue_file`);
  const qFeedGet = db.prepare('SELECT read_at, jobs FROM feeds WHERE name = ?');
  const qFeedPut = db.prepare('INSERT INTO feeds (name, read_at, jobs) VALUES (?, ?, ?) ON CONFLICT(name) DO UPDATE SET read_at = excluded.read_at, jobs = excluded.jobs');

  return {
    db,
    wasPosted: (job) => Boolean(qKey.get(job.key, job.fp, job.url)),
    // For evergreen roles: queued within the last `days` days (relative to nowMs)?
    postedWithin(job, days, nowMs = Date.now()) {
      const row = qLastQueued.get(job.key);
      return Boolean(row && nowMs - Date.parse(row.queued_at) < days * 24 * 3600 * 1000);
    },
    markPosted(jobs, { queuedAt = new Date().toISOString(), queueFile }) {
      db.exec('BEGIN');
      try {
        for (const j of jobs) {
          (j.evergreen ? qUpsert : qInsert).run(j.key, j.fp, j.url, j.company, j.title, j.category, j.postedMs ? new Date(j.postedMs).toISOString() : null, queuedAt, queueFile);
        }
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    },
    postedCount: () => db.prepare('SELECT COUNT(*) AS n FROM posted').get().n,
    feed(name) {
      const row = qFeedGet.get(name);
      return row ? { readAt: row.read_at, jobs: JSON.parse(row.jobs) } : null;
    },
    saveFeed: (name, readAt, jobs) => qFeedPut.run(name, readAt, JSON.stringify(jobs)),
    close: () => db.close(),
  };
}
