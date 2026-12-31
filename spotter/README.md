# Anatomy spotter

- `stations.md`: every picture, pin and question. The format is explained at the top of the file.
- `img/*.avif` and `pins.json`: the pictures and where each pin sits. `build.py` puts both into the page.
- `img/*.whole.avif`: the second picture for the 146 views that are close-ups. It shows the same models from the same angle, with the rest
  of the limb or region in pale grey. `pins.json` holds where it sits (`@whole`: x, y, width, height in the close-up's units), so the app can
  zoom between the two. Stations on a 3D model open on the close-up; lab photos open whole. Grey parts are always drawn behind the model, so they can never cover a pin; they show position only.
- `tools/`: draws the pictures from the 3D models. The models themselves (`tools/mesh/`, 180 MB) aren't in the GitHub repo; make them
  again with `tools/extract.js`, `tools/extract-hra.js` and `tools/extract-lumc.js`. `node tools/all.js -ship` redraws all 164 in about a minute;
  add view names to redraw just those. Lines starting `!!` need looking at
  (known and fine: neck-front and carotids, where the real front of the skull covers the inside of the skull; and two skull-side pins). Review sheets go to the temp folder (`spotter-out`).

- `cut.txt`: structures left out because no learning outcome covers them. `build.py` drops their questions, their pins and their numbers in the
  guides. The questions stay in the source files, so deleting a line here brings a structure back.
- `areas.md`: the 53 organs and areas in the spotter builder, and which structures are in each, by type (muscle, nerve and so on). A new
  structure needs a place here: `build.py` lists any without one. It also says which names mean the same structure, so each is listed once.
- `guides.md`: every number in the university's guides to its 34 lab models (1,420), and the pin that shows it. The app uses it for
  "One model, every pin" and for the quiz setting "On the lab models", which is the default because the real spotter pins the models.
  A number our photos of the model don't show points to a stand-in: a 3D picture, or a photo of another lab model. A `-` means nothing shows
  it clearly yet, so its question names the structure and has no picture. When a new photo is added, point the number at its pin.
- `standins.md`: the 3D pictures drawn to stand in for missing photos, in the same format as `stations.md`.
- `order.md`: the 168 "put in order" questions (arteries, veins, nerves, lymph, fluids, layers). One heading line gives the title, region, LO
  and the pin to show (first name found wins, lab photos preferred); the next gives the steps, split by ` > `, with an optional `{note}`; then
  `why:`. If a title names a side, the pin must be on that side: "from behind" views have the patient's left on the left. Changing a title
  changes the question's id, so its history starts again.
- `names.md`: the accepted names for the "Name the pinned …" question that `build.py` adds to every pin without one.
- `nouns.txt`: what to call a pinned thing (valve, opening, part of the brain …) where a question says "the pinned structure". `build.py` puts the word in
  after it has made the ids. A question in `stations.md`, `rhodri.md`, `standins.md` or a title in `order.md` can end in `| was: <old wording>` to keep its id.
- `photos/*.avif` and `rhodri/data.json`: Rhodri Davies's lab photos and his questions, reworded, with a pin on each structure in place of
  the numbers. The photos are whole, as taken, and `build.py` checks their shape against `rhodri/shapes.json`.
  Photos must have even sides: the Mac writes large AVIFs in tiles, and Chrome shows those as blank if a side is odd. `build.py` checks this.

- The labelled pictures are in `../diagrams/`. Before the answer every label on one is covered, and the one asked about has a “?”. A picture with flag 2
  covers only that label, for tables and slides where the rest is needed to make sense of it.

## Tests

`node tests/check-quiz.js` (questions and marking) and `sh tests/check-notes.sh` (on screen; runs the notes half, `check-spotter.js`, `check-areas.js`
and the others side by side, about 25 seconds). The test window is off screen, so macOS runs its timers only once a second: wait with `sleep()`, not `setTimeout`.

## Models and licences

- Lab photos and the questions based on them: Rhodri Davies, Swansea GEM anatomy app
  (https://rhodridavies7.github.io/swansea-gem-anatomy/). The models shown belong to the medical school.
- Labelled pictures (`../diagrams/`): from revision cards shared between Swansea GEM students. Most belong to the textbooks and websites named on
  them and are not openly licensed.
- Z-Anatomy 3D atlas by Lluis Vinent and contributors, CC BY-SA 4.0 (https://www.z-anatomy.com). The meshes in `tools/mesh/` were
  extracted from its FBX files with `tools/extract.js`. It is based on BodyParts3D.
- BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0: the spleen mesh, and the second opinion on the labels.
- Human Reference Atlas 3D reference organs, HuBMAP, CC BY 4.0 (https://humanatlas.io/3d-reference-library): the female pelvis and
  breast (system `hf` in `stations.md`), by Kristen Browne, Heidi Schlehlein and colleagues, from the Visible Human female. Read with
  `tools/extract-hra.js`. It is a different body from Z-Anatomy, so the two are never mixed in one picture.
- Pelvic Floor and Perineum, by Marco DeRuiter, Eungyeol Lee, Daniël Jansma and colleagues, Leiden University Medical Center, CC BY-SA
  (https://anatomytool.org/node/63844): bulbospongiosus, the perineal membrane, the arteries of the bladder, the inguinal ligament with the
  iliopectineal arch, and psoas minor (system `lu`). A man; mostly the right side. Read with `tools/extract-lumc.js`. It builds on Z-Anatomy
  and its bones lie in exactly the same place, so the two can share a picture.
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
   Z-Anatomy 3D model from the same angle.
2. All 4,426 questions, answers and marking rules were read through. Doubtful facts were looked up (Kenhub, Elsevier, StatPearls, Wikipedia).
   Sources differ on the roots of flexor hallucis brevis (S1-S2 or S2-S3); the app uses S1-S2 throughout.
3. 214 questions and 3 pins were corrected. `was` in `rhodri/data.json` maps a reworded question to its old wording, so its id and saved
   progress stay. Section 21 of `tests/check-quiz.js` keeps the main fixes in place.

## Second check against the medical school's own keys (2026-12-26)

All 650 pins were looked at again beside the number on the model and the university's lab model key. Two were wrong and are fixed: a bursa on
the deep shoulder model, and an anterior tibial artery labelled dorsalis pedis on the foot model. Confirmed as pinned: anterior tibial (57)
and fibular artery (58) on the lower limb, opponens digiti minimi (ph97, 32), and on ph15 the levator ani group (17), obturator internus (18)
and external anal sphincter (23). About 50 pins were added for numbered structures that had none. The 19 photos of BS5/5, AS23/1 and HS21
have no university key, so they were checked against anatomy only.

## Every number on every model (2026-12-26)

- Later the same day the questions were checked against the learning outcomes. 17 structures that none covers were left out (`cut.txt`): 57 questions,
  7 pins and 18 guide numbers. 137 other questions moved to an outcome that fits them better. The counts below are from before that.
- All 1,420 numbers in the 34 guides were paired with a pin, and each pair was read against the guide's wording. 1,295 have a picture: 552 on our
  photos of that model, 743 on a stand-in. 125 have none. 16 of the models have no photos here yet: MS7, MB20, BS8/1, DS1, DS3, DS17, NS13, NS18, NS20, CS7,
  BS9, GS5, GS7, JS5, FS3 and QS55/6 (the larynx photo was first filed under GS7; it is GS4, see below).
- 75 lab pins were added. 10 whose label wasn't certain were taken off, and their questions moved to a 3D picture: trapezius (ph37), splenius capitis
  and cervicis (ph81), multifidus (ph85), long levator costarum (ph84), corpus callosum with the caudate (ph38), diaphragmatic pericardium and
  pericardial fold (ph79), greater vestibular gland (ph15), cricoid cartilage (ph82).
- Every learning outcome was read beside the structures filed under it, and 350 questions were moved to the outcome that covers them.
- In the guide to MH9, number 15 says right lung but is the lower lobe of the left lung (13 is the right).

## Every pin against its ink again (2026-12-29)

- All 762 lab pins were looked at, and the guides' number lists were compared with the university's again (no number differs). No pin was on another
  structure's number. 19 were moved a little so they sit clearly on their structure, and the renal medulla (ph45) moved from its letter, which is
  written on a renal column, to the pyramid beside it.
- The larynx photo (ph50) is GS4, not GS7: the numbers on it are GS4's (31 aryepiglottic fold, 32 piriform recess). GS7 has no photo here now. 546 numbers
  have a pin on our photos of their own model, 743 on a stand-in, 113 have no picture.
- Under a lab photo the app now gives the number on that model only. It used to list other models' numbers for the same pin too.
- Pins that name a whole but sit on one part of it (the larynx on the thyroid cartilage, the hip bone on the ilium) now ask for the whole, or also accept
  the part. "3rd" and "third" are marked the same.
- Not checked against a key: the photos of BS5/5, AS23/1 and HS21, which have none.

## How the wording was checked (2026-12-29)

- Every written question was read without its picture. About 280 were reworded so that each one stands on its own and says exactly what is asked, and
  "the pinned structure" was replaced by a clearer word in about 1,300. 23 order titles now say where to start and where to end.
- Where the new wording asks for more or less than before, the accepted answers were changed to match.
- A naming question is marked only on what it asks. If the side, the head or the branch counts, the question says so; a word it has already said isn't
  asked for again; and the same structure takes the same names on every picture (`share_names` in `build.py`).
- Look-alike names no longer pass for each other: metacarpal and metatarsal, ureter and urethra, trapezium and trapezius, sternohyoid and sternothyroid.

## Known gaps in the models

No female external genitalia, and only the top end of the vagina. The NIH 3D female perineum (3DPX-017321) was tried and not used: it has no part
names, so the bulbs of the vestibule can't be told from the muscles over them for certain. The coccygeal nerve in the Leiden model is too thin to pin. In the female model the labels of the front and back walls of the uterus look
swapped, so they are not used; the uterine artery stops at the uterus and does not reach the ovarian artery. Not pinned because the model is wrong or unclear: ulnar nerve in the forearm, parts of trapezius,
bile duct behind the pancreas, middle meningeal artery, vomer, nasolacrimal duct, internal jugular vein high in the neck.
