#!/usr/bin/env bash
# Render tiap slide jadi PNG 1080x1350 (macOS/Linux, Chrome).  Pakai: scripts/render.sh content/posts/01-x/slides.html content/posts/01-x/png
set -euo pipefail
HTML="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"; OUT="${2:-output}"; mkdir -p "$OUT"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
H=1350; grep -q 'class="slide reel' "$HTML" && H=1920
N=$(grep -oE '<section\b[^>]*class="[^"]*\bslide\b' "$HTML" | wc -l | tr -d ' ')
for i in $(seq 1 "$N"); do
  f="$OUT/$(printf 'slide-%02d.png' "$i")"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --allow-file-access-from-files \
    --window-size=1080,$H --virtual-time-budget=4000 --screenshot="$f" "file://$HTML?slide=$i" 2>/dev/null
  echo "OK  $f"
done
