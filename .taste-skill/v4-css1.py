import sys
p = 'src/app/globals.css'
s = open(p, encoding='utf8').read()
mid = open('.taste-skill/v4-css1-mid.css', encoding='utf8').read()
a = s.index('/* ---- typography helpers ---- */')
b = s.index('/* 04 demo stack:')
s = s[:a] + mid + s[b:]


def cut(s, start_marker, end_marker):
    i = s.index(start_marker)
    j = s.index(end_marker, i)
    return s[:i] + s[j:]


s = cut(s, '/* ---- card hover sheen ---- */', '/* ---- hero scroll cue ---- */')
s = cut(s, '/* ---- hero scroll cue ---- */', '@media (prefers-reduced-motion: reduce) {')
s = s.replace('  .grain::before { animation: none; }\n', '')
i = s.index('  /* The desktop work gallery only reveals')
j = s.index('  *, *::before, *::after {', i)
s = s[:i] + s[j:]
s = s.replace('  *, *::before, *::after {',
              '  .preloader, .cursor-dot, .cursor-ring, .page-curtain { display: none !important; }\n  *, *::before, *::after {', 1)
open(p, 'w', encoding='utf8', newline='\n').write(s)
print('ok')
