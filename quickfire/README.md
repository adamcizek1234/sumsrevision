# Nerve quick-fire

513 typed questions on cranial and spinal nerves. `build.py` reads the four `.md` files into `DATA.quick`.

- `@ id | Section` starts a section, `= Topic | LO` a topic with its usual LO, and a `why:` line under it is the explanation for any question without its own.
- One question per line: `question | marking | answer | why | LO`. Look at a neighbouring line before adding one.
- Marking is the app's usual: ` / ` between alternatives, ` + ` between parts that are all needed, ` || ` between whole other ways to answer.
- `=C5-C7 || C5-C6` marks nerve roots: the answer must be exactly one of those sets, typed any way ("c5 6 7", "C5 to C7").
- `{10}` stands for the accepted names of that cranial nerve.
- The year shown comes from the LO: `y2-…` is Year 2, everything else Year 1.
- `tests/check-quiz.js` checks that every model answer passes its own marking.
