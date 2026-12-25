# Clinical signs

166 signs in 7 sections (the ids match the ICM systems). `build.py` reads `signs.md` into `DATA.signs`.

- `figs.py` draws the pictures (`vf` visual fields, `eyes`, `face`, `fundus`, `drum`, `jvp`, `murmur`, `cord`, `body`, `skin` …).
- `img/` holds 64 pictures of signs. Printed answers are cropped or covered.
- `= id | Name | LO | picture`, where picture is `-`, a drawing, or `image7 crop x y w h cover x y w h #colour mark x y r` (in the photo's own pixels).
- `sig:` what you see, `ask:` the naming question, `acc:` accepted, `ans:` model answer if it isn't the name, `cause: Label {accepted / accepted}; …`,
  `cq:` the cause question, `q: question | accepted | answer | why | LO`, `tip:`.
- Changed from the original document: the Janeway and Osler pictures were swapped; the "tension" film shows a large pneumothorax without shift; causes corrected for
  Kayser-Fleischer rings, caput medusae, thenar wasting, varus and valgus; causes added for pneumonia, bowel obstruction and pneumothorax.
- The single-file app holds the photos inside it; the web version loads them from `photos/sign-imageN.jpeg`.
