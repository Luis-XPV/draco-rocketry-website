#!/usr/bin/env bash
# Refresh the Graphify knowledge graph after code edits.
# Wired as a PostToolUse (Edit|Write|MultiEdit) hook in settings.local.json.
# Runs async; AST-only update (no API cost). Only fires for source-code files.

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
UV="$HOME/.local/bin/uv.exe"

# Extract the edited file path from the stdin JSON (no jq dependency).
PAYLOAD="$(cat)"
f="$(printf '%s' "$PAYLOAD" | grep -oE '"file_path"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed -E 's/.*"([^"]*)"$/\1/')"

case "$f" in
  *.ts|*.tsx|*.js|*.jsx|*.mjs|*.cjs)
    "$UV" run --with graphifyy -m graphify update "$ROOT" >/dev/null 2>&1
    ;;
esac
exit 0
