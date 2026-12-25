#!/usr/bin/env bash
# Regenerate docs/screenshots/<palette>-<mode>.png from index.html with headless Chrome.
#
#   scripts/screenshots.sh                 every palette, light and dark
#   scripts/screenshots.sh harbor dune     only the named palettes
#
# The palette list is read from theme.css, so a new palette is picked up
# without editing this file. Set CHROME to use a specific browser binary.
# The page loads Bootstrap and the fonts from their CDNs, so this needs network access.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WIDTH=1280
HEIGHT=1000

find_chrome() {
  if [ -n "${CHROME:-}" ]; then
    echo "$CHROME"
    return
  fi
  local candidate
  for candidate in \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    "/Applications/Chromium.app/Contents/MacOS/Chromium" \
    google-chrome google-chrome-stable chromium chromium-browser; do
    if [ -x "$candidate" ] || command -v "$candidate" > /dev/null 2>&1; then
      echo "$candidate"
      return
    fi
  done
  echo "No Chrome or Chromium found; set CHROME to the browser binary." >&2
  exit 1
}

CHROME_BIN="$(find_chrome)"

if [ "$#" -gt 0 ]; then
  PALETTES="$*"
else
  # Tide is the default palette; the others are the data-tide-palette blocks, in file order
  PALETTES="tide $(grep -o 'data-tide-palette="[a-z0-9-]*"\]' "$ROOT/theme.css" | cut -d'"' -f2 | awk '!seen[$0]++' | tr '\n' ' ')"
fi

PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
mkdir -p "$ROOT/docs/screenshots"

for palette in $PALETTES; do
  for mode in light dark; do
    out="$ROOT/docs/screenshots/$palette-$mode.png"
    "$CHROME_BIN" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
      --user-data-dir="$PROFILE" --window-size="$WIDTH,$HEIGHT" --virtual-time-budget=8000 \
      --screenshot="$out" "file://$ROOT/index.html?palette=$palette&mode=$mode" > /dev/null 2>&1
    if [ ! -s "$out" ]; then
      echo "failed: $out" >&2
      exit 1
    fi
    echo "wrote docs/screenshots/$palette-$mode.png"
  done
done
