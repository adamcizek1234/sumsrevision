# Anatomy spotter

- `stations.md`: every picture, pin and question. The format is explained at the top of the file.
- `img/*.avif` and `pins.json`: the pictures and where each pin sits. `build.py` puts both into the page.
- `img/*.whole.avif`: the second picture for the 102 views that are close-ups. It shows the same models from the same angle, with the rest
  of the limb or region in pale grey. `pins.json` holds where it sits (`@whole`: x, y, width, height in the close-up's units), so the app can
  zoom between the two. Stations on a 3D model open on the close-up; lab photos open whole. Grey parts are always drawn behind the model, so they can never cover a pin; they show position only.
- `tools/`: draws the pictures from the 3D models. The models themselves (`tools/mesh/`, 180 MB) aren't in the GitHub repo; make them
  again with `tools/extract.js` and `tools/extract-hra.js`. `node tools/all.js -ship` redraws all 116 in about a minute;
  add view names to redraw just those. Lines starting `!!` need looking at
  (known and fine: neck-front and carotids, where the real front of the skull covers the inside of the skull; and two skull-side pins). Review sheets go to the temp folder (`spotter-out`).

- `order.md`: the 168 "put in order" questions (arteries, veins, nerves, lymph, fluids, layers). One heading line gives the title, region, LO
  and the pin to show (first name found wins, lab photos preferred); the next gives the steps, split by ` > `, with an optional `{note}`; then
  `why:`. If a title names a side, the pin must be on that side: "from behind" views have the patient's left on the left. Changing a title
  changes the question's id, so its history starts again.
- `photos/*.avif` and `rhodri/data.json`: Rhodri Davies's lab photos and his questions, reworded, with a pin on each structure in place of
  the numbers. The photos are whole, as taken, and `build.py` checks their shape against `rhodri/shapes.json`.
  Photos must have even sides: the Mac writes large AVIFs in tiles, and Chrome shows those as blank if a side is odd. `build.py` checks this.

## Tests

`node tests/check-quiz.js` (questions and marking) and `sh tests/check-notes.sh` (on screen; runs the notes half, `check-spotter.js` and `check-signs.js` side
by side, about 25 seconds). The test window is off screen, so macOS runs its timers only once a second: wait with `sleep()`, not `setTimeout`.

## Models and licences

- Lab photos and the questions based on them: Rhodri Davies, Swansea GEM anatomy app
  (https://rhodridavies7.github.io/swansea-gem-anatomy/). The models shown belong to the medical school.
- Z-Anatomy 3D atlas by Lluis Vinent and contributors, CC BY-SA 4.0 (https://www.z-anatomy.com). The meshes in `tools/mesh/` were
  extracted from its FBX files with `tools/extract.js`. It is based on BodyParts3D.
- BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0: the spleen mesh, and the second opinion on the labels.
- Human Reference Atlas 3D reference organs, HuBMAP, CC BY 4.0 (https://humanatlas.io/3d-reference-library): the female pelvis and
  breast (system `hf` in `stations.md`), by Kristen Browne, Heidi Schlehlein and colleagues, from the Visible Human female. Read with
  `tools/extract-hra.js`. It is a different body from Z-Anatomy, so the two are never mixed in one picture.
- The Z-Anatomy pictures are adapted from it, so they are shared under CC BY-SA 4.0. The credit is on the spotter page in the app.

## How stations were checked

1. Every pin sits on a pixel that belongs to the named mesh (`stations.js` warns if not).
2. Mesh names were compared with BodyParts3D, an independently labelled set (`tools/bp.js`): 774 names matched, median distance
   1.15 cm. Every large mismatch was looked at. Wrong or misplaced meshes are not pinned.
3. Every picture was looked at, with its pins.
4. Nerve and action answers are tested against the muscle cards in `anatomy/`. `tests/check-quiz.js` (section 21) also checks
   that each model answer is marked right, that no question gives the structure away and that every LO exists.

## How the lab photo set was checked (2026-12-23)

1. All 650 lab pins were looked at against the number handwritten on the model and that model's key. Doubtful ones were compared with the
   Z-Anatomy 3D model from the same angle: opponens digiti minimi (ph97, 32) and levator ani (ph15; the ink there reads 17, which the key gives
   as obturator internus, but the muscle runs into pubococcygeus, 23) are right as pinned.
2. All 4,426 questions, answers and marking rules were read through. Doubtful facts were looked up (Kenhub, Elsevier, StatPearls, Wikipedia).
   Sources differ on the roots of flexor hallucis brevis (S1-S2 or S2-S3); the app uses S1-S2 throughout.
3. 214 questions and 3 pins were corrected. `was` in `rhodri/data.json` maps a reworded question to its old wording, so its id and saved
   progress stay. Section 21 of `tests/check-quiz.js` keeps the main fixes in place.

## Known gaps in the models

No external genitalia, and only the top end of the vagina. In the female model the labels of the front and back walls of the uterus look
swapped, so they are not used; the uterine artery stops at the uterus and does not reach the ovarian artery. Not pinned because the model is wrong or unclear: ulnar nerve in the forearm, parts of trapezius,
bile duct behind the pancreas, middle meningeal artery, vomer, nasolacrimal duct, internal jugular vein high in the neck.
