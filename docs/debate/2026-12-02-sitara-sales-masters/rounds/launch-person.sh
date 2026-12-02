#!/usr/bin/env bash
# One ChatGPT round for one sales master, in its own temporary-chat window (its own CHATGPT_DIR = own tab claim).
# Usage: launch-person.sh <NN> <slug> "<Full Name>" "<main work>" [pro|keep]
set -u
D="E:/Temp/SiteBlitz/docs/debate/2026-12-02-sitara-sales-masters"
NN="$1"; SLUG="$2"; NAME="$3"; WORK="$4"; EFFORT="${5:-pro}"
R="$D/rounds/$NN-$SLUG"
DRV="$HOME/.claude-os/debate/chatgpt_session.py"
mkdir -p "$R"
# The template holds no backslashes, so plain sed substitution is safe here.
sed -e "s|__NAME__|$NAME|g" -e "s|__WORK__|$WORK|g" "$D/person-topic-template.md" > "$R/topic.md"
export CHATGPT_DIR="$R"
py -3 "$DRV" pack "$R/01_claude.md" --system "$HOME/.claude-os/prompts/debate/sales-masters-research.md" \
  --topic "$R/topic.md" "$D/context-sitara.md" > "$R/run.log" 2>&1
if grep -qE '[^ [:space:]]https?://' "$R/01_claude.md"; then echo "URL glued to a character, check pack" >> "$R/run.log"; fi
timeout 180 py -3 "$DRV" new >> "$R/run.log" 2>&1 || { echo "NEW FAILED $?" >> "$R/run.log"; exit 3; }
py -3 "$DRV" send "$R/01_claude.md" "$R/01_chatgpt.md" --effort "$EFFORT" \
  --lead "Please answer the message above point by point." >> "$R/run.log" 2>&1
rc=$?
echo "SEND EXIT $rc" >> "$R/run.log"
exit $rc
