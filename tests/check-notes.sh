#!/bin/sh
# Note-editing, spotter, spotter areas, labelled pictures, backup, signs, quick-fire and side-tab checks in WebKit (the Mac app's engine): sh tests/check-notes.sh   (exits 1 on any failure)
# The six run side by side, each in its own fresh page, with a minute each.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$HERE")"
TMP="${TMPDIR:-/tmp}/lorev-notes-test"; mkdir -p "$TMP"
python3 - "$ROOT/lo-revision.html" "$TMP/test.html" <<'PY'
import json, os, re, sys
s = open(sys.argv[1]).read()
s = s.replace("  initSync();\n", "  window.__E = { cleanNote, textToHTML, notesT: () => notesT, loByKey, startSession, QS: () => QS, submit, override, learnAction, mine, RATE_ITEMS, srs: () => srs, goMode, qcfg: () => qcfg, snapSession, restoreSession, carryOn, histList, snzT: () => snzT, myT: () => myT, openMine, myQ: () => myQ, liveQs, state, spcfg: () => spcfg, backupText, store, sync, syncNote, spPlaces, SPA };\n  initSync();\n", 1)
s = re.sub(r'<script type="text/plain" data-dgpack="\d+">.*?</script>\n?', "", s, flags=re.S)   # the labelled pictures themselves: 50 MB
open(sys.argv[2], "w").write(s)
# The same page with a small made-up set of labelled pictures, for check-diagrams.js. Pack 0 is in the page, pack 1 a file, and pack 9 missing.
folder = os.path.dirname(sys.argv[2]); os.makedirs(folder + "/diagrams", exist_ok=True)
data = json.loads(re.search(r'<script id="lo-data" type="application/json">(.*?)</script>', s, re.S)[1]); pic = data["spot"]["views"]["ph1"][4]
A, V, N, W = [100, 50, 60, 20], [100, 90, 60, 20], [100, 130, 60, 20], [20, 20, 30, 30]; need = data["quiz"]["need"][0]; other = next(r[0] for r in data["quiz"]["sa"] if r[0] != need)
dg = {"pics": [[0, "Test arteries", 400, 300, "abdomen", [22], 1, [W]], [0, "Test wrist", 400, 300, "upper", [0], 0, []], [1, "", 300, 300, "upper", [], 0, []], [0, "Test tilt", 400, 300, "upper", [0], 2, []], [9, "Test gone", 400, 300, "upper", [0], 0, []]],
  "pins": [[0, [A], "Splenic artery", "", "a", 2, 1, []], [0, [V], "Splenic vein", "", "v", 2, 0, []], [0, [N], "Coeliac plexus", "", "", 2, 0, []], [3, [[80, 90, 40, 20, 30, 100, 100]], "Radius", "", "b", 0, 0, []], [1, [], "Median nerve", "", "n", 0, 0, [2]], [4, [A], "Ulna", "", "b", 0, 0, []]],
  "qs": [["t1", 0, "a-107-1", "Name the artery labelled ?", "splenic artery / splenic", "Splenic artery", "", 1, 3], ["t2", 1, "a-107-1", "Name the vein labelled ?", "splenic vein / splenic", "Splenic vein", "", 1, 2], ["t3", 2, "a-107-1", "Name the structure labelled ?", "coeliac plexus", "Coeliac plexus", "", 1, 2],
    ["t4", 3, "y2-210-62", "Name the bone labelled ?", "radius", "Radius", "", 1, 2], ["t5", 4, "y2-210-62", "Which nerve is at risk here?", "median nerve / median", "Median nerve", "", 0, 3], ["t6", 5, "y2-210-62", "Name the bone labelled ?", "ulna", "Ulna", "", 1, 2],
    ["t7", 0, "a-107-1", "The artery labelled ? runs along an organ. Which one?", "pancreas", "The pancreas", "It runs along the top of it.", 0, 3], ["t8", 1, "a-107-1", "Which vein does the vein labelled ? join?", "superior mesenteric vein / smv", "The superior mesenteric vein", "", 0, 3]],
  "with": {need: [[1], [2]], other: [[], [0]]}}
s = s.replace("window.__E = {", "window.__E = { POOL, ITEM, inst, spPool, poolForG, poolFor, acfg: () => acfg, spGrade, itemText, qLabel, setUpto: v => { upto = { every: v }; },", 1)
s, n = re.subn(r"<script>window\.DIAGRAMS=.*?</script>", lambda m: "<script>window.DIAGRAMS = " + json.dumps(dg) + "</script>", s, count=1, flags=re.S); assert n == 1
open(folder + "/diagrams.html", "w").write(s + '<script type="text/plain" data-dgpack="0">' + json.dumps({i: pic for i in (0, 1, 3)}) + "</script>")
open(folder + "/diagrams/1.js", "w").write("dgPics(" + json.dumps({2: pic}) + ");")
PY
[ "$TMP/webkit-run" -nt "$HERE/webkit-run.swift" ] || swiftc -O -o "$TMP/webkit-run" "$HERE/webkit-run.swift" 2>/dev/null
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-spotter.js" > "$TMP/spotter.out" & SP=$!
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-signs.js" > "$TMP/signs.out" & SG=$!
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-nav.js" > "$TMP/nav.out" & NV=$!
"$TMP/webkit-run" "$TMP/test.html" "$HERE/check-areas.js" > "$TMP/areas.out" & AR=$!
"$TMP/webkit-run" "$TMP/diagrams.html" "$HERE/check-diagrams.js" > "$TMP/diagrams.out" & DG=$!
OUT="$("$TMP/webkit-run" "$TMP/test.html" "$HERE/check-notes.js")"
wait $DG || true; wait $SP || true; wait $SG || true; wait $NV || true; wait $AR || true
OUT="$OUT
$(cat "$TMP/spotter.out")
$(cat "$TMP/signs.out")
$(cat "$TMP/nav.out")
$(cat "$TMP/areas.out")
$(cat "$TMP/diagrams.out")"
echo "$OUT"
case "$OUT" in *FAIL*|*ERROR*|*timeout*) echo "\nnote checks failed"; exit 1;; *) echo "\nall note checks passed";; esac
