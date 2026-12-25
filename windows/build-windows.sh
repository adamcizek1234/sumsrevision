#!/bin/bash
# Builds the Windows version of GEM Revision into windows/dist:
#   GEM Revision Setup.exe     installer (per user, no admin rights needed; Start menu + desktop shortcut)
#   GEM Revision Portable.exe  runs without installing
# Needs Node/npm and Apple's Command Line Tools (for the icon). The build tools (Electron, electron-builder) are
# kept in ~/Library/Caches/gem-revision-windows, outside iCloud, and reused between builds.
# `sh windows/build-windows.sh --test` also runs the app on this Mac with --selftest (same code as on Windows).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WIN="$ROOT/windows"
WORK="$HOME/Library/Caches/gem-revision-windows"
STAGE="$WORK/app"

python3 "$ROOT/build.py"
[ -f "$ROOT/mac/fonts/fonts.css" ] || python3 "$ROOT/mac/fetch_fonts.py"

# Stage the app: wrapper code, the page (pointed at the bundled fonts instead of Google Fonts) and the fonts.
mkdir -p "$STAGE"
rm -rf "$STAGE/web" "$STAGE/build" "$STAGE/dist"
mkdir -p "$STAGE/web" "$STAGE/build"
cp "$WIN/main.js" "$WIN/preload.js" "$STAGE/"
python3 - "$WIN/package.json" "$STAGE/package.json" <<'PY'
import json, sys, time
p = json.load(open(sys.argv[1]))
t = time.localtime(); p["version"] = f"{t.tm_year}.{t.tm_mon}.{t.tm_mday}"
json.dump(p, open(sys.argv[2], "w"), indent=2)
PY
python3 - "$ROOT/lo-revision.html" "$STAGE/web/index.html" <<'PY'
import re, sys
page = open(sys.argv[1]).read()
page = re.sub(r'<link rel="preconnect"[^>]*>\n', "", page)
page, n = re.subn(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^"]*">', '<link rel="stylesheet" href="fonts/fonts.css">', page)
assert n == 1, "font stylesheet link not found"
open(sys.argv[2], "w").write(page)
PY
cp -R "$ROOT/mac/fonts" "$STAGE/web/fonts"

# Icon: the Mac app's artwork in a Windows style; electron-builder turns the 512 px PNG into an .ico.
swiftc -O -swift-version 5 -o "$WORK/make-icon" "$ROOT/mac/icon.swift" 2>/dev/null || swiftc -O -swift-version 5 -o "$WORK/make-icon" "$ROOT/mac/icon.swift"
"$WORK/make-icon" "$WORK/icon.iconset" --windows
cp "$WORK/icon.iconset/icon_256x256@2x.png" "$STAGE/build/icon.png"

# Build tools (versions pinned in windows/package.json), installed once into the cache.
cd "$STAGE"
npm install --no-audit --no-fund --loglevel=error >/dev/null
[ -d node_modules/electron/dist ] || node node_modules/electron/install.js  # newer npm skips the binary download

if [ "${1:-}" = "--test" ]; then
  echo "Self-test on this Mac (run twice to check progress is kept):"
  ./node_modules/.bin/electron . --selftest 2>/dev/null | grep '^{'
  ./node_modules/.bin/electron . --selftest 2>/dev/null | grep '^{'
fi

./node_modules/.bin/electron-builder --win --x64 --publish never >"$WORK/builder.log" 2>&1 || { tail -30 "$WORK/builder.log"; exit 1; }

mkdir -p "$WIN/dist"
rm -f "$WIN/dist/"*.exe
cp "$STAGE/dist/GEM Revision Setup.exe" "$STAGE/dist/GEM Revision Portable.exe" "$WIN/dist/"
cp "$WIN/How to install on Windows.txt" "$WIN/dist/"
for f in "$WIN/dist/"*.exe; do echo "Built: $f ($(du -h "$f" | cut -f1 | tr -d ' '))"; done
