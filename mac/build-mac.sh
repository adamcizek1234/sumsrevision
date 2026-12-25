#!/bin/bash
# Builds dist/app.noindex/GEM Revision.app (a native window around lo-revision.html) and dist/GEM Revision.dmg.
# Needs only Apple's Command Line Tools. Rebuild after any change to notes, drugs or quiz files.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MAC="$ROOT/mac"
DIST="$ROOT/dist"
NAME="GEM Revision"
EXE="GEMRevision"
WORK="$(mktemp -d)"
APP="$WORK/app/$NAME.app"  # assembled and signed outside Documents: iCloud's file provider keeps adding Finder info there
trap 'rm -rf "$WORK"' EXIT

python3 "$ROOT/build.py"
[ -f "$MAC/fonts/fonts.css" ] || python3 "$MAC/fetch_fonts.py"

mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources/web" "$DIST"

# The page, pointed at the bundled fonts instead of Google Fonts.
python3 - "$ROOT/lo-revision.html" "$APP/Contents/Resources/web/index.html" <<'PY'
import re, sys
page = open(sys.argv[1]).read()
page = re.sub(r'<link rel="preconnect"[^>]*>\n', "", page)
page, n = re.subn(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^"]*">', '<link rel="stylesheet" href="fonts/fonts.css">', page)
assert n == 1, "font stylesheet link not found"
open(sys.argv[2], "w").write(page)
PY
cp -R "$MAC/fonts" "$APP/Contents/Resources/web/fonts"

# Universal binary (Apple silicon + Intel).
# Newer Command Line Tools ship the Swift back-compatibility libraries for arm64 only, so the Intel slice links without them
# (the app uses nothing they patch).
for arch in arm64 x86_64; do
  extra=""; [ "$arch" = x86_64 ] && extra="-runtime-compatibility-version none"
  swiftc -O -swift-version 5 $extra -target "$arch-apple-macos12.0" -o "$WORK/$EXE-$arch" "$MAC/main.swift" ||
    swiftc -O -swift-version 5 $extra -target "$arch-apple-macos12.0" -o "$WORK/$EXE-$arch" "$MAC/main.swift"  # retry: Documents files sometimes report a changed mtime mid-build
done
lipo -create -output "$APP/Contents/MacOS/$EXE" "$WORK/$EXE-arm64" "$WORK/$EXE-x86_64"

swiftc -O -swift-version 5 -o "$WORK/make-icon" "$MAC/icon.swift" || swiftc -O -swift-version 5 -o "$WORK/make-icon" "$MAC/icon.swift"
"$WORK/make-icon" "$WORK/AppIcon.iconset"
iconutil -c icns -o "$APP/Contents/Resources/AppIcon.icns" "$WORK/AppIcon.iconset"

sed -e "s/__VERSION__/$(date +%Y.%-m.%-d)/" -e "s/__BUILD__/$(date +%Y%m%d%H%M)/" "$MAC/Info.plist" > "$APP/Contents/Info.plist"
xattr -cr "$APP"  # Finder/provenance attributes on source files break codesign
codesign --force --deep --sign - "$APP"

# Disk image with the usual drag-to-Applications layout.
mkdir -p "$WORK/dmg"
cp -R "$APP" "$WORK/dmg/"
ln -s /Applications "$WORK/dmg/Applications"
cp "$MAC/How to open.txt" "$WORK/dmg/How to open.txt"
rm -f "$DIST/$NAME.dmg"
hdiutil create -volname "$NAME" -srcfolder "$WORK/dmg" -fs HFS+ -format UDZO "$DIST/$NAME.dmg" >/dev/null
# The app itself goes in a ".noindex" folder so Spotlight only lists the installed copy in /Applications.
rm -rf "$DIST/$NAME.app" "$DIST/app.noindex"; mkdir -p "$DIST/app.noindex"
ditto --noextattr --norsrc "$APP" "$DIST/app.noindex/$NAME.app"
echo "Built: $DIST/$NAME.dmg ($(du -h "$DIST/$NAME.dmg" | cut -f1 | tr -d ' '))"
