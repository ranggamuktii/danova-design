#!/usr/bin/env bash
# Cek safe area & luber semua slide di satu post.  Pakai: scripts/check.sh content/posts/01-x/slides.html
HTML="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
"${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}" --headless=new --allow-file-access-from-files --virtual-time-budget=5000 --window-size=1080,1350 --dump-dom "file://$HTML?check=1" 2>/dev/null \
 | sed -n '/<pre id="check">/,/<\/pre>/p' | sed 's/<[^>]*>//g' | sort -u
