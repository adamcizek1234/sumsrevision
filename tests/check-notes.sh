#!/bin/sh
# Note-editing, spotter, spotter areas, backup, signs, quick-fire and side-tab checks in WebKit (the Mac app's engine): sh tests/check-notes.sh   (exits 1 on any failure)
# The five run side by side, each in its own fresh page, with a minute each.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$HERE")"
TMP="${TMPDIR:-/tmp}/lorev-notes-test"; mkdir -p "$TMP"
python3 - "$ROOT/lo-revision.html" "$TMP/test.html" <<'PY'
import sys
s = open(sys.argv[1]).read()
s = s.replace("  initSync();\n", "  window.__E = { cleanNote, textToHTML, notesT: () => notesT, loByKey, startSession, QS: () => QS, submit, override, learnAction, mine, RATE_ITEMS, srs: () => srs, goMode, qcfg: () => qcfg, snapSession, restoreSession, carryOn, histList, snzT: () => snzT, myT: () => myT, openMine, myQ: () => myQ, liveQs, state, spcfg: () => spcfg, backupText, store, sync, syncNote, spPlaces, SPA };\n  initSync();\n", 1)
open(sys.argv[2], "w").write(s)
PY
[ "$TMP/webkit-run" -nt "$HERE/webkit-run.swift" ] || swiftc -O -o "$TMP/webkit-run" "$HERE/webkit-run.swift" 2>/dev/null
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-spotter.js" > "$TMP/spotter.out" & SP=$!
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-signs.js" > "$TMP/signs.out" & SG=$!
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-nav.js" > "$TMP/nav.out" & NV=$!
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-areas.js" > "$TMP/areas.out" & AR=$!
OUT="$("$TMP/webkit-run" "$TMP/test.html" "$HERE/check-notes.js")"
wait $SP || true; wait $SG || true; wait $NV || true; wait $AR || true
OUT="$OUT
$(cat "$TMP/spotter.out")
$(cat "$TMP/signs.out")
$(cat "$TMP/nav.out")
$(cat "$TMP/areas.out")"
echo "$OUT"
case "$OUT" in *FAIL*|*ERROR*|*timeout*) echo "\nnote checks failed"; exit 1;; *) echo "\nall note checks passed";; esac
