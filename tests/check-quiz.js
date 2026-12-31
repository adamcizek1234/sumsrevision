// Headless checks for the quiz in the built page: node tests/check-quiz.js [lo-revision.html]
// Runs the page script with a stub DOM, then checks grading, every generated question, hints,
// explanations, levels, scheduling rules and progress. Exits 1 if anything fails.
const fs = require("fs");
const path = require("path");
const file = process.argv[2] || path.join(__dirname, "..", "lo-revision.html");
const html = fs.readFileSync(file, "utf8").split('<script type="text/plain"')[0];   // the labelled pictures themselves come last
const dataTxt = html.match(/<script id="lo-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
const data = JSON.parse(dataTxt.replace(/<\\\//g, "</"));
let js = html.match(/<script>\n([\s\S]*?)<\/script>\s*$/)[1];
js = js.replace("  initSync();\n", "  globalThis.__T = { DG0: SP.pins.length - DG.pins.length, spForms: allForms, norm, whyNot, POOL, inst, rootSet, yearTag, SGN, SG, QF, loYr, accScore, gradeSA, gradeNum, readNums, spFrom, spPlaces, spTops, SPA, SP_KINDS, SP_TOPICS, near, KEPT, mergeMap, mergeMeta, metaOf, backupText, loadBackup, store, DOCS, sigs, docBody, gradeList, keyToks, record, progressOf, SCOPE_KEYS, DATA, DRUGS, dayNum, getSrs: () => srs, setSrs: v => { srs = v; }, autoRate, quizVerdict, RATE_ITEMS, BY_LO, getConf: () => conf, getConfT: () => confT, sameIdea, isVariant, mineMatch, learnAnswer, mine, setAcc: v => { accT = v; }, covered, weekReached, weeksById, reachedNote, setUp: v => { upto = v; }, upOf, upName, upNote, upFold, UPTO, itWeeks, laterN, recentWeeks, quizWeek, qkPool, sgPool, gHTML, quickHTML, signsHub, modelsHTML, sprintHTML, dueHTML, homeHTML, startWeekQuiz, startQuick, startSigns, startModel, startGDaily, startGDue, startGShaky, startShaky, examIn, sprintPool, shakyIn, isLinked, ANAT_REGIONS, poolForG, poolFor, statusOf, CATS, LINK, listAdd, listOk, listSeq, accScore, listOos, EXAMS, examPool, examKeys, loByKey, notePick, usualPick, excludedHit, multiAlts, setPicks: v => { pickT = v; }, contPlan, contScore, contTopics, setSeenW: v => { seenW = v; }, ITEM, dueItems, stats, isSnoozed, setSnooze, wake, getSnz: () => snzT, setSnz: v => { snzT = v; snzC = null; }, suggestHeads, mentionsIn, condItems, headOf, CONDS, noteHTML, setMy: v => { myT = v; myIdx = null; }, similarNote, mergeText, genQs, makeQs, dropQs, ensureQs, buildMyPool, myGrade, getMyQ: () => myQ, setMyQ: v => { myQ = v; }, AE, ARS, AR_IT, arWrong, arVal, quizItemsFor, topicKey, topicItems, startArQuiz, arDrillPool, refHubHTML, arcfg, qfind, termTest, startMyqQuiz, myqHTML, famsOf, SP, spGrade, spPool, spAll, spPicked, spSVG, multiAlts, dueArea, MDL, PIN_IT, PINS_OF, PIN_NO, spNumber, NO_PIC, modelItems, GRP, inG, gStats, gWeeks, calAt, calHTML, CAL, filterText, choose, sessionHooks, startCustom, startGCustom, startExamQuiz, startSpot, startDaily, startDue, startSprint, contPlan, customHTML, gCustomHTML, examHTML, spotHTML, cardInner, resetFilters, buildMyPool, qcfg, spcfg, xcfg, GCFG, getQS: () => QS, clearQS: () => { QS = null; }, state };\n  initSync();\n");

const el = new Proxy(function () {}, { get: (t, p) => p === "textContent" ? dataTxt : p === "value" ? "" : p === "dataset" ? {} : el, set: () => true, apply: () => el });
global.document = { getElementById: () => ({ textContent: dataTxt }), querySelector: () => el, querySelectorAll: () => [], addEventListener() {}, visibilityState: "visible" };
const DG = JSON.parse(html.match(/<script>window\.DIAGRAMS=(.*);<\/script>/)[1].replace(/<\\\//g, "</"));
global.window = { innerWidth: 1200, scrollTo() {}, addEventListener() {}, scrollY: 0, DIAGRAMS: DG };
global.location = { hash: "" };
global.history = { replaceState() {} };
global.localStorage = { getItem: () => null, setItem() {} };
eval(js);
const T = globalThis.__T;
T.setUp({ every: "all" });  // the whole course, for the checks on what is in it

let failures = 0;
const fail = msg => { failures++; console.log("FAIL " + msg); };
const ok = (cond, msg) => (cond ? console.log("ok   " + msg) : fail(msg));

// 0. Opened as a file, the page must lay itself out for the screen it is on.
ok(/^<!doctype html>\n<meta name="viewport" content="width=device-width, initial-scale=1">\n/.test(html), "the single file fits a phone screen");

// 1. Every model answer passes its own accepted pattern; number answers match their numbers.
let bad = 0;
for (const [, lo, q, acc, model] of data.quiz.sa) if (!T.gradeSA(model, acc)) { bad++; console.log("  model fails:", lo, q); }
for (const [, lo, q, shown, nums] of data.quiz.num) if (!T.gradeNum(shown, nums, shown, q) || !T.gradeNum(nums.join(" "), nums, shown, q) && !/^[CTLS]\d/.test(shown)) { bad++; console.log("  number fails:", lo, q); }
for (const c of data.drugs) for (const d of c.items) {
  for (const s of d.se) if (!T.gradeList(s, d.se).ok) { bad++; console.log("  side effect fails:", d.name, s); }
  for (const x of d.ci) if (!T.gradeList(x.c, d.ci.map(y => y.c)).ok) { bad++; console.log("  contraindication fails:", d.name, x.c); }
}
ok(bad === 0, `answers accepted by their own patterns (${bad} failures)`);

// 2. Spot checks for answer matching: [answer, accepted, expected]
const spots = [["hyperkalaemia", "hypokalaemia", false], ["Hyperkalemia", "hyperkalaemia", true], ["adduction", "abduction", false],
  ["median nerve", "medial", false], ["benzylpenicillin", "penicillin", true], ["bilateral", "lateral", false], ["β2 agonist", "beta 2 agonist", true],
  ["three", "3", true], ["Ménière's disease", "meniere", true], ["40", "4", false], ["perineum", "peritoneum", false], ["ileum", "ilium", false],
  ["1st rib", "first + rib", true], ["second metacarpal", "2nd + metacarpal", true], ["4th ventricle", "third + ventricle", false], ["12th", "twelfth", true], ["3rd", "3", true], ["third", "3rd", true]];
const spotBad = spots.filter(([a, acc, exp]) => T.gradeSA(a, acc) !== exp);
ok(spotBad.length === 0, `answer-matching spot checks ${spotBad.length ? JSON.stringify(spotBad) : ""}`);

// The opposite of an answer is wrong, however long the word: [question, answer, expected].
const opp = [["unconscious", "conscious", false], ["incomplete", "complete", false], ["hypothalamus", "thalamus", false], ["perineal nerve", "peroneal", false], ["metatarsals", "metacarpal", false], ["metacarpels", "metacarpal", true], ["interlobular vein", "interlobar", false], ["sternohyoid", "sternothyroid", false], ["sternothyriod", "sternothyroid", true], ["ureteral orifice", "urethral", false], ["trapezius", "trapezium", false], ["asymptomatic", "symptomatic", false], ["a complete tear", "complete", true], ["subendocardial", "endocardial", true]];
const oppBad = opp.filter(([a, acc, exp]) => T.gradeSA(a, acc) !== exp); ok(!oppBad.length, `opposites are marked wrong${oppBad.length ? ": not " + JSON.stringify(oppBad) : ""}`);
// Key numbers: a bare number will do, a unit has to be right, the same amount in another unit counts.
{ const num = q => { const r = data.quiz.num.find(x => x[2].startsWith(q)); if (!r) fail("no number question starts " + q); return r; }, odd = [];
  for (const [q, right, wrong] of [
    ["Atorvastatin dose for secondary", "80|80 mg|80mg|80 milligrams|80 mg daily|0.08 g|eighty? 80|80 mg/day", "80 g|80 mcg|80 ml|8 mg|80 mg/kg"], ["Normal adult tidal", "500|500 ml|0.5 L|0.5 litres|500 cc", "500 L|500 mg|50 ml"],
    ["IM adrenaline dose", "500|500 mcg|500 micrograms|0.5 mg|500 μg|500 µg|0.5 ml|0.5 mL of 1:1000", "500 mg|0.5 g|5 mg|50 mcg"], ["QRS duration", "0.12|0.12 s|120 ms|0.12 seconds", "0.12 ms|120 s|12"], ["1st-degree heart", "200|200 ms|0.2 s", "200 s|20 ms"],
    ["Normal anion gap", "10-18|10 to 18 mmol/L|10–18 mmol/l|10-18 mmol per litre|10 and 18", "10-18 mol/L|10-18 g/L|10|18 mmol/L"], ["AKI: urine output", "0.5|0.5 ml/kg/h|0.5 mL/kg/hour|0.5 ml per kg per hour|0.5 ml/kg", "0.5 L/kg/h|0.5 ml/kg/day|0.5 ml/min"], ["AKI (KDIGO)", "26|26 umol/L|26 micromol/l|26 μmol/L", "26 mmol/L|26 nmol/L"],
    ["LTOT", "7.3|7.3 kPa|<7.3 kpa|55 mmHg", "7.3 mmHg|8 kPa"], ["Normal PaCO", "4.7-6|4.7–6.0 kPa|4.7 to 6|35-45 mmHg", "4.7-6 mmHg"], ["Normal PR", "0.12-0.2|0.12–0.20 seconds|120-200 ms", "0.12-0.2 ms|120-200"], ["Prednisolone dose for a COPD", "30 mg 5 days|30 and 5|30mg for 5 days|30 mg od for five days", "30 mg|30 g for 5 days|30 mg for 5 weeks"],
    ["HbA1c diagnostic", "48|48 mmol/mol|6.5%", "48%|6.5|6.5 mmol/mol"], ["Neutropenic sepsis", "0.5|0.5 x 10^9/L|0.5 × 10⁹/L|<0.5 x10⁹/l", "0.5 x 10^6/L|5"], ["Approximate number of alveoli", "300|300 million|300,000,000", "300 thousand|3 million|300 billion"], ["Meckel", "60|60 cm|2 feet|2 ft|0.6 m? 60 cm", "60 mm|2 inches|2"],
    ["Continue an antidepressant", "6|6 months|six months|26 weeks", "6 weeks|6 years"], ["PEP must", "72|72 hours|72h|3 days|72 hrs", "72 days|3 hours"], ["Week by which the herniated", "10|week 10|10 weeks|10th week", "10 months|week 6"], ["Vertebral level of the coeliac", "T12|t12|T 12|thoracic 12|12th thoracic", "L12|12|T10"], ["Vertebral level at which the adult spinal", "L1/2|L1-L2|L1 to L2|between L1 and L2|l1/l2", "T1/2|L1|L3"], ["Vertebral level of the hyoid", "C3|c3 vertebra", "L3|3|C4"],
    ["Daily production of cere", "500|500 ml|500 ml/day|0.5 litres a day|500 mL per day", "500 L|500 mcl"], ["Normal GFR", "125|125 ml/min|180 L/day", "125 L/min|180 ml/min"], ["AIDS-defining", "200|200 cells/ul|200 cells/mm3|200/mm3", "200 cells/L|350"], ["Normal carrying", "10-15|10-15 degrees|10 to 15°", "10-15%|5"], ["Fixed-rate insulin", "0.1|0.1 units/kg/hr|0.1 U/kg/h", "0.1 units/kg/day|1 unit/kg/h"], ["Down's", "1 in 150|150|1/150", "1 in 15|1 in 1500"], ["BMI defining", "40|40 kg/m2", "30"], ["Bronchodilator", "12% and 200 ml|12 and 200|12%, 200 mL", "12% and 200 L|12%"], ["NIV criteria", "7.35 and 6.5|pH 7.35, 6.5 kPa", "7.35 and 6.5 mmHg"], ["Normal pulmonary artery", "25/10|25/10 mmHg|25 over 10", "25/10 kPa"], ["Severe aortic stenosis: valve", "1|1 cm2|1.0 cm²|1 cm^2|1 square cm|100 mm2", "1 cm|1 mm2"], ["Normal CSF opening", "10-20|10-20 cmH2O|10-20 cm H₂O|10–20 cm of water", "10-20 mmHg"], ["Steady state", "4-5|4 to 5 half lives|4-5 half-lives", "2"]
  ]) { const [, , full, shown, nums] = num(q), g = a => T.gradeNum(a.split("? ").pop(), nums, shown, full); for (const a of right.split("|")) if (!g(a)) odd.push(`${shown}: "${a}" should be right`); for (const a of wrong.split("|")) if (g(a)) odd.push(`${shown}: "${a}" should be wrong`); }
  ok(!odd.length, `key numbers are marked with their units${odd.length ? ": " + odd.join("; ") : ""}`);
  // Each answer with its unit swapped for one a thousand times bigger or smaller, or for something else altogether.
  const SWAP = { mg: "g", g: "mg", "μg": "mg", mL: "L", L: "mL", ms: "s", s: "ms", cm: "mm", mm: "cm", kPa: "mmHg", mmHg: "kPa", "%": "mg", hours: "days", days: "hours", weeks: "months", months: "weeks", minutes: "hours", mmol: "μmol", "μmol": "mmol", years: "months", "°": "%", "°C": "mg", "µm": "mm" };
  const slip = [], kept = []; for (const [, , q, shown, nums] of data.quiz.num) { const main = shown.replace(/ ?\([^)]*\)$/, ""), was = main.match(/(?<=\d ?)(mg|g|μg|mL|L|ms|s|cm|mm|kPa|mmHg|%|hours|days|weeks|months|minutes|mmol|μmol|years|°C|°|µm)(?![a-zA-Z²])/g); if (!was) continue; const u = was[was.length - 1], i = main.lastIndexOf(u); kept.push(q); if (T.gradeNum(main.slice(0, i) + SWAP[u] + main.slice(i + u.length), nums, shown, q)) slip.push(`${q} ${main} with ${SWAP[u]}`); }
  ok(kept.length > 85 && !slip.length, `none of ${kept.length} key numbers takes a wrong unit${slip.length ? ": " + slip.slice(0, 6).join("; ") : ""}`); }

// 3. Every generated question: 4 distinct MCQ options with one right, a hint, an explanation, and notes for wrong options.
const probs = new Set(), noWhy = {}, noNotes = {}, noHint = {};
for (const it of T.POOL) for (let rep = 0; rep < 3; rep++) for (const mcq of [false, true]) {
  const q = T.inst(it, { mcq, focus: null });
  if (q.kind === "mcq") {
    if (q.opts.length < 4) probs.add(`${it.id} has ${q.opts.length} options`);
    if (new Set(q.opts).size !== q.opts.length) probs.add(`${it.id} duplicate options`);
    if (q.right < 0) probs.add(`${it.id} no right answer`);
    if (it.t !== "num" && q.opts.some((_, i) => i !== q.right && !q.notes[i])) noNotes[it.t] = (noNotes[it.t] || 0) + 1;
  }
  if (!q.prompt || /undefined|null/.test(q.prompt)) probs.add(`${it.id} bad prompt`);
  if (!q.hint || !q.hint.text) noHint[it.t] = (noHint[it.t] || 0) + 1;
  const hasWhy = q.kind === "order" && !it.sp ? q.whys.length === q.steps.length && q.whys.every(Boolean) : !!q.why;
  if (!hasWhy && it.set !== 1 && !it.nm && !it.dg) noWhy[it.t] = (noWhy[it.t] || 0) + 1;
}
ok(probs.size === 0, `${T.POOL.length} questions build cleanly ${[...probs].slice(0, 5).join("; ")}`);
ok(!Object.keys(noHint).length, `every question has a hint ${JSON.stringify(noHint)}`);
ok(!Object.keys(noWhy).length, `every question has an explanation (the ones ported from Rhodri's app answer in a sentence instead, a labelled picture gives its label, and naming questions have none) ${JSON.stringify(noWhy)}`);
ok(!Object.keys(noNotes).length, `every wrong multiple-choice option is explained ${JSON.stringify(noNotes)}`);

// 3b. Multiple-choice distractors: hand-written ones for mechanisms, reasons and short ladders; "used for" options come
// from the same or a neighbouring body system, and the prompt never names the drug.
const plainTxt = h => h.replace(/<small>.*?<\/small>/g, "").replace(/<[^>]+>/g, "").toLowerCase();
let sameSys = 0, usesAsked = 0, leaky = 0, badHand = 0;
for (const c of data.drugs) for (const d of c.items) {
  if (d.hx.length !== 3) badHand++;
  for (const x of d.ci) if (!x.x || x.x.length !== 3) badHand++;
}
for (const l of data.quiz.lad) if (l[3].length + (l[6] || []).length < 5) badHand++;
for (const it of T.POOL) if (it.t === "duse") for (let k = 0; k < 5; k++) {
  const q = T.inst(it, { mcq: true, focus: null }), names = (it.drug.name + " " + it.drug.ex).toLowerCase().match(/[a-z]{4,}/g) || [];
  const prompt = plainTxt(q.prompt).replace(/^which drug is used for: /, "");
  if (names.some(w => !/^(drops|with|only|methods|acid|inhibitors|agonists|receptor|blockers|oral|long|short|acting|inhaled|systemic|controlled)$/.test(w) && prompt.includes(w.slice(0, 6)))) { leaky++; if (process.env.SHOW) console.log("  leak:", it.drug.name, "|", prompt); }
  usesAsked++;
  const cats = q.opts.map(o => { const nm = plainTxt(o); const hit = T.DRUGS.flatMap(cc => cc.items).find(dd => nm.startsWith(dd.name.toLowerCase())); return hit && hit.cat; });
  if (cats.filter(cc => cc === it.cat).length >= 2) sameSys++;
}
ok(badHand === 0, `every drug mechanism, contraindication reason and short ladder has hand-written wrong options (${badHand} missing)`);
ok(leaky === 0, `"which drug is used for" prompts never name the drug (${leaky} leaks)`);
ok(sameSys / usesAsked > 0.85, `"used for" questions draw wrong options from the same body system (${Math.round(100 * sameSys / usesAsked)}% have 2+ from the same group)`);

// 4. Levels
const lv = { 1: 0, 2: 0, 3: 0 }; let badLv = 0;
for (const it of T.POOL) if (lv[it.lvl] !== undefined) lv[it.lvl]++; else badLv++;
ok(badLv === 0, `every question has a level (Y1 ${lv[1]}, Y2 ${lv[2]}, stretch ${lv[3]})`);

// 5. Scheduling: [name, start box, ok, hinted, retry, expected [box, days until due]]
const D = T.dayNum();
const run = (b, okk, h, r) => { T.setSrs(b == null ? {} : { x: [b, D, 1, 1, 0, 0] }); T.record("x", okk, h, r); const e = T.getSrs().x; return [e[0], e[1] - D]; };
for (const [name, b, okk, h, r, want] of [["new, straight", null, true, false, false, [1, 1]], ["new, hinted", null, true, true, false, [1, 0]],
  ["box2, straight", 2, true, false, false, [3, 7]], ["box2, hinted", 2, true, true, false, [2, 2]], ["mastered, hinted", 5, true, true, false, [3, 4]],
  ["box4, wrong", 4, false, false, false, [0, 0]], ["2nd try after wrong", 0, true, false, true, [1, 1]]]) {
  const got = run(b, okk, h, r); ok(JSON.stringify(got) === JSON.stringify(want), `schedule: ${name} -> box ${got[0]}, due in ${got[1]}d`);
}

// 6. Progress scopes are all within 0–1
const scopes = ["total", "y1", "y2", "drugs", "quiz", ...Object.keys(T.SCOPE_KEYS), ...["sa", "num", "lad", "drug"].map(f => "qfam:" + f), "qyear:y1", "qyear:y2",
  "qlevel:1", "qlevel:2", "qlevel:3", ...T.DATA.y1.concat(T.DATA.y2).map(w => "qweek:" + w.id), ...T.DRUGS.map(c => "qdcat:" + c.id)];
ok(scopes.every(s => { const p = T.progressOf(s); return p.score >= 0 && p.score <= 1; }), `${scopes.length} progress scopes compute`);

// 7. Ratings from the quiz: [srs boxes per question (null = unseen), expected verdict]
const many = Object.keys(T.RATE_ITEMS).find(k => !k.startsWith("drug:") && T.RATE_ITEMS[k].length === 5), one = Object.keys(T.RATE_ITEMS).find(k => !k.startsWith("drug:") && T.RATE_ITEMS[k].length === 1);
const setBoxes = (k, boxes, seen = 1, right = null) => { const s = {}; T.RATE_ITEMS[k].forEach((it, i) => { const b = boxes[i]; if (b != null) s[it.id] = [b, D, seen, right == null ? (b ? seen : 0) : right, 0, 0]; }); T.setSrs(s); };
for (const [name, k, boxes, want, seen, right] of [["5 questions, 1 tried", many, [4, null, null, null, null], 0], ["all 5 mastered", many, [4, 4, 4, 5, 4], 3], ["4 of 5 mastered", many, [4, 4, 4, 4, 2], 3],
  ["3 of 5 mastered", many, [4, 4, 4, 2, 2], 2], ["3 tried, all wrong", many, [0, 0, 0, null, null], 1], ["mixed", many, [2, 1, 0, 3, null], 2], ["mostly wrong history", many, [0, 2, 1, null, null], 1, 4, 1],
  ["single question wrong once", one, [0], 2], ["single question wrong twice", one, [0], 1, 2, 0], ["single question mastered", one, [4], 3]]) {
  setBoxes(k, boxes, seen || 1, right); const got = T.quizVerdict(T.RATE_ITEMS[k]);
  ok(got === want, `quiz verdict: ${name} -> ${got}`);
}
setBoxes(many, [4, 4, 4, 4, 4]); T.autoRate([many]);
ok(T.getConf()[many] === 3 && T.getConfT()[many][3] === 1, "mastering an LO's questions marks it Confident (from quiz)");
T.getConfT()[many] = [2, 1, 3, 0]; T.autoRate([many]);
ok(T.getConfT()[many][0] === 2, "a rating set by hand stays while the quiz verdict is unchanged");
setBoxes(many, [0, 0, 0, 4, 4]); T.autoRate([many]);
ok(T.getConf()[many] === 1, "getting its questions wrong moves it to Not yet");

// 8. "I was right": spelling variants vs new points, and saved answers accepted next time
for (const [a, b, want] of [["Zolinger Elison", "Zollinger–Ellison syndrome", true], ["diarrhoea", "diarrhea", true], ["hypokalaemia", "hyperkalaemia", false],
  ["abduction", "adduction", false], ["afferent arteriole", "efferent arteriole", false], ["gastrinoma", "Zollinger–Ellison syndrome", false], ["omeprazole", "PPI", false],
  ["arteriole efferent", "efferent arteriole", true], ["ACE", "ARB", false]]) ok(T.sameIdea(a, b) === want, `"${a}" vs "${b}": ${want ? "same answer" : "different point"}`);
const saItem = T.POOL.find(it => it.t === "sa" && /zollinger/i.test(it.acc)) || T.POOL.find(it => it.t === "sa");
const numItem = T.POOL.find(it => it.t === "num");
T.setAcc({ [saItem.id]: [[["omeprazole", "", 1]], 1], [numItem.id]: [[["about 42 L", "", 1]], 1] });
ok(T.mineMatch(saItem, "Omeprazole 20 mg") === 0 && T.mineMatch(saItem, "lansoprazole") === -1, "a saved answer (and its spelling slips) is accepted next time, others aren't");
ok(T.inst(saItem, { mcq: false }).grade("omeprazol").ok && !T.inst(saItem, { mcq: false }).grade("ranitidine").ok, "grading uses saved answers");
ok(T.inst(numItem, { mcq: false }).grade("42").ok, "a saved number is accepted next time");
T.setAcc({});
const fake = { it: numItem, q: T.inst(numItem, { mcq: false }), given: "999" };
T.learnAnswer(fake);
ok(T.mine(numItem.id).length === 1 && fake.learned && fake.learned.kind === "num" && !fake.learned.where, "a number marked right is saved but not added to notes");
T.setAcc({});

// 9. Daily 10 and the sprint only use weeks already reached (Year 1, and Year 2 from each week's Monday)
T.setUp({});  // the calendar
const today = new Date(), reached = w => (w.year !== "y2" && !w.link) || !w.date || new Date(w.date + "T00:00:00") <= today;
const futureOnly = T.POOL.filter(it => it.weeks.length && it.weeks.every(id => !reached(T.weeksById[id])));
const pastAny = T.POOL.filter(it => it.weeks.some(id => reached(T.weeksById[id])));
ok(futureOnly.every(it => !T.covered(it)) && pastAny.every(it => T.covered(it)), `questions only from weeks not reached yet are left out (${futureOnly.length} today), the rest stay in`);
ok(T.POOL.filter(it => it.drug && it.weeks.some(id => id.startsWith("y1-"))).every(T.covered), "drug questions linked to any reached week stay in");
console.log("     " + T.reachedNote());
{ // it moves with the calendar: pretend it's Monday 12 October 2026
  const RealDate = Date;
  global.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super("2026-10-12T09:00:00"); } static now() { return new RealDate("2026-10-12T09:00:00").getTime(); } };
  const w207 = T.POOL.find(it => it.weeks.length === 1 && it.weeks[0] === "y2-207"), w208 = T.POOL.find(it => it.weeks.length === 1 && it.weeks[0] === "y2-208");
  ok(T.covered(w207) && !T.covered(w208) && T.upName("auto") === "week 207" && /^Week 208 joins on Monday,? 19 Oct\.$/.test(T.reachedNote()), "on Monday 12 Oct, week 207 joins and week 208 is still left out");
  global.Date = RealDate;
}
T.setUp({ every: "all" });

// 10. Custom anatomy quiz: every anatomy week sits in exactly one body region, and the pools only hold anatomy questions.
const anatWeeks = T.DATA.anat.map(w => w.id), anatItems = T.POOL.filter(it => it.gw.anat.length);
const regionCount = id => T.ANAT_REGIONS.filter(r => r.weeks.has(id)).length;
ok(anatWeeks.every(id => regionCount(id) === 1) && T.ANAT_REGIONS.every(r => [...r.weeks].every(id => anatWeeks.includes(id))), "every anatomy week is in exactly one body region");
const fams = ["sa", "num", "list", "lad"];
ok(T.poolForG("anat", { scope: "all", fams, levels: [1, 2, 3] }).length === anatItems.length, `"All anatomy" covers all ${anatItems.length} anatomy questions`);
ok(T.poolForG("anat", { scope: "cats", cats: T.ANAT_REGIONS.map(r => r.id), fams, levels: [1, 2, 3] }).length === anatItems.length, "all regions together cover every anatomy question");
const knee = T.poolForG("anat", { scope: "weeks", weeks: ["a-115"], fams });
ok(knee.length > 0 && knee.every(it => it.sep && it.weeks.includes("a-115")), `one week (Knee) gives only its own questions (${knee.length})`);
const limbs = T.poolForG("anat", { scope: "cats", cats: ["upper", "lower"], fams: ["num"] });
ok(limbs.every(it => it.fam === "num" && it.gw.anat.some(w => ["a-107", "a-113", "a-115", "a-125", "a-210", "a-211", "a-220"].includes(w))), `region + question type filters combine (${limbs.length} limb number questions)`);
ok(T.poolForG("anat", { scope: "weeks", weeks: [], fams }).length === 0, "no weeks picked gives no questions");
// Year 2 anatomy weeks share the Year 2 LOs: their questions are anatomy questions and still in the main quiz.
const y2a = T.DATA.anat.filter(w => w.link);
ok(y2a.length > 0 && y2a.every(w => w.los.length === w.pick.length && w.los.every(lo => lo.key.startsWith(w.link + "-"))), `${y2a.length} Year 2 anatomy weeks show their Year 2 LOs`);
const lower = T.poolForG("anat", { scope: "weeks", weeks: ["a-210"], fams, levels: [1, 2, 3] });
ok(lower.length > 0 && lower.every(it => it.gw.anat.length && !it.sep && it.lvl >= 2 && it.weeks.includes("y2-210")), `a Year 2 anatomy week (Lower limb) gives its Year 2 anatomy questions (${lower.length}), at Year 2 level`);
ok(T.POOL.filter(it => it.drug).every(it => !it.gw.anat.length && !it.gw.icm.length), "drug drills are never anatomy questions");

// 11. ICM: one page per system for each year (icm_systems.txt). Year 2 ICM LOs move out of their learning week; keys,
// notes and questions stay, and the ICM weeks become hidden source weeks (dates, and Year 1 kept out of the main quiz).
const pages = T.DATA.icm, icmLos = pages.flatMap(w => w.los);
const rawIcm = data.icm.reduce((n, w) => n + (w.link ? w.pick.length : w.los.length), 0);
ok(pages.length > 0 && pages.every(w => w.yr && w.los.length && w.id === `i${w.yr}-${w.sys}`), `${pages.length} ICM system pages (${pages.filter(w => w.yr === 1).length} Year 1, ${pages.filter(w => w.yr === 2).length} Year 2)`);
ok(new Set(icmLos.map(lo => lo.key)).size === icmLos.length && icmLos.length === rawIcm, `every ICM LO is on exactly one page (${icmLos.length} of ${rawIcm})`);
ok(pages.every(w => w.los.every((lo, i) => lo.dn === i + 1 && lo.key.startsWith(w.yr === 1 ? "i-1" : "y2-"))), "Year 1 and Year 2 ICM LOs stay apart, numbered from 1 on each page");
ok(T.DATA.y2.every(w => w.los.every(lo => lo.section !== "ICM")), "no ICM LOs are left in the Year 2 learning weeks");
ok(T.DATA.y2.filter(w => w.icmPages).length > 0 && T.DATA.y2.filter(w => w.icmPages).every(w => w.icmPages.length && w.icmPages.every(id => T.weeksById[id].yr === 2)), "Year 2 weeks point at their Year 2 ICM pages");
ok(T.weeksById["i-102"] && T.weeksById["i-102"].hidden && !T.DATA.icm.includes(T.weeksById["i-102"]), "old ICM weeks are hidden source weeks");
const y2IcmQ = T.POOL.filter(it => it.lo && it.lo.startsWith("y2-") && T.LINK.icm[it.lo]);
ok(y2IcmQ.length > 0 && y2IcmQ.every(it => it.gw.icm.length === 1 && it.gw.icm[0].startsWith("i2-") && !it.sep && it.weeks[0].startsWith("i-2") && T.weeksById[it.weeks[0]].date), `Year 2 ICM questions (${y2IcmQ.length}) sit on Year 2 pages, stay in the main quiz and keep their week's date`);
const y1IcmQ = T.POOL.filter(it => it.lo && it.lo.startsWith("i-1"));
ok(y1IcmQ.length > 0 && y1IcmQ.every(it => it.sep && it.gw.icm.length === 1 && it.gw.icm[0].startsWith("i1-")), `Year 1 ICM questions (${y1IcmQ.length}) sit on Year 1 pages and stay out of the main quiz`);
ok(pages.every(w => T.poolForG("icm", { scope: "weeks", weeks: [w.id], fams: ["sa", "num", "lad"] }).length > 0), "every ICM page has its own questions");
const cats = T.CATS.icm;
ok(icmLos.every(lo => cats.some(c => c.keys.has(lo.key))), `every ICM LO has a skill type (${cats.map(c => c.title + " " + c.keys.size).join(", ")})`);
ok(!dataTxt.includes("{lo:"), "every {lo:…} pointer in the notes was filled in");

// 12. Review filter in the custom quizzes: learning (box 1–3), to redo (box 0), not tried (no record), within the picks.
{
  const keep = T.getSrs(), d = T.dayNum() + 5, fams = ["sa", "num", "lad", "drug"];
  const wk = T.POOL.filter(it => it.weeks.includes("y2-204") && it.fam === "sa" && !it.gw.anat.length), other = T.POOL.find(it => it.weeks.includes("y2-206") && it.fam === "sa");
  T.setSrs({ [wk[0].id]: [0, d, 1, 0], [wk[1].id]: [1, d, 1, 1], [wk[2].id]: [3, d, 3, 3], [wk[3].id]: [4, d, 4, 4], [other.id]: [2, d, 2, 2] });
  const pick = status => T.poolFor({ scope: "weeks", weeks: ["y2-204"], fams, levels: [1, 2, 3], status }).map(it => it.id).sort();
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b.sort());
  ok(same(pick(["learning"]), [wk[1].id, wk[2].id]), "Learning keeps boxes 1–3 of the picked week, not to redo, mastered or other weeks");
  ok(same(pick(["redo"]), [wk[0].id]), "To redo keeps the question got wrong last time");
  const all = pick([]), seen = new Set(wk.slice(0, 4).map(it => it.id));
  ok(same(pick(["new"]), all.filter(id => !seen.has(id))), `Not tried keeps the ${all.length - 4} never-answered questions of the week`);
  ok(same(pick(["learning", "redo"]), [wk[0].id, wk[1].id, wk[2].id]), "two choices combine");
  ok(all.length > wk.length && wk.every(it => all.includes(it.id)), `nothing picked gives every question of the week (${all.length})`);
  ok(same(T.poolFor({ scope: "weeks", weeks: ["y2-204"], fams, levels: [1, 2, 3], learning: true }).map(it => it.id), [wk[1].id, wk[2].id]), "rounds saved with the old Learning only switch still work");
  ok(T.poolFor({ scope: "all", fams, levels: [1, 2, 3], status: ["learning"] }).length === 3, "Learning over everything finds all 3 learning questions");
  const icmQ = T.POOL.filter(it => it.gw.icm.includes("i1-cvs")).slice(0, 2);
  T.setSrs({ [icmQ[0].id]: [2, d, 2, 2], [icmQ[1].id]: [0, d, 1, 0] });
  const ip = st => T.poolForG("icm", { scope: "weeks", weeks: ["i1-cvs"], fams: ["sa", "num", "lad"], levels: [1, 2, 3], status: st });
  ok(ip(["learning"]).length === 1 && ip(["learning"])[0] === icmQ[0] && ip(["redo"])[0] === icmQ[1], "the review filter works in the ICM (and anatomy) custom quiz too");
  T.setSrs(keep);
}

// 13. Search quiz: every question on a term, from all areas (Year 1 anatomy and ICM included), with the other filters.
{
  const fams = ["sa", "num", "lad", "drug"], L = [1, 2, 3];
  const find = (term, extra = {}) => T.poolFor({ scope: "search", term, fams, levels: L, ...extra });
  const cn = find("cranial nerves"), area = it => it.drug ? "drug" : T.weeksById[it.weeks[0]] ? T.weeksById[it.weeks[0]].year : "?";
  const areas = new Set(cn.map(area));
  ok(cn.length > 40 && ["y1", "y2", "anat", "icm"].every(a => areas.has(a)), `"cranial nerves" finds ${cn.length} questions across ${[...areas].join(", ")}`);
  ok(find("facial nerve").every(it => cn.includes(it)) && find("trigeminal").every(it => cn.includes(it)), "\"cranial nerves\" also takes in questions that only name one nerve");
  ok(find("statins").length > find("statin", { fams: ["drug"] }).length && find("atorvastatin").every(it => find("statins").includes(it)), "drug classes find their members (statins → atorvastatin)");
  ok(find("β-blocker").length === find("beta blocker").length, "β is read as beta");
  ok(find("cranial nerve").length === cn.length && find("CRANIAL  nerves!").length === cn.length, "plural, case and punctuation don't matter");
  ok(find("").length === 0 && find("   ").length === 0, "an empty search gives no questions");
  const warf = find("warfarin");
  ok(warf.some(it => it.drug && it.drug.name.toLowerCase().includes("warfarin")) && warf.some(it => !it.drug), `"warfarin" finds its drug drills and other questions that mention it (${warf.length})`);
  ok(find("Ménière").length > 0 && find("meniere").length === find("Ménière").length, "accents are ignored");
  ok(find("cranial nerves", { fams: ["sa"] }).every(it => it.fam === "sa") && find("cranial nerves", { levels: [1] }).every(it => it.lvl === 1), "question types and level still apply");
  ok(find("zzqxv").length === 0, "a nonsense term finds nothing");
}

// 14. Full-list questions: every item's own wording lands in its own slot (no item steals another's), the list is
// right only when complete (and in order for routines), wrong entries are kept, and one entry can name several items.
{
  const lists = T.POOL.filter(it => it.t === "list");
  const card = it => ({ it, q: T.inst(it, {}), log: [] });
  let clash = 0;
  for (const it of lists) {
    const c = card(it);
    it.items.forEach(([shown], i) => {
      const scores = it.items.map(([, acc]) => T.accScore(shown, acc)), best = scores.indexOf(Math.max(...scores));
      if (best !== i) { clash++; console.log(`  "${shown}" lands in "${it.items[best][0]}" (${it.title})`); }
    });
    for (const [shown] of it.items) T.listAdd(c, shown);
    if (!T.listOk(c)) { clash++; console.log(`  typing every item in order doesn't complete: ${it.title}`); }
  }
  ok(lists.length > 0 && clash === 0, `${lists.length} full-list questions: each item's own wording fills its own slot and completes the list`);
  const routine = lists.find(it => it.ordered && it.items.length >= 4), plain = lists.find(it => !it.ordered && it.items.length >= 4);
  if (routine) {
    const c = card(routine), n = routine.items.length;
    [...routine.items].reverse().forEach(([shown]) => T.listAdd(c, shown));
    ok(T.listSeq(c).length === n && T.listOk(c) && T.listOos(c).size === n - 1, "a routine with every step typed in reverse is right, with the steps given out of sequence flagged");
  }
  if (plain) {
    const c = card(plain), [a, b] = plain.items;
    const r = T.listAdd(c, `${a[0]}, ${b[0]}`);
    ok(r.got.length === 2 && T.listSeq(c).length === 2, "one entry can name two items");
    const r2 = T.listAdd(c, a[0]);
    ok(r2.dup.length === 1 && T.listSeq(c).length === 2, "repeating a found item doesn't fill a slot");
    const r3 = T.listAdd(c, "zzqx flibbertigibbet");
    ok(r3.no.length === 1 && c.log.some(e => e.i < 0), "an entry that isn't on the list is kept as not on the list");
    const c2 = card(plain); [...plain.items].reverse().forEach(([shown]) => T.listAdd(c2, shown));
    ok(T.listOk(c2), "a plain list can be given in any order");
    const c3 = card(plain); plain.items.slice(1).forEach(([shown]) => T.listAdd(c3, shown));
    ok(!T.listOk(c3), "missing one item means it isn't right");
  }
}

// 14b. Every way of saying every item: each accepted wording, typed on its own, fills its own slot (unless two items
// deliberately share it, e.g. "AED"), and so does each item without its bracketed part; realistic shorthand lands; fair
// extras are acknowledged without a slot; a repeat never spills into another slot; every physical examination has a
// full routine.
{
  const lists = T.POOL.filter(it => it.t === "list"), fresh = it => ({ it, q: T.inst(it, {}), log: [] });
  let stray = [], plainBad = [], nAlt = 0;
  for (const it of lists) it.items.forEach(([shown, acc], i) => {
    for (const alt of acc.split(" / ")) {
      nAlt++; const r = T.listAdd(fresh(it), alt), j = r.got[0];
      if (!(r.got.length === 1 && (j === i || it.items[j][1].split(" / ").includes(alt)))) stray.push(`"${alt}" (${it.title})`);
    }
    const plain = shown.replace(/\s*\([^)]*\)/g, "").trim();
    if (plain !== shown && !T.listAdd(fresh(it), plain).got.includes(i)) plainBad.push(`"${plain}" (${it.title})`);
  });
  ok(!stray.length, `${nAlt} accepted wordings each fill their own slot${stray.length ? ": " + stray.slice(0, 5).join("; ") : ""}`);
  ok(!plainBad.length, `items are found without their bracketed detail${plainBad.length ? ": " + plainBad.slice(0, 5).join("; ") : ""}`);
  const shorthand = { "hands in a cardiovascular": ["cap refill", "oslers nodes", "nicotine staining", "warm hands"], "Respiratory examination: the full": ["WIPER", "inspect chest", "resp rate", "vocal resonance"],
    "signs of consolidation": ["increased VR", "bronchial breathing"], "Gastrointestinal examination: the full": ["eyes", "ballot kidneys", "lie flat"], "Cranial nerve examination": ["smell", "facial", "CN 12"],
    "parameters in a NEWS2": ["RR", "temp", "ACVPU", "HR"], "SOCRATES": ["timing"], "social history": ["ADLs", "job"], "A–E assessment": ["DR", "A", "B", "C", "D", "E"],
    "facial nerve (VII)": ["close eyes tight", "raise eyebrows"], "managing anaphylaxis": ["call for help", "lie flat", "IM adrenaline 0.5mg", "remove trigger"], "special tests of the knee": ["lachmans", "mcmurrays"], "Trauma primary survey": ["glucose"], "manage major haemorrhage": ["FBC"], "Cardiovascular examination: the full": ["confirm identity"] };
  const notPlaced = [];
  for (const [t, xs] of Object.entries(shorthand)) { const it = lists.find(x => x.title.includes(t)), c = fresh(it); for (const x of xs) { const r = T.listAdd(c, x); if (!r.got.length) notPlaced.push(`"${x}" (${it.title})`); } }
  ok(!notPlaced.length, `realistic shorthand lands in the right slots${notPlaced.length ? ": " + notPlaced.join("; ") : ""}`);
  const withAlso = lists.filter(it => it.also), hands = lists.find(it => /hands in a cardiovascular/.test(it.title)), c = fresh(hands);
  const rx = T.listAdd(c, "palmar crease pallor"), rn = T.listAdd(c, "hepatomegaly");
  ok(withAlso.length > 150 && rx.extra.length === 1 && !rx.no.length && rn.no.length === 1 && T.listSeq(c).length === 0 && c.log.some(e => e.i === -2) && c.log.some(e => e.i === -1),
    `fair answers that aren't items (${withAlso.length} lists have them) are acknowledged, not flagged, and never fill a slot`);
  const foot = lists.find(it => /^Foot and ankle examination: the full/.test(it.title)), cf = fresh(foot);
  T.listAdd(cf, "Introduce, consent, expose below the knees");
  ok(T.listSeq(cf).join() === "0", "a phrase that names a step already found counts as a repeat, not as another step");
  const PHYSICAL = T.EXAMS.filter(e => !["mse", "cog", "child", "obs", "basics"].includes(e.id));
  const noRoutine = PHYSICAL.filter(e => !T.examPool({ exams: [e.id], fams: ["list"], levels: [1, 2, 3] }).some(it => it.ordered)).map(e => e.id);
  ok(!noRoutine.length, `every physical examination (${PHYSICAL.length}) has a full routine${noRoutine.length ? " (none for " + noRoutine.join(", ") + ")" : ""}`);
}

// 15. Exam quiz (ICM quiz > Examinations): every exam's LOs exist, every exam has questions (including a full list), and
// picking exams gives only their questions.
{
  const fams = ["sa", "num", "list", "lad"], L = [1, 2, 3];
  const missing = T.EXAMS.flatMap(e => [...e.keys].filter(k => !T.loByKey[k]).map(k => `${e.id}: ${k}`));
  ok(T.EXAMS.length > 20 && !missing.length, `${T.EXAMS.length} examinations map to real LOs${missing.length ? " (missing " + missing.join(", ") + ")" : ""}`);
  const empty = T.EXAMS.filter(e => !T.examPool({ exams: [e.id], fams, levels: L }).length).map(e => e.id);
  ok(!empty.length, `every examination has questions${empty.length ? " (none for " + empty.join(", ") + ")" : ""}`);
  const noList = T.EXAMS.filter(e => !T.examPool({ exams: [e.id], fams: ["list"], levels: L }).length).map(e => e.id);
  ok(!noList.length, `every examination has at least one full-list question${noList.length ? " (none for " + noList.join(", ") + ")" : ""}`);
  const knee = T.examPool({ exams: ["knee"], fams, levels: L }), kk = T.examKeys({ exams: ["knee"] });
  ok(knee.length > 0 && knee.every(it => it.los.some(k => kk.has(k))) && knee.some(it => it.t === "list" && /knee/i.test(it.title)), `picking Knee gives only knee questions (${knee.length}), full lists included`);
  ok(T.examPool({ exams: [], fams, levels: L }).length === 0, "no examinations picked gives no questions");
  const both = T.examPool({ exams: ["knee", "cn"], fams, levels: L }).length;
  ok(both > knee.length, "picking more examinations adds their questions");
}

// 16. Full-list second try: items carried over (pre) count, only the newly typed ones are checked for order.
{
  const routine = T.POOL.find(it => it.t === "list" && it.ordered && it.items.length >= 5);
  const c = { it: routine, q: T.inst(routine, {}), log: [0, 1, 3].map(i => ({ t: routine.items[i][0], i, pre: 1 })) };
  [2, 4].forEach(i => T.listAdd(c, routine.items[i][0]));
  routine.items.slice(5).forEach(([shown]) => T.listAdd(c, shown));
  ok(T.listOk(c), "second try: carried-over steps plus the missing ones typed in order completes the routine");
  const c2 = { it: routine, q: T.inst(routine, {}), log: [0, 1, 3].map(i => ({ t: routine.items[i][0], i, pre: 1 })) };
  [4, 2].forEach(i => T.listAdd(c2, routine.items[i][0]));
  routine.items.slice(5).forEach(([shown]) => T.listAdd(c2, shown));
  ok(T.listOk(c2) && T.listOos(c2).has(2) && !T.listOos(c2).has(4), "second try: missing steps typed out of order still complete it; the late one is flagged");
}

// 17. "Apart from": the answer used in 2 of the last 3 right tries is excluded next time; another answer still counts.
{
  T.setPicks({});
  const sa = T.POOL.find(it => it.t === "sa" && /^Name a red flag in a fatigue history/.test(it.q));
  ok(sa && T.multiAlts(sa), "a \"Name a…\" question with several answers qualifies");
  T.notePick(sa, "weight loss"); ok(!T.usualPick(sa), "one right answer doesn't exclude anything yet");
  T.notePick(sa, "Weight loss!"); const ex = T.usualPick(sa);
  ok(ex && ex.key === "weight loss" && /weight loss/i.test(ex.label), "the same answer twice is excluded next time");
  ok(T.excludedHit(sa, ex.key, "weight loss") && !T.excludedHit(sa, ex.key, "night sweats") && !T.excludedHit(sa, ex.key, "weight loss and night sweats"), "the excluded answer asks again; another answer (or both) is fine");
  T.notePick(sa, "night sweats"); T.notePick(sa, "fever");
  ok(!T.usualPick(sa), "varying answers lifts the exclusion");
  const dse = T.POOL.find(it => it.t === "dse" && /ACE/.test(it.drug.name));
  T.notePick(dse, "dry cough"); T.notePick(dse, "a cough");
  const ex2 = T.usualPick(dse);
  ok(ex2 && /cough/i.test(ex2.label) && T.excludedHit(dse, ex2.key, "cough") && !T.excludedHit(dse, ex2.key, "hyperkalaemia"), "drug side effect drills exclude your usual answer too");
  const jvp = T.POOL.find(it => it.t === "sa" && /^Where is the JVP assessed/.test(it.q));
  ok(jvp && !T.multiAlts(jvp), "questions whose alternatives are just synonyms don't qualify");
  T.setPicks({});
}

// 18. Continue learning: recent topics give new questions on the same LO first; answered ones only come back as a top-up
// when they're due (not mastered, not answered in the last 12 hours); nothing recent falls back to this week.
{
  const saved = T.getSrs(), Tn = T.dayNum(), now = Math.floor(Date.now() / 1000), day = 86400;
  T.setSeenW({});
  // an LO with several short answers, each its own question group
  const lo = Object.keys(T.BY_LO).find(k => T.BY_LO[k].filter(it => it.t === "sa").length >= 6);
  const sas = T.BY_LO[lo].filter(it => it.t === "sa");
  // A: everything answered long ago and not due, so only this LO is recent
  const old = {}; for (const it of T.POOL) old[it.id] = [2, Tn + 30, 1, 1, now - 25 * day, 0];
  const S = { ...old };
  const fresh = sas.slice(0, 3), due = sas.slice(3, 5), justNow = sas[5];
  for (const it of fresh) delete S[it.id];
  for (const it of due) S[it.id] = [1, Tn, 1, 1, now - 2 * day, 0];
  S[justNow.id] = [0, Tn, 1, 0, now - 3600, 0];
  T.setSrs(S);
  let cp = T.contPlan(20), ids = new Set(cp.items.map(it => it.id));
  ok(fresh.every(it => ids.has(it.id)) && cp.nNew === 3, `new questions on the recent LO are picked (${cp.nNew} new)`);
  ok(due.every(it => ids.has(it.id)) && cp.nAgain === 2 && cp.items.length === 5, `related questions due again top up the round only when new ones run out (${cp.nAgain} repeats of ${cp.items.length})`);
  ok(!ids.has(justNow.id), "a question answered in the last 12 hours isn't repeated");
  // B: plenty of new questions: no repeats at all, one per question group, grouped by week, closest first
  const S2 = {}; for (const it of due) S2[it.id] = [1, Tn, 1, 1, now - 2 * day, 0];
  for (const it of fresh) S2[it.id] = [2, Tn + 3, 1, 1, now - 3600, 0];
  T.setSrs(S2);
  cp = T.contPlan(20); ids = new Set(cp.items.map(it => it.id));
  ok(cp.items.length === 20 && cp.nAgain === 0 && cp.items.every(it => !S2[it.id]), `with enough new questions a round is all new (${cp.items.length}, ${cp.nAgain} repeats)`);
  ok(new Set(cp.items.map(it => it.grp)).size === cp.items.length, "one question per question group");
  const t = T.contTopics(), sc = it => T.contScore(it, t).score;
  const sameLo = T.POOL.filter(it => !S2[it.id] && it.lo === lo), wk = T.loByKey[lo].w.id;
  const sameWeek = T.POOL.filter(it => !S2[it.id] && it.lo && it.lo !== lo && it.weeks.includes(T.ITEM[sas[0].id].weeks[0]));
  ok(sameLo.length && sameWeek.length && Math.min(...sameLo.map(sc)) > Math.max(...sameWeek.map(sc)), "the same LO scores above the rest of its week");
  ok(cp.items.slice(0, 2).every(it => it.lo === lo || it.weeks.some(w => T.ITEM[sas[0].id].weeks.includes(w))), "the round starts with the recent topic");
  const homes = cp.items.map(it => it.drug ? "dcat:" + it.cat : it.gw.icm[0] || it.weeks[0] || it.gw.anat[0] || "");
  ok(homes.every((h, i) => i === 0 || h === homes[i - 1] || !homes.slice(0, i - 1).includes(h)), "questions come grouped by week");
  ok(cp.topics.length > 0, `recent topics are named (${cp.topics.join(", ")}) for ${wk}`);
  // C: no activity at all: starts from this week
  T.setSrs({});
  cp = T.contPlan(20);
  ok(cp.items.length === 20 && cp.nAgain === 0, "with nothing answered yet it starts from this week");
  T.setSrs(saved); T.setSeenW({});
}

// 19. Review due takes every due question: Years 1 and 2, drugs, and Year 1 anatomy and ICM (kept out of the Daily 10
// and sprint); the Anatomy and ICM pages review only their own.
{
  const saved = T.getSrs(), Tn = T.dayNum(), now = Math.floor(Date.now() / 1000), S = {};
  const y1icm = T.POOL.find(it => it.sep && it.gw.icm.length), y1anat = T.POOL.find(it => it.sep && it.gw.anat.length);
  const main = T.POOL.find(it => !it.sep && !it.gw.icm.length && !it.gw.anat.length && !it.drug), drug = T.POOL.find(it => it.drug);
  for (const it of [y1icm, y1anat, main, drug]) S[it.id] = [1, Tn - 1, 1, 1, now - 2 * 86400, 0];
  T.setSrs(S);
  const all = T.dueItems(null).map(it => it.id);
  ok([y1icm, y1anat, main, drug].every(it => all.includes(it.id)) && all.length === 4 && T.stats().due === 4, "Review due includes Year 1 ICM and anatomy as well as everything else, and the count matches");
  ok(T.dueItems("icm").map(it => it.id).join() === y1icm.id && T.dueItems("anat").map(it => it.id).join() === y1anat.id, "the ICM and Anatomy reviews still take only their own questions");
  T.setSrs(saved);
}

// 20. Items you add to a list: an unordered list gets them at the end, a routine after the step you chose, and they're
// found like any other item.
{
  const plain = T.POOL.find(it => it.t === "list" && !it.ordered && it.items.length >= 4), routine = T.POOL.find(it => it.t === "list" && it.ordered && it.items.length >= 4);
  T.setAcc({ [plain.id + "#+"]: [[["Beau's lines", "", 0]], 0], [routine.id + "#+"]: [[["Warm your hands", routine.id + "#1", 0], ["Ask about pain", "^", 0]], 0] });
  const qp = T.inst(plain, {}), qr = T.inst(routine, {}), n = plain.items.length;
  ok(qp.items.length === n + 1 && qp.items[n] === "Beau's lines" && /\b5 to find|to find/.test(qp.prompt) && qp.own[n], "an item you added joins the end of a list and counts towards the total");
  const c = { it: plain, q: qp, log: [] }; T.listAdd(c, "beaus lines");
  ok(T.listSeq(c).join() === String(n), "typing it fills its slot");
  ok(qr.items[0] === "Ask about pain" && qr.items[3] === "Warm your hands" && qr.items[2] === routine.items[1][0], "a step you added to a routine goes where you put it (first, or after the step you chose)");
  T.setAcc({});
}

// 21. Acronyms are list questions with a slot per letter: no short-answer question asks what one stands for, the common
// ones are all there, and typing the whole expansion fills each letter.
{
  const sa = T.POOL.filter(it => it.t === "sa" && /stand for|what do the letters|framework for (breaking|structured|urgent)|name the curb|surgical sieve/i.test(it.q));
  ok(!sa.length, `no short-answer question asks what an acronym stands for${sa.length ? ": " + sa.map(it => it.q).slice(0, 3).join("; ") : ""}`);
  const lists = T.POOL.filter(it => it.t === "list"), stand = lists.filter(it => /stand for/i.test(it.title));
  ok(stand.length >= 45 && stand.every(it => it.labels && it.labels.length === it.items.length), `every "what does it stand for" question is a list with a slot per letter (${stand.length})`);
  const want = ["SOCRATES", "SPIKES", "SBAR", "ICE", "WIPER", "AMPLE", "DR ABCDE", "ACVPU", "CURB-65", "CHA₂DS₂-VASc", "HAS-BLED", "SADMANS", "CRAB", "HELLP", "FAST", "STOP-BANG", "MUDPILES", "PIRATES", "ALARMS", "PINCH ME", "TORCH", "SITS", "SCALP", "APGAR", "FeverPAIN", "SNOOP", "VITAMIN CDEF", "OARS", "FRAMES", "CAGE", "HEEADSSS", "ASEPTIC", "DANISH", "SCRIPT", "4 Hs and 4 Ts"];
  const missing = want.filter(a => !lists.some(it => it.title.includes(a) || (it.hint || "").includes(a)));
  ok(!missing.length, `the common acronyms are in the bank${missing.length ? " (missing " + missing.join(", ") + ")" : ""}`);
  const news = lists.find(it => /SBAR stand/.test(it.title)), c = { it: news, q: T.inst(news, {}), log: [] };
  T.listAdd(c, "situation background assessment recommendation");
  ok(T.listSeq(c).length === 4 && T.listOk(c), "typing the whole expansion on one line fills each letter");
  const fp = lists.find(it => /FeverPAIN/.test(it.title)), c2 = { it: fp, q: T.inst(fp, {}), log: [] };
  T.listAdd(c2, "pus on the tonsils");
  ok(T.listSeq(c2).join() === "1", "a phrase that is one item's wording stays one item");
  const soc = lists.find(it => /SOCRATES/.test(it.title));
  ok(T.inst(soc, {}).labels.join("") === "SOCRATES" && !soc.ordered, "the slots spell the acronym, and order isn't marked separately");
}

// 22. Paths and sequences are list questions too: no short-answer question asks for a path or an order, and the main
// pathways are lists whose steps drop into place.
{
  const sa = T.POOL.filter(it => it.t === "sa" && (/\bpath of\b|^(trace|describe) the (path|pathway|course|route)|^(put|list|name|order of)\b.*\b(path|in order|lateral to medial|medial to lateral|deep to superficial|top to bottom|front to back)\b|^order of\b/i.test(it.q)));
  ok(!sa.length, `no short-answer question asks for a path or an order${sa.length ? ": " + sa.map(it => it.q).slice(0, 3).join("; ") : ""}`);
  const lists = T.POOL.filter(it => it.t === "list" && it.ordered);
  const want = ["blood through the heart", "cardiac impulse", "visual pathway", "nephron", "urine from the kidney", "course of the ureter", "bile", "path of sperm", "corticospinal", "dorsal column", "spinothalamic", "lumbar puncture", "epidural", "aqueous", "CSF", "facial nerve", "portal blood", "arteries of the upper limb", "arteries of the lower limb", "venous drainage of the brain", "path of sound", "taste", "parotid", "DVT", "breast", "head and neck", "Papez", "air from the nose", "carpal", "epidermis", "cubital fossa"];
  const missing = want.filter(w => !lists.some(it => it.title.toLowerCase().includes(w.toLowerCase())));
  ok(!missing.length, `the main paths are ordered lists (${want.length})${missing.length ? " (missing " + missing.join(", ") + ")" : ""}`);
}

// 23. Custom quiz by week: every anatomy week (Year 2 ones hold no LOs of their own, their questions are linked to them)
// can be picked and gives its own questions.
{
  const L = [1, 2, 3], fams = ["sa", "num", "list", "lad", "drug"];
  const empty = T.DATA.anat.filter(w => T.POOL.some(it => it.gw.anat.includes(w.id))).filter(w => !T.poolFor({ scope: "weeks", weeks: [w.id], fams, levels: L }).length).map(w => w.id);
  ok(!empty.length, `every anatomy week with questions can be picked in the custom quiz${empty.length ? " (none for " + empty.join(", ") + ")" : ""}`);
  const lower = T.poolFor({ scope: "weeks", weeks: ["a-210"], fams, levels: L });
  ok(lower.length > 0 && lower.every(it => it.gw.anat.includes("a-210") || it.weeks.includes("a-210")), `Year 2 anatomy week 210 gives its anatomy questions (${lower.length})`);
  const med = T.poolFor({ scope: "weeks", weeks: ["y2-210"], fams, levels: L }), both = T.poolFor({ scope: "weeks", weeks: ["y2-210", "a-210"], fams, levels: L });
  ok(med.length > 0 && med.every(it => !it.gw.anat.length) && both.length === med.length + lower.length, `a Year 2 week gives its medicine only (${med.length}); its anatomy is picked separately (${lower.length})`);
  const y1med = T.DATA.y1.flatMap(w => T.poolFor({ scope: "weeks", weeks: [w.id], fams, levels: L })), y1anat = T.poolFor({ scope: "weeks", weeks: T.DATA.anat.filter(w => !w.id.startsWith("a-2")).map(w => w.id), fams, levels: L });
  ok(y1med.length > 0 && y1anat.length > 0 && !y1med.some(it => it.gw.anat.length || y1anat.includes(it)), `Year 1 medicine weeks (${new Set(y1med).size}) and Year 1 anatomy weeks (${y1anat.length}) are picked separately, with no overlap`);
}


// 24. Snooze: a snoozed question (or every question on its LO) leaves the pools and counts until it's back; a snooze
// ends on its day; bringing it back is kept as [0, time] so it syncs.
{
  const it = T.POOL.find(x => x.t === "sa" && !x.sep && T.BY_LO[x.lo].filter(y => !y.sep).length > 2), sib = T.BY_LO[it.lo].find(x => x !== it && !x.sep), lo = "lo:" + it.lo, D = T.dayNum();
  const due = () => T.dueItems(false).map(x => x.id), custom = () => T.poolFor({ scope: "all", fams: ["sa", "num", "list", "lad", "drug"], levels: [1, 2, 3] });
  T.setSrs({ [it.id]: [1, D - 1, 1, 0, 1], [sib.id]: [1, D - 1, 1, 0, 1] });
  ok(due().length === 2 && T.stats().due === 2, "two questions due before snoozing");
  T.setSnooze(it.id, 7);
  ok(T.isSnoozed(it) && !T.isSnoozed(sib) && due().join() === sib.id && T.stats().due === 1 && !custom().includes(it) && custom().includes(sib), "a snoozed question leaves Review due, its count and the custom quiz; the rest of its LO stays");
  T.setSnooze(lo, -1);
  ok(T.isSnoozed(sib) && !due().length && !custom().some(x => x.lo === it.lo), "snoozing its LO puts every question on it away until you bring them back");
  T.wake(lo); T.wake(it.id);
  ok(!T.isSnoozed(it) && !T.isSnoozed(sib) && due().length === 2 && T.getSnz()[lo][0] === 0, "Bring back returns them, and the change is kept so it syncs");
  T.setSnz({ [it.id]: [D, 1] }); const back = !T.isSnoozed(it);
  T.setSnz({ [it.id]: [D + 1, 1] });
  ok(back && T.isSnoozed(it), "a snooze ends on the day it's due back, not before");
  T.setSnz({}); T.setSrs({});
}

// 25. My notes: headings are the MLA content map's conditions; a note's heading is suggested from what it says, it
// links the other headings it names (not ordinary words), your own headings are suggested too, and a heading's quiz
// takes the questions that name it.
{
  ok(T.CONDS.length > 400 && T.CONDS.some(c => c.id === "tachyarrhythmias" && c.syn.includes("atrial fibrillation")), `${T.CONDS.length} headings from the MLA content map, with the conditions it lists under them`);
  const cases = [["Wells >4: straight to CTPA, not D-dimer", "pulmonary-embolism"], ["New AF: CHA2DS2-VASc decides anticoagulation", "tachyarrhythmias"], ["Paracetamol OD staggered: give NAC whatever the level", "drug-overdose"],
    ["Kussmaul breathing and ketones over 3", "diabetic-ketoacidosis"], ["Sensitivity = TP/(TP+FN)", "social-and-population-health"], ["Koplik spots", "measles"], ["Pinpoint pupils and resp depression", "drug-overdose"]];
  const miss = cases.filter(([t, id]) => T.suggestHeads(t)[0] !== id).map(([t]) => t);
  ok(!miss.length, `a note's heading is suggested from what it says (${cases.length - miss.length}/${cases.length})${miss.length ? ": " + miss.join(" / ") : ""}`);
  const names = t => T.mentionsIn(t).map(x => T.headOf(x.id).name);
  ok(!names("omeprazole 20mg OD, QRS 120 ms, all of them, seen in ED, flu-like, AUDIT-C").length && names("PE vs DVT").length === 2 && names("ALL in children")[0] === "Leukaemia" && names("Wolff-Parkinson-White")[0] === "Tachyarrhythmias", "notes link the headings they name, without false hits on ordinary words");
  T.setMy({ a: ["pulmonary-embolism", "Wells >4: CTPA; if DVT signs, scan the leg", 1, 1], b: ["~Amiodarone", "causes hypothyroidism", 2, 2] });
  const html = T.noteHTML("Wells >4: CTPA; if DVT signs, scan the leg", "pulmonary-embolism");
  ok(/data-mcond="deep-vein-thrombosis"/.test(html) && !/data-mcond="pulmonary-embolism"/.test(T.noteHTML("PE again", "pulmonary-embolism")), "a note links other headings it mentions, not its own");
  ok(T.suggestHeads("amiodarone and the thyroid")[0] === "x-amiodarone", "your own headings are suggested too");
  T.setMy({});
  // My questions: a few made from each quick note, in its own words, joining the bank
  { T.setMy({}); T.setMyQ({});
    let g = T.genQs("Wells over 4: straight to CTPA for PE. If DVT signs, scan the leg first", "pulmonary-embolism");
    ok(g.length === 3 && g[0].kind === "which" && g[0].a === "Pulmonary embolism" && !/\bPE\b/.test(g[0].q) && g.some(x => x.a === "CTPA" && x.q === "Wells over 4: straight to _____ for PE") && g.some(x => x.a === "DVT" && x.also.includes("Deep vein thrombosis") && !x.also.includes("venous thromboembolism")),
      "a note makes a which-condition question (its names blanked) and fill-the-gaps on its key terms");
    g = T.genQs("Tension pneumothorax: needle decompression 2nd ICS MCL (or 4th/5th ICS mid-axillary in adults now), then a chest drain.\n- Don't wait for a CXR if they're peri-arrest\n- Tracheal deviation is a late sign", "pneumothorax");
    ok(["chest drain", "CXR", "Tracheal deviation"].every(a => g.some(x => x.a === a)) && g.some(x => x.q === "Pneumothorax: _____ is a late sign") && g.length === 4, "each line makes one, with the heading for context when the line doesn't name it");
    g = T.genQs("Amiodarone causes hypothyroidism (and sometimes hyperthyroidism)", "~Amiodarone");
    ok(g.length === 1 && g[0].a === "hypothyroidism" && g[0].q.startsWith("Amiodarone causes _____"), "the heading itself and terms in brackets aren't blanked; your own headings get no which-condition");
    g = T.genQs("Acute asthma management:\n- Oxygen to sats 94-98%\n- Prednisolone 40 mg for 5 days", "asthma");
    ok(g.some(x => x.a === "5 days" && x.also.join() === "5" && x.q === "Acute asthma management: Prednisolone 40 mg for _____") && g.some(x => x.a === "Oxygen"), "a heading line over bullets is their context; numbers also accept just the number");
    ok(!T.genQs("Koplik spots", "measles").length && T.genQs("Paracetamol overdose: give NAC if level above the treatment line at 4 hours", "").every(x => x.kind === "gap"), "too short a note makes none; Unsorted ones get no which-condition");
    T.setMy({ n1: ["pulmonary-embolism", "Wells over 4: straight to CTPA for PE. If DVT signs, scan the leg first", 1, 1] });
    const before = T.POOL.length, made = T.makeQs("n1"); T.buildMyPool(true);
    ok(T.POOL.filter(it => it.my).every(it => it.yld === 3) && T.POOL.some(it => it.my), "questions from your own notes count as high yield");
    const mine = T.POOL.filter(it => it.my), ctpa = mine.find(it => it.model === "CTPA");
    ok(made === 3 && T.POOL.length === before + 3 && mine.every(it => it.fam === "sa" && !it.sep && it.lvl === 2), "they join the bank as short answers");
    const cq = T.inst(ctpa, {});
    ok(cq.grade("CTPA").ok && !cq.grade("d-dimer").ok && cq.src === "My notes · Pulmonary embolism" && cq.note.id === "n1" && /From your note: Wells over 4: straight to <b>CTPA<\/b>/.test(cq.why), "marked like the bank's, showing the note's sentence after");
    ok(T.myGrade("a drain in the chest", "chest drain") && !T.myGrade("chest x-ray", "chest drain"), "an answer with all the key words counts, in any order");
    ok(T.condItems("pulmonary-embolism").includes(ctpa), "Quiz this condition includes them");
    const Q = T.getMyQ(), id = Object.keys(Q).find(k => Q[k][2] === "CTPA"), dvt = Object.keys(Q).find(k => Q[k][2] === "DVT"), wh = Object.keys(Q).find(k => Q[k][4] === "which");
    Q[wh] = [...Q[wh].slice(0, 6), 5, 1];  // you edited the which-condition one
    T.setMy({ n1: ["pulmonary-embolism", "Wells over 4: straight to CTPA for PE", 1, 2] }); T.makeQs("n1");
    ok(Q[id][0] === "n1" && Q[dvt][0] === null && Q[dvt][8] === "n1" && Q[wh][0] === "n1", "editing the note remakes them: the same one stays, a gone one is deleted, ones you edited are kept");
    Q[id] = [null, "", "", [], "gap", 1, 9, 0, "n1"]; T.makeQs("n1");
    ok(Q[id][0] === null, "a question you deleted stays deleted");
    T.dropQs("n1"); T.buildMyPool(true);
    ok(Object.values(Q).every(x => x[0] === null) && T.POOL.length === before, "deleting the note deletes its questions");
    T.setMy({ n2: ["pneumothorax", "Tracheal deviation is a late sign of tension", 1, 1] }); ok(T.ensureQs() === 2 && T.ensureQs() === 0, "notes without questions get theirs once");
    T.setMy({}); T.setMyQ({}); T.buildMyPool(true); }
  // Duplicates: the same note (or all of it inside an older one), a similar one, or a different one on the same heading
  T.setMy({ a: ["pulmonary-embolism", "Wells over 4: straight to CTPA. Under 4: D-dimer first", 1, 1], b: ["asthma", "Acute asthma: SABA nebs, steroids, ipratropium, then magnesium", 2, 2], c: ["measles", "Koplik spots come before the rash", 3, 3] });
  let dn = T.similarNote("wells over 4 - straight to CTPA. under 4 d-dimer first");
  ok(dn && dn.id === "a" && dn.same, "the same note in other punctuation is a duplicate");
  dn = T.similarNote("Koplik spots");
  ok(dn && dn.id === "c" && dn.same, "a note that's all inside an older one counts as the same");
  dn = T.similarNote("Wells score >4 means CTPA, otherwise do a D-dimer");
  ok(dn && dn.id === "a" && !dn.same && ["well", "ctpa", "dimer"].every(w => dn.shared.has(w)), "a reworded note is similar, with the shared words");
  ok(!T.similarNote("Asthma: SABA first line, then ICS") && !T.similarNote("PE") && !T.similarNote("Massive PE with shock: thrombolyse"), "different notes on the same condition aren't flagged");
  ok(T.similarNote("PE: CTPA is the investigation of choice; D-dimer only if Wells is low", "pulmonary-embolism").id === "a", "a short note mostly inside a longer one on the same condition is similar");
  T.setMy({ d: ["~Hyperkalaemia", "Hyperkalaemia: ECG changes - tall tented T waves, flat P, wide QRS", 4, 4] });
  ok(!T.similarNote("Hypokalaemia: ECG changes - flat T waves, U waves, ST depression", "~Hypokalaemia") && !!T.similarNote("Hyperkalaemia ECG: tented T waves, flattened P waves, broad QRS", "~Hyperkalaemia"), "notes under different headings need to be much closer");
  ok(T.mergeText("A line\n- b point", "- b point\n- c point") === "A line\n- b point\n- c point", "merging adds only the new lines");
  ok(T.mergeText("x y z", "X, y z and w") === "X, y z and w" && T.mergeText("long old note with more", "old note") === "long old note with more", "if one holds the other, merging keeps the longer");
  T.setMy({});
  const pe = T.condItems("pulmonary-embolism");
  ok(pe.length > 10 && pe.every(it => / pulmonary embol| pe /.test(it.chay)), `Quiz this condition takes the questions that name it (${pe.length} for pulmonary embolism)`);
}

// 20. Muscles, nerves and arteries: every card gets its drills; wrong options are real values from other cards that
// never name the card asked about; a "which muscle / which nerve" prompt never gives the answer away; drills stay out
// of the Daily 10 and the quiz's overall progress; the long lists take any one item.
{
  const ar = T.POOL.filter(it => it.ar), ents = Object.values(T.AE);
  const nm = e => e.name.toLowerCase().replace(/\s*\([^)]*\)/g, "").replace(/ (nerves?|arter(y|ies))$/, "");
  ok(ents.filter(e => e.k === "m").length >= 190 && ents.filter(e => e.k === "n").length >= 45 && ents.filter(e => e.k === "a").length >= 70, `the reference has ${ents.filter(e => e.k === "m").length} muscles, ${ents.filter(e => e.k === "n").length} nerves and ${ents.filter(e => e.k === "a").length} arteries`);
  ok(ents.every(e => T.AR_IT[e.id] && T.AR_IT[e.id].length >= 2) && ents.filter(e => e.k === "m").every(e => ["o", "i", "n", "a", "x"].every(q => T.ITEM[`ar:${e.id}:${q}`])), `every card has its drills (${ar.length} in all), every muscle on origin, insertion, nerve, blood supply and action`);
  let leak = [], given = [];
  for (const it of ar) for (let r = 0; r < 4; r++) {
    const q = T.inst(it, { mcq: true, focus: null });
    if (q.kind === "mcq" && !["w", "j", "m"].includes(it.aq)) q.opts.forEach((o, i) => { if (i !== q.right && o.toLowerCase().includes(nm(it.ar))) leak.push(`${it.id}: ${o.slice(0, 60)}`); });
    if (["w", "j"].includes(it.aq)) { const p = q.prompt.toLowerCase(); if (p.includes(nm(it.ar))) given.push(it.id); }
  }
  ok(!leak.length, `no wrong option names the muscle, nerve or artery asked about${leak.length ? ": " + leak.slice(0, 3).join("; ") : ""}`);
  ok(!given.length, `"which muscle is this" and "which nerve is damaged" never name the answer${given.length ? ": " + given.slice(0, 3).join("; ") : ""}`);
  const ss = T.ITEM["ar:m-supraspinatus:n"], ws = T.arWrong(ss.ar, "n", 8).map(x => T.arVal(x, "n"));
  ok(ws.length >= 3 && ws.every(v => !/^suprascapular nerve/i.test(v)), "a muscle's nerve isn't offered back to it as a wrong option (infraspinatus's suprascapular nerve isn't a distractor for supraspinatus)");
  ok(ar.every(it => it.sep) && !T.quizItemsFor("quiz", "", "quiz").some(it => it.ar) && T.quizItemsFor("qar", "all").length === ar.length, "drills stay out of the Daily 10 and the overall quiz progress, and have their own");
  ok(T.topicKey(ss) === "ar:m-supraspinatus" && T.topicItems("ar:m-supraspinatus").length === T.AR_IT["m-supraspinatus"].length, "snoozing all of a card's drills works");
  const big = ar.find(it => it.aq === "m" && it.ar.list.length > 10);
  if (big) {
    const q = T.inst(big, {}), L = big.ar.list;
    ok(q.grade(L[3][0]).ok && q.grade(L[L.length - 1][0].toLowerCase()).ok && !q.grade("deltoid and nonsense zzq").ok, `a nerve with ${L.length} muscles takes any one of them (${big.ar.name})`);
  }
  const rad = T.ITEM["ar:n-radial-nerve:m"], ecc = T.ITEM["ar:a-external-carotid-artery:b"];
  ok(rad && rad.t === "list" && rad.items.some(x => /triceps/i.test(x[0])) && ecc && ecc.ordered && /superior thyroid/i.test(ecc.items[0][0]), "nerve muscle lists and ordered branch lists are full-list questions (external carotid in order, superior thyroid first)");
  const tib = T.ITEM["ar:n-tibial-nerve:j"], tq = T.inst(tib, { mcq: true, focus: null });
  ok(tq.opts.length === 4 && tq.opts[tq.right].includes("Tibial nerve"), "injury questions offer four nerves with the right one");
  const bb = T.ITEM["ar:m-biceps-brachii:n"], bq = T.inst(bb, { mcq: true, focus: null });
  ok(/data-argo="n-musculocutaneous-nerve"/.test(bq.explain), "the card shown after a drill links the nerve to its own card");
}

// 21. Anatomy spotter: every pin has its picture and at least one question; every model answer is marked right; no question
// names the pinned structure or asks what it is; the picture's text doesn't either until it's answered; nerve, action and
// artery answers agree with the muscle's reference card; stations stay out of the other quizzes; the builder's filters work.
{
  const sp = T.POOL.filter(it => it.sp && it.t !== "order"), P = T.SP.pins.slice(0, data.spot.pins.length), V = Object.fromEntries(Object.entries(T.SP.views).filter(([k]) => !/^dg\d/.test(k)));  // the labelled pictures have their own checks, below
  const GEN = new Set("muscle nerve artery vein bone joint part branch head long short left right upper lower ligament lobe gland space tract common anterior posterior superior inferior lateral medial deep superficial great small body surface process fossa brain front back side external internal major minor muscles arteries ligaments canal foramen neck groove area segment sinus fibres bronchus kidney attachment opening tendon".split(" "));
  const words = s => s.toLowerCase().replace(/[^a-z ]/g, " ").split(" ").filter(w => w.length > 3 && !GEN.has(w)), names = (text, name) => words(name).filter(w => words(text).some(x => x.slice(0, 6) === w.slice(0, 6)));
  ok(Object.keys(V).length >= 116 && P.length >= 410 && sp.length >= 540, `the spotter has ${Object.keys(V).length} pictures, ${P.length} pins and ${sp.length} questions`);
  ok(Object.values(V).every(v => v[4].length > 4000) && P.every(p => V[p[0]] && p[3] > 5 && p[4] > 5 && p[3] < V[p[0]][2] - 5 && p[4] < V[p[0]][3] - 5) && P.every((p, i) => sp.some(it => it.spn === i)), "every pin sits inside its picture and has a question");
  ok(P.every(p => { const hx = p[3] + p[5] * 62, hy = p[4] + p[6] * 62; return hx > 12 && hy > 12 && hx < V[p[0]][2] - 12 && hy < V[p[0]][3] - 12; }), "every pin's head is inside its picture");
  const far = Object.entries(V).filter(([, v]) => v[5]), box = far.filter(([, v]) => { const [x, y, w, h] = v[6], e = 1; return !(v[5].length > 4000 && Math.abs(w / h - v[2] / v[3]) < .01 && w > v[2] * .9); }).map(x => x[0]);
  ok(far.length >= 102 && !box.length, `${far.length} close-ups also have a picture of the whole limb or region on the same scale${box.length ? ": wrong " + box.join(", ") : ""}`);
  const FULL = "caecum-open brain-coronal breast-fat breast-ducts pelvic-floor breast-front breast-inside colon pelvis-female-bones skull-side skull-inside brain-side brain-mid brain-below cord-section sole-1 sole-2 sole-3".split(" "), lone = Object.keys(V).filter(k => !V[k][5] && !FULL.includes(k) && !/^ph\d/.test(k)); ok(!lone.length, `every other picture already shows its whole model${lone.length ? ": no whole picture for " + lone.join(", ") : ""}`);
  ok(P.every(p => { const [x, y, w, h] = V[p[0]][6] || [0, 0, V[p[0]][2], V[p[0]][3]]; return p[3] > x && p[4] > y && p[3] < x + w && p[4] < y + h; }), "every pin is inside the whole picture too");
  const wrong = sp.filter(it => !T.spGrade(it, it.model)); ok(!wrong.length, `every spotter model answer is marked right${wrong.length ? ": " + wrong.slice(0, 8).map(it => `${it.q} ${it.model} [${it.acc}]`).join("; ") : ""}`);
  const blank = sp.filter(it => T.spGrade(it, "I am not sure about the pinned structure")); ok(!blank.length, `a non-answer is never marked right${blank.length ? ": " + blank.slice(0, 3).map(it => it.q).join("; ") : ""}`);
  // Names that share a word with a question for a good reason (another structure, or a place that isn't the answer).
  const FINE = /digitorum profundus|snuffbox|median nerve when|femoral (sheath|neck)|leaving the cerebellum/i;
  // The kind of thing that is pinned (nouns.txt: "membrane", "part of the brachial plexus") may be in the question; which one it is may not.
  const KINDS = new RegExp("\\bpinned (" + fs.readFileSync(path.join(__dirname, "..", "spotter", "nouns.txt"), "utf8").split("\n").filter(l => / \| /.test(l) && l[0] !== "#").map(l => l.split(" | ")[0].replace("!", "")).sort((a, b) => b.length - a.length).map(n => n.replace(/^(.*?)( of .*)?$/, "$1(?:e?s)?$2")).join("|") + ")\\b", "g");
  const told = sp.filter(it => it.spn != null && !it.dg && (it.nm && it.set !== 1 ? T.spGrade(it, it.q) : it.set === 1 ? it.q.toLowerCase().includes(it.what.toLowerCase().replace(/ \(.*?\)| muscles?$/g, "")) : names(it.q.replace(KINDS, "pinned one"), it.sp[1]).length && !FINE.test(it.q))); ok(!told.length, `no question names its pinned structure${told.length ? ": " + told.slice(0, 3).map(it => it.sp[1] + " / " + it.q).join("; ") : ""}`);
  ok(sp.filter(it => !it.nm).every(it => !/^(what is (this|the pinned)|name|identify)( the pinned)? ?(structure|muscle|nerve|artery|vein|bone|vessel|organ)?[?.]?$/i.test(it.q)), "no question just asks what the pinned structure is, unless naming questions are switched on");
  // Each question stands on its own: it says what kind of thing is pinned, never "here", and one that asks for two things needs two.
  const vague = sp.filter(it => /pinned structure|\bhere\b|\bthis (nerve|artery|vein|muscle|bone|structure)\b|^Which one is/i.test(it.q)); ok(!vague.length, `every spotter question is worded in full${vague.length ? ": not " + vague.length + ", such as " + vague[0].q : ""}`);
  // A naming question is marked on what it asks: the side, the head or the branch only if it says so, and never a word it has already said.
  const nms = sp.filter(it => it.nm), side = /\b(left|right)\b/i, plain = it => it.model.replace(/\.$/, "");
  const unsaid = nms.filter(it => (side.test(plain(it)) && !side.test(it.q) && !T.spGrade(it, plain(it).replace(side, "")) && !/coronary/i.test(it.model))
    || (/^((long|short|lateral|medial|oblique|transverse) head|(deep|superficial|dorsal|ascending) branch|.* (part|horn|turn|process|limb)) of/i.test(plain(it)) && /\b(muscle|nerve|artery|space|bone)\./.test(it.q) && !T.spGrade(it, plain(it).replace(/^.*? of (the )?/i, ""))));
  ok(!unsaid.length, `naming questions ask for all they mark${unsaid.length ? ": not " + unsaid.slice(0, 3).map(it => plain(it) + " / " + it.q).join("; ") : ""}`);
  const twice = nms.filter(it => !/, and /.test(it.q) && (it.ways || [it.acc]).every(w => w.includes(" + ") && w.split(" + ").some(g => !side.test(g) && T.gradeSA(it.q, g)))); ok(!twice.length, `naming questions don't want a word they have said${twice.length ? ": not " + twice.slice(0, 3).map(it => it.q + " / " + it.acc).join("; ") : ""}`);
  const say = [["Cervix of the uterus", "cervix"], ["Anterior cruciate ligament", "ACL"], ["Urinary bladder", "bladder"], ["Clavicle", "collarbone"], ["Arch of the aorta", "aortic arch"], ["Head of femur", "femoral head"], ["Vermis of cerebellum", "cerebellar vermis"], ["Broad ligament of the uterus", "broad ligament"], ["Lumbricals of the foot", "lumbricals"], ["Cochlear branch of the vestibulocochlear nerve", "cochlear nerve"],
    ["Cochlear branch of the vestibulocochlear nerve", "vestibulocochlear nerve", 1], ["Vestibular branch of the vestibulocochlear nerve", "vestibulocochlear nerve", 1], ["Left kidney", "kidney", 1], ["Left kidney", "right kidney", 1], ["Arch of the aorta", "aorta", 1], ["Long head of biceps brachii", "biceps", 1]];
  const sayBad = say.filter(([n, a, no]) => { const L = nms.filter(it => plain(it) === n); return !L.length || L.some(it => T.spGrade(it, a) !== !no); }); ok(!sayBad.length, `names in other words are marked fairly${sayBad.length ? ": not " + sayBad.join("; ") : ""}`);
  const half = sp.filter(it => /^Name two\b|\bName (both|two)\b/.test(it.q) && !it.two && !(it.ways || [it.acc]).every(w => w.includes(" + "))); ok(!half.length, `a question that asks for two things isn't marked right for one${half.length ? ": " + half.slice(0, 5).map(it => `${it.q} [${it.acc}]`).join("; ") : ""}`);
  ok(["sp05addc41", "sp28b47c05", "sr7195f560", "srf481b3c7"].every(id => T.ITEM[id]) && T.ITEM.sp05addc41.q.includes("damaged at the pin"), "a reworded question keeps its id, so its progress stays");
  const early = P.map((p, i) => [p, T.spSVG(i, false), T.spSVG(i, true)]); ok(early.every(([p, a, b]) => !a.includes(`The pin is on`) && !a.includes("spout") && b.includes(`The pin is on`)), "the name and outline only appear after answering");
  const off = []; for (const it of sp) { const e = T.AE[it.sp[2]], k = /^Which nerve supplies(?!.*, and which)/.test(it.q) ? "n" : /^What is the main action/.test(it.q) ? "x" : /^Which artery supplies/.test(it.q) ? "a" : null; if (!k) continue; if (e && e.k === "m" && !T.spGrade(it, e.f[k])) off.push(`${it.sp[1]}: ${e.f[k]}`); }
  ok(!off.length, `nerve and action answers agree with the muscle cards${off.length ? ": " + off.slice(0, 4).join("; ") : ""}`);
  ok(sp.every(it => T.loByKey[it.slo]), "every spotter question belongs to a real LO");
  const fem = ["y2-212-35", "y2-212-40", "y2-212-41", "y2-212-44", "y2-228-23", "y2-228-24", "a-111-5", "a-111-7", "a-114-3", "a-114-4", "a-114-5", "a-114-6", "a-114-7", "a-114-8"].filter(k => !sp.some(it => it.slo === k)); ok(!fem.length, `the female pelvis and breast LOs have stations${fem.length ? ": missing " + fem.join(", ") : ""}`);
  ok(sp.every(it => it.sep && !it.lo && !it.los.length && !T.multiAlts(it)) && !T.quizItemsFor("quiz", "", "quiz").some(it => it.sp) && !Object.values(T.BY_LO).flat().some(it => it.sp), "stations stay out of the other quizzes, LO ratings and the overall quiz progress");
  // Organs and areas, exact structures, types and what a question is about.
  const AREA = Object.fromEntries(T.SPA.map(a => [a.id, a])), pick = x => T.spPool({ regs: [], yr: "all", ask: "all", names: "on", status: [], ...x }), KD = T.SP_KINDS.map(x => x[0]), TP = T.SP_TOPICS.map(x => x[0]);
  { const lost = sp.filter(it => !it.at.length && !it.dg || !it.at.every(a => AREA[a]) || (it.spn != null && !it.dg && !(KD.includes(it.kd) && it.st))); ok(T.SPA.length === 53 && !lost.length, `every spotter question is in one of ${T.SPA.length} organs and areas${lost.length ? ": not " + lost.length + ", such as " + lost[0].what : ""}`);
    const thin = T.SPA.filter(a => pick({ regs: [a.reg], areas: [a.id] }).length < 15).map(a => a.name); ok(!thin.length, `each area has at least 15 questions${thin.length ? ": not " + thin : ""}`);
    const heart = pick({ regs: ["thorax"], areas: ["heart"] }), both = pick({ regs: ["thorax", "lower"], areas: ["heart"] }), lower = pick({ regs: ["lower"] }); ok(heart.length && heart.every(it => it.at.includes("heart")) && both.length === new Set([...heart, ...lower]).size, "picking the heart leaves out the rest of the thorax, and a region without areas picked stays whole");
    const mv = pick({ regs: ["thorax"], areas: ["heart", "lungs"], strs: ["heart:Mitral valve"] }), lungs = pick({ regs: ["thorax"], areas: ["lungs"] }); ok(mv.some(it => it.st === "Mitral valve") && mv.filter(it => !it.at.includes("lungs")).every(it => it.st === "Mitral valve") && mv.length > lungs.length, "exact structures narrow their own area only");
    ok(!pick({ regs: ["lower"], areas: ["heart"] }).some(it => it.at.includes("heart") && !it.at.some(a => AREA[a].reg === "lower")) && pick({ regs: ["thorax"], areas: ["gone"] }).length === pick({ regs: ["thorax"] }).length, "an area whose region isn't picked, or that no longer exists, is ignored");
    const kinds = KD.map(k => pick({ kinds: [k] })); ok(kinds.every((p, i) => p.length > 50 && p.every(it => it.kd === KD[i])), `types of structure: ${T.SP_KINDS.map((x, i) => `${x[1].toLowerCase()} ${kinds[i].length}`).join(", ")}`);
    const asks = TP.map(t => pick({ asks: [t], names: "off" })); ok(asks.every((p, i) => p.length > 200 && p.every(it => T.spTops(it).includes(TP[i]))) && new Set(asks.flat()).size === pick({ names: "off" }).length, `what they ask about: ${T.SP_TOPICS.map((x, i) => `${x[1].toLowerCase()} ${asks[i].length}`).join(", ")}`);
    const top = q => T.spTops({ t: "sa", q, kd: "m" }).join(""), ex = [["Which nerve supplies the pinned muscle?", "n"], ["What is the main action of the pinned muscle?", "x"], ["Which artery supplies the pinned organ?", "b"], ["Where does the pinned muscle insert?", "a"], ["What passes behind the pinned nerve?", "p"], ["A patient cannot straighten the knee. Which nerve is damaged?", "nxc"], ["Where does lymph from the pinned organ drain first?", "b"]].filter(([q, t]) => top(q) !== t); ok(!ex.length, `questions are sorted by what they ask${ex.length ? ": not " + ex.map(([q]) => q + " " + top(q)).join("; ") : ""}`);
    ok(sp.filter(it => /^Which nerve supplies/.test(it.q || "")).every(it => T.spTops(it).includes("n")) && sp.filter(it => /main action/.test(it.q || "")).every(it => T.spTops(it).includes("x")), "with every plain nerve and action question where it belongs");
    const names = new Map(); for (const it of sp) if (it.st) for (const a of it.at) names.set(a + ":" + it.st.toLowerCase().replace(/\(.*?\)|\b(the|of)\b|[^a-z]/g, ""), (names.get(a + ":" + it.st.toLowerCase().replace(/\(.*?\)|\b(the|of)\b|[^a-z]/g, "")) || new Set()).add(it.st)); const dup = [...names.values()].filter(x => x.size > 1).map(x => [...x].join(" / ")); ok(!dup.length, `each structure is listed once${dup.length ? ": not " + dup.join("; ") : ""}`);
    const say = x => T.spPlaces({ regs: [], ...x }).join(", "); ok(say({ regs: ["upper", "thorax"], areas: ["heart", "lungs"], strs: ["heart:Mitral valve"] }) === "Upper limb, Mitral valve, Lungs, airways and pleura", `and the choice is put in words (${say({ regs: ["upper", "thorax"], areas: ["heart", "lungs"], strs: ["heart:Mitral valve"] })})`); }
  const two = sp.find(it => /arise from the pinned landmark/.test(it.q) && it.two), one = { regs: ["neuro"], yr: "all", ask: "write", status: [] };
  ok(two && T.spGrade(two, "stylohyoid and styloglossus") && !T.spGrade(two, "stylohyoid"), "a \"name two\" question needs two different answers");
  ok(T.spPool(one).length > 40 && T.spPool(one).every(it => it.at.some(a => AREA[a].reg === "neuro")) && T.spPool({ regs: [], yr: "all", ask: "write", status: [] }).length === sp.filter(it => !it.nm).length, "the region filter works");
  const y1 = T.spPool({ regs: [], yr: "1", ask: "write", status: [] }).length, y2 = T.spPool({ regs: [], yr: "2", ask: "write", status: [] }).length; ok(y1 > 100 && y2 > 100 && y1 + y2 === sp.filter(it => !it.nm).length, `stations cover both years (${y1} from Year 1 LOs, ${y2} from Year 2)`);
  const k = T.topicKey(sp[0]); T.setSnooze(k, 7); ok(k.startsWith("sp:") && T.isSnoozed(sp[0]) && T.topicItems(k).every(it => it.spn === sp[0].spn) && T.spPool({ regs: [], yr: "all", ask: "write", status: [] }).length === sp.filter(it => !it.nm).length - T.topicItems(k).filter(it => !it.nm).length, "snoozing a pin takes its questions out"); T.setSnz({});
  // Rhodri's questions and lab photos.
  const base = { regs: [], yr: "all", ask: "write", status: [] }, pool = x => T.spPool({ ...base, ...x }), rd = sp.filter(it => it.set === 1), ph = Object.keys(V).filter(k => /^ph\d/.test(k)), none = sp.filter(it => it.spn == null);
  ok(rd.length > 4200 && ph.length === 107 && P.filter(p => /^ph\d/.test(p[0])).length === 757, `${rd.length} of Rhodri's questions, and ${P.filter(p => /^ph\d/.test(p[0])).length} pins on ${ph.length} lab photos`);
  ok(pool({ set: "app" }).length + pool({ set: "rd" }).length === pool({}).length + sp.filter(it => it.set === 2).length && pool({ set: "app" }).every(it => it.set !== 1) && pool({ set: "rd" }).every(it => it.set), "you can pick this app's questions, Rhodri's or both");
  ok(pool({}).every(it => !it.nm) && pool({ names: "only" }).every(it => it.nm) && pool({ names: "only" }).length > 900 && pool({ names: "on" }).length === sp.length, `questions that ask for the name (${sp.filter(it => it.nm).length}) are left out unless you ask for them`);
  ok(pool({ pics: "lab" }).every(it => /^ph\d/.test(it.sp[0]) || it.photo) && pool({ pics: "3d" }).every(it => it.spn != null && !/^(ph|dg)\d/.test(it.sp[0])) && pool({ pics: "dg" }).every(it => it.dg && !it.photo) && pool({ pics: "none" }).every(it => it.spn == null) && pool({ pics: "lab" }).length + pool({ pics: "3d" }).length + pool({ pics: "dg" }).length + pool({ pics: "none" }).length === pool({}).length && pool({ pics: "lab" }).length > 2000, `the picture filter works (${pool({ pics: "lab" }).length} on lab photos, ${pool({ pics: "3d" }).length} on 3D models, ${pool({ pics: "dg" }).length} on diagrams, ${none.length} with no picture)`);
  ok(pool({ how: "exam" }).every(it => it.spn != null) && pool({ how: "exam", pics: "none" }).length === none.length, "exam stations all have a picture, unless you pick the ones without");
  const num = rd.filter(it => /\bpin(ned)? (number|no\.?) ?\d|\bnumber(ed)? \d|\blabel(l?ed)?\b/i.test(it.q)); ok(!num.length && ph.every(k => /^Lab model [A-Z]{2}\d+(\/\d)?: /.test(V[k][0]) && !V[k][5]), `no question points at a printed number, and photo titles don't give anything away${num.length ? ": " + num.slice(0, 3).map(it => it.q).join("; ") : ""}`);
  const lost = none.filter(it => /\bpinned\b/.test(it.q)), bare = rd.filter(it => it.spn != null && !it.nm && /undefined|@|\{|\}|\|/.test(it.q + it.model + it.why)); ok(!lost.length && !bare.length, `questions without a picture never mention a pin${lost.length ? ": " + lost[0].q : ""}${bare.length ? ": " + bare[0].q : ""}`);
  // Fact check of Rhodri's set (spotter/README.md): slips that were found and fixed stay fixed.
  const pinAt = (v, n) => P.find(p => p[0] === v && p[1] === n), of = (n, re) => rd.filter(it => it.what === n && (!re || re.test(it.q))), marks = (n, a) => of(n).filter(it => it.nm).every(it => T.spGrade(it, a));
  ok(pinAt("ph50", "Transverse arytenoid muscle")[4] < pinAt("ph50", "Oblique arytenoid muscle")[4], "the transverse and oblique arytenoid pins are on the right muscles (18 and 19 on the model)");
  ok(["Fibularis (peroneus) brevis|peroneus brevis", "Common fibular (peroneal) nerve|common peroneal nerve", "Fifth lumbar vertebra|L5", "Mitral valve|mitral", "Superior segment, left lower lobe|apical segment, lower lobe"].every(x => { const [n, a] = x.split("|"); return of(n).some(it => it.nm) && marks(n, a); }), "naming questions take the other usual names");
  ok(["Fibularis (peroneus) tertius|peroneus longus", "Common fibular (peroneal) nerve|deep peroneal nerve", "Foramen caecum of the skull|skull", "Ampulla of uterine tube|fallopian tube", "Hard palate|maxilla", "Lactiferous duct|black"].every(x => { const [n, a] = x.split("|"); return of(n).some(it => it.nm) && of(n).filter(it => it.nm).every(it => !T.spGrade(it, a)); }), "and not a neighbour's name or a stray word");
  const occ = of("Occipital belly of occipitofrontalis", /main action/)[0]; ok(occ && T.spGrade(occ, "pulls the scalp back") && !T.spGrade(occ, "wrinkles the forehead"), "the occipital belly pulls the scalp back");
  const garble = rd.filter(it => /eee|\bIIIs\b|crosse\b|\b(\w+) \1\b|does the pinned (structures|ligaments|muscles|nerves|arteries|veins)\b/i.test(it.q + " | " + it.model + " | " + it.why)); ok(!garble.length, `no broken wording in the imported questions${garble.length ? ": " + garble[0].q + " / " + garble[0].model : ""}`);
  const nq = sp.find(it => it.nm && it.ways), ni = T.inst(sp.find(it => it.nm), {}); ok((!nq || nq.ways.every(w => w)) && /^It starts with/.test(ni.hint.text) && T.inst(none[0], {}).fig == null && !T.inst(none[0], {}).what, "a naming question's hint is its first letter, and a question without a picture draws none");
  ok(rd.filter(it => !it.nm && it.spn != null).every(it => !sp.some(x => !x.set && x.spn === it.spn && x.q === it.q)), "none of his questions repeats one of the app's on the same pin");
  const s0 = T.getSrs(); T.setSrs({ [sp[1].id]: [0, T.dayNum() - 1, 1, 0] }); ok(T.dueItems(false).includes(sp[1]) && T.dueArea(sp[1]) === "Anatomy spotter", "a missed station comes back in Review due"); T.setSrs(s0);

  // Pins checked against the numbers printed on the lab models (the university's keys): the two that were wrong stay fixed.
  ok(pinAt("ph31", "Anterior tibial artery")[4] < pinAt("ph31", "Dorsalis pedis artery")[4] - 100 && P.some(p => p[0] === "ph5" && /^Bursa .*teres major.*latissimus/.test(p[1])) && !P.some(p => p[0] === "ph5" && /subcoracoid/i.test(p[1])) && !!pinAt("ph3", "Subcoracoid bursa"), "on the foot model the anterior tibial artery is pinned above the ankle and dorsalis pedis below it, and the shoulder's bursae are on the right pictures");
  // One model, every pin.
  const lab = Object.values(T.MDL).filter(m => m.no && m.views.length), all3 = Object.values(T.MDL).filter(m => !m.no), inLab = lab.flatMap(m => m.views);
  ok(lab.length === 21 && inLab.length === ph.length && new Set(inLab).size === ph.length && all3.length === Object.keys(V).length - ph.length && lab.every(m => m.views.includes(m.cover)), `every picture belongs to one model (${lab.length} lab models, ${all3.length} 3D)`);
  const noName = P.map((p, n) => n).filter(n => !(T.PIN_IT[n] || []).some(it => it.nm)); ok(!noName.length, `every pin has a question that asks for its name${noName.length ? ": not " + noName.slice(0, 5).map(n => P[n].slice(0, 2).join(" ")).join("; ") : ""}`);
  const badRun = Object.values(T.MDL).filter(m => { const pins = m.pins, pic = l => l.filter(it => it.spn != null), of1 = a => T.modelItems(m, a), nmr = of1("name"), one1 = pic(of1("one")), every = pic(of1("all")); return nmr.length !== pins.length || !nmr.every(it => it.nm) || new Set(nmr.map(it => it.spn)).size !== pins.length || one1.length !== pins.length || new Set(one1.map(it => it.spn)).size !== pins.length || new Set(every.map(it => it.spn)).size !== pins.length || new Set(every).size !== every.length; }); ok(!badRun.length, `a run through a model asks about every pin on it once${badRun.length ? ": not " + badRun.slice(0, 3).map(m => m.name).join(", ") : ""}`);

  // The numbers in the university's guides: each has a pin, or a name to ask about in words; what the photos don't show is on a stand-in.
  const G = T.SP.guides, lv = T.SP.lv, glab = Object.values(T.MDL).filter(m => m.no), nums = G.flatMap(g => g[5]), np = nums.filter(r => r[1] < 0);
  ok(G.length === 34 && glab.length === 37 && nums.length > 1400 && np.length < 130 && G.every(g => new Set(g[5].map(r => r[0])).size === g[5].length) && nums.every(r => r[1] >= 0 ? P[r[1]] : r[2]), `the ${G.length} guides have ${nums.length} numbers: ${nums.length - np.length} have a pin and ${np.length} have no picture`);
  const gap = G.filter(g => { const m = T.MDL[g[4] || "g-" + g[0]], run = new Set(T.modelItems(m, "one").map(it => it.spn)), all = T.modelItems(m, "all"); return !m || !m.cover || !V[m.cover] || g[5].some(r => r[1] >= 0 && (!run.has(r[1]) || !m.pins.includes(r[1]) || !T.PIN_NO[r[1]][m.id].includes(r[0]))) || new Set(all).size !== all.length; });
  ok(!gap.length, `a run through a lab model covers every number in its guide that has a pin${gap.length ? ": not " + gap.map(g => g[1]).join(", ") : ""}`);
  const mute = np.filter(r => !T.NO_PIC[r[2]]).map(r => r[2]); ok(mute.length <= 3, `and asks about the ones with no picture in words, but for ${mute.length}: ${mute.join(", ")}`);
  const dup = glab.filter(m => m.extra.some(n => m.own.includes(n)) || new Set(m.extra).size !== m.extra.length); ok(!dup.length && glab.filter(m => !m.views.length).length === 16 && glab.reduce((a, m) => a + m.extra.length, 0) > 400, `${glab.reduce((a, m) => a + m.extra.length, 0)} stand-ins, 16 models with no photos yet`);
  // What the real spotter can pin comes first.
  ok(lv.length === P.length && /^[012]+$/.test(lv) && nums.every(r => r[1] < 0 || lv[r[1]] === "2") && P.every((p, i) => !/^ph\d/.test(p[0]) || lv[i] > 0), "every pin says whether its structure is on a lab model");
  const onm = pool({ on: "lab", names: "on" }), offm = pool({ on: "all", names: "on" }).filter(it => !it.onm); ok(T.spcfg.on === "lab" && onm.length > 4800 && onm.every(it => it.onm > 0) && offm.length > 150 && onm.length + offm.length === sp.length && T.spPicked({ ...base, on: "lab", n: 40, how: "exam" }).every(it => it.onm), `a round keeps to the lab models unless you ask for everything (${offm.length} questions are on none)`);
  ok(["cord-section|Anterior (ventral) horn", "parathyroid|Superior parathyroid gland", "chest-front|Cephalic vein"].every(k => lv[P.findIndex(p => p[0] + "|" + p[1] === k)] === "0") && ["biliary|Bile duct", "knee-front|Tibial (medial) collateral ligament"].every(k => lv[P.findIndex(p => p[0] + "|" + p[1] === k)] === "2"), "such as the horns of the cord, but not the bile duct, which a guide has under another name");
  // Under a lab photo comes the number inked on that model, never another model's; the larynx photo is GS4 (ink 31 and 32 are only right there).
  const numAt = (v, s) => T.spNumber(P.findIndex(p => p[0] === v && p[1] === s)), own = P.map((p, n) => [n, lab.find(m => m.views.includes(p[0]))]).filter(x => x[1]), alien = own.filter(([n, m]) => { const s = T.spNumber(n), by = T.PIN_NO[n]; return s ? !s.endsWith(" on " + m.no) || s.split(" on ").length !== 2 : by && by[m.id]; });
  ok(!alien.length && own.filter(([n]) => T.spNumber(n)).length > 540, `${own.filter(([n]) => T.spNumber(n)).length} lab pins show their number on the model in the photo, never another's${alien.length ? ": not " + alien.slice(0, 5).map(([n, m]) => `${P[n][0]} ${P[n][1]} (${m.no}): ${T.spNumber(n)}`).join("; ") : ""}`);
  const GS4 = { "Thyroid cartilage": "2", "Superior cornu of thyroid cartilage": "2d", "Inferior cornu of thyroid cartilage": "2e", "Cricoid cartilage": "3", "Arytenoid cartilage": "4", "Corniculate cartilage": "5", "Cuneiform cartilage": "6", "Tracheal cartilage": "7", "Cricothyroid joint capsule": "10", "Cricotracheal ligament": "12", "Annular ligament of trachea": "13", "Trachealis muscle": "14", "Posterior cricoarytenoid muscle": "17", "Transverse arytenoid muscle": "18", "Oblique arytenoid muscle": "19", "Aryepiglottic fold": "31", "Piriform recess": "32", "Recurrent laryngeal nerve": "", "Laryngeal inlet": "" };
  const gs = P.filter(p => p[0] === "ph50").filter(p => { const want = GS4[p[1]]; return want == null || numAt("ph50", p[1]) !== (want && `Numbered Larynx ${want} on GS4`); }); ok(!gs.length && V.ph50[0].includes("GS4"), `the larynx photo has GS4's numbers${gs.length ? ": not " + gs.map(p => `${p[1]} ${numAt("ph50", p[1])}`).join("; ") : ""}`);
  // A pin on one part of the structure: naming that part isn't wrong, or the question says it wants the whole. [picture, pin, answers that are right, answers that aren't, words the question needs]
  const parts = [["ph62", "Larynx", "larynx", "trachea", /which organ .*pinned cartilage/i], ["ph45", "Renal medulla", "medulla|renal medulla", "cortex", /layer/], ["ph105", "Renal cortex", "cortex|renal cortex", "medulla", /layer/], ["ph42", "Coronary vessels", "coronary arteries|LAD|left anterior descending artery|anterior interventricular artery", "aorta", /./], ["ph93", "Annular pulley", "annular pulley|A3 pulley", "cruciform pulley", /./], ["ph93", "A3 annular pulley", "A3|A3 pulley|third annular", "A2 pulley", /which annular/i], ["ph73", "Medial thalamus", "thalamus|medial thalamus", "hypothalamus", /./], ["ph73", "Temporal lobe", "temporal|temporal lobe", "frontal lobe", /which lobe/i], ["ph43", "Semilunar valves", "semilunar|semilunar valve", "mitral valve", /type of valve/], ["ph20", "Sacral vertebrae", "sacrum|sacral vertebrae", "coccyx", /./], ["ph20", "Coccygeal vertebrae", "coccyx|coccygeal vertebrae", "sacrum", /./], ["ph92", "Large intestine", "colon|large bowel|transverse colon", "small intestine", /./], ["ph92", "Small intestine", "jejunum|ileum|small bowel", "large intestine", /./], ["ph72", "Auricle", "pinna|auricle", "cochlea", /whole flap/], ["hip-bone", "Hip bone", "hip bone|innominate bone|os coxae", "femur", /whole bone/], ["calf", "Triceps surae", "triceps surae", "soleus", /three-headed/], ["thigh-front", "Quadriceps femoris muscle", "quadriceps|quads quadriceps", "sartorius", /four-part/], ["orbit-side", "Ocular muscles", "extraocular muscles|ocular muscles", "ciliary muscle", /group/], ["stomach-bed", "Adrenal glands", "adrenals|suprarenal glands", "kidneys", /./]];
  const unfair = parts.filter(([v, s, yes, no, say]) => { const it = sp.find(x => x.nm && P[x.spn][0] === v && P[x.spn][1] === s); return !it || !say.test(it.q) || !yes.split("|").every(a => T.spGrade(it, a)) || no.split("|").some(a => T.spGrade(it, a)); }); ok(!unfair.length, `a pin on part of a structure is asked and marked fairly${unfair.length ? ": not " + unfair.map(x => x.slice(0, 2).join(" ")).join("; ") : ""}`);

  // Order questions: steps to tap into place.
  const ord = T.POOL.filter(it => it.sp && it.t === "order"), kinds = T.SP.okinds.map(k => k[0]), low = s => s.toLowerCase().replace(/\(.*?\)|[^a-z0-9 ]/g, " ").replace(/s\b/g, "").replace(/ +/g, " ").trim(), oq = x => T.spPool({ regs: [], yr: "all", ask: "order", status: [], ...x });
  ok(ord.length >= 165 && kinds.every(k => ord.filter(it => it.ok === k).length >= 10) && T.SP.regs.every(([r]) => ord.filter(it => it.reg === r).length >= 10), `${ord.length} order questions: ${T.SP.okinds.map(([k, n]) => `${n.toLowerCase()} ${ord.filter(it => it.ok === k).length}`).join(", ")}`);
  ok(ord.every(it => it.steps.length >= 3 && it.steps.length <= 9 && new Set(it.steps.map(low)).size === it.steps.length && it.whys.length === it.steps.length && it.why.length > 20 && T.loByKey[it.slo] && P[it.spn]), "each has 3 to 9 different steps, a note, a real LO and a pin");
  const odd = ord.filter(it => { const i = T.inst(it, {}), srt = i.perm.slice().sort((a, b) => a - b); return !(i.kind === "order" && i.fig === it.spn && srt.every((v, k) => v === k) && !i.perm.every((v, k) => v === k) && i.hint.first && i.hint.text.includes(it.what) && i.lo === it.slo && i.why); }); ok(!odd.length, `the steps always come mixed up, with a hint and the picture${odd.length ? ": " + odd[0].title : ""}`);
  const lost2 = ord.filter(it => { const nm = low(it.what).replace(/^(left|right) /, ""), said = /pinned/i.test(it.title); return said ? low(it.title).includes(nm) : !it.steps.some(s => low(s).includes(nm) || nm.startsWith(low(s))) || !T.inst(it, {}).prompt.includes("is one of the steps"); }); ok(!lost2.length, `the pin is always one of the steps, or what the question is about, and never named${lost2.length ? ": " + lost2.map(it => it.title + " / " + it.what).join("; ") : ""}`);
  const junk = ord.filter(it => /[{}@|>?]|undefined/.test([it.title, it.why, ...it.steps, ...it.whys].join(" "))); ok(!junk.length, `nothing from the source file's layout shows${junk.length ? ": " + junk[0].title : ""}`);
  ok(oq({}).length === ord.length && oq({ oks: ["vein"] }).every(it => it.ok === "vein") && oq({ oks: ["vein"] }).length > 20 && oq({ set: "rd", names: "only" }).length === ord.length && oq({ how: "exam" }).length === ord.length && oq({ regs: ["upper"] }).every(it => it.reg === "upper"), "you can practise only order questions, or only some kinds");
  const mix = x => T.spPicked({ regs: [], yr: "all", ask: "all", status: [], n: 20, ...x }), n0 = l => l.filter(it => it.t === "order").length;
  ok(n0(mix({})) === 4 && n0(mix({ n: 10 })) === 2 && mix({}).length === 20 && new Set(mix({ n: 40 })).size === 40 && n0(mix({ how: "exam" })) === 0 && n0(mix({ ask: "write" })) === 0 && n0(mix({ ask: "order" })) === 20 && mix({ n: "all" }).length === T.spPool({ regs: [], yr: "all", ask: "all", status: [] }).length, "a mixed round has one order question in five, and an exam has none unless you pick them");

  {
  // Year 1 against Year 2: the slider sets the share of each round.
  const ones = l => l.filter(it => it.lvl === 1).length, offMix = [];
  for (const how of ["practice", "exam"]) for (const n of [10, 20, 40]) for (const m of [0, 5, 25, 30, 50, 70, 95, 100]) { const l = mix({ mix: m, n, how }), want = m % 100 ? Math.max(1, Math.min(n - 1, Math.round(n * m / 100))) : n * m / 100; if (l.length !== n || new Set(l).size !== n || ones(l) !== want) offMix.push(`${m}% of ${n} (${how}): ${ones(l)} of ${l.length}`); }
  ok(!offMix.length && mix({ mix: 50 }).every(it => (it.lvl === 1) === !it.slo.startsWith("y2-")) && n0(mix({ mix: 50 })) === 4, `the year mix gives the share you set${offMix.length ? ": not " + offMix.slice(0, 3).join("; ") : ""}`);
  const fewQ = { mix: 70, n: "all", regs: ["neuro"], ask: "order" }, pf = T.spPool({ yr: "all", status: [], ...fewQ }), f1 = ones(pf), f2 = pf.length - f1, r1 = mix({ ...fewQ, mix: 95, n: f1 + 4 }), r2 = mix({ ...fewQ, mix: 5, n: f2 + 4 });
  ok(f1 > 5 && f2 > 5 && ones(r1) === f1 && r1.length === f1 + 4 && ones(r2) === 4 && r2.length === f2 + 4 && mix(fewQ).length === pf.length, `if one year runs short, the other fills the rest (${f1} and ${f2} order questions on the nervous system)`);
  const allMix = mix({ mix: 70, n: "all" }), blocks = Math.floor(Math.min(ones(allMix) / 14, (allMix.length - ones(allMix)) / 6)); ok(new Set(allMix).size === T.spPool({ regs: [], yr: "all", ask: "all", status: [] }).length && blocks > 50 && Array.from({ length: blocks }, (_, i) => ones(allMix.slice(i * 20, i * 20 + 20))).every(k => k === 14), `asking everything keeps to the mix for the first ${blocks * 20} stations, then finishes the other year`);
  ok(ones(mix({ yr: "1" })) === 20 && ones(mix({ yr: "2" })) === 0 && T.spcfg.mix === 50, "a round saved before there was a mix keeps its year, and a new one starts at half and half");

  // Labelled pictures: the label asked about is covered, and nothing gives it away first.
  { const dg = sp.filter(it => it.dg), pins = DG.pins, of = it => pins[it.spn - T.DG0], cov = it => of(it)[1].length, sayQ = it => T.inst(it, {}), list = (l, f) => l.length ? ": not " + l.length + ", such as " + l.slice(0, 4).map(f).join("; ") : "";
    ok(dg.length === DG.qs.length && dg.length > 5000 && pins.every((x, i) => DG.pics[x[0]] && T.SP.pins[T.DG0 + i] && x[2]), `${dg.length} questions on ${pins.length} labels of ${DG.pics.length} pictures`);
    const bare = dg.filter(it => /labelled \?/.test(it.q) && !cov(it)); ok(!bare.length, `a question about a “?” has one in its picture${list(bare, it => it.q)}`);
    const said = dg.filter(it => !it.nm && !/ or /.test(it.q) && !/^(vein|artery)$/i.test(it.what) && T.gradeSA(it.q, it.what.toLowerCase()) || it.nm && !/ or a /.test(it.q) && T.spGrade(it, it.q)); ok(!said.length, `no question says what its covered label is${list(said, it => it.what + " / " + it.q)}`);
    const early = dg.filter(it => { const svg = T.spSVG(it.spn, false), q = sayQ(it), n = (svg.match(/class="dgq"/g) || []).length; return n !== cov(it) || (it.nm && T.spGrade(it, q.src)) || (it.gives && svg.includes(T.SP.views[it.sp[0]][0] + ".")) || (it.nm && T.spGrade(it, q.hint.text)) || q.what && it.nm; }); ok(!early.length, `the title, the hint and the picture never say a name that is asked for${list(early, it => it.q + " " + it.model)}`);
    const twin = dg.filter(it => it.nm && !/ \+ |^\d of: /.test(it.acc)).filter(it => pins.some((x, i) => x[0] === of(it)[0] && x !== of(it) && !T.spForms(it).has(T.norm(x[2])) && T.spGrade(it, x[2]))); ok(!twin.length, `another label on the same picture is never right${list(twin, it => it.model)}`);
    const w = Object.entries(DG.with), ids = new Set(T.POOL.map(it => it.id)); ok(w.length > 1200 && w.every(([id, [q, a]]) => ids.has(id) && q.length + a.length && q.concat(a).every(i => DG.pics[i])) && data.quiz.need.every(id => DG.with[id][0].length), `${w.length} written questions have a picture, ${data.quiz.need.length} of them shown with the question`); }

  // Structures that no LO covers are left out, questions and all.
  const cutN = fs.readFileSync(path.join(__dirname, "../spotter/cut.txt"), "utf8").split("\n").filter(l => l && l[0] !== "#").map(l => l.split(" | ")[0]), stillIn = new Set([...P.map(p => p[1]), ...sp.map(it => it.what), ...G.flatMap(g => g[5].map(r => r[1] < 0 ? r[2] : ""))]);
  ok(cutN.length > 10 && !cutN.some(n => stillIn.has(n)) && !T.POOL.some(it => it.t === "order" && it.sp && it.steps.some(x => cutN.includes(x))) && T.POOL.filter(it => it.sp).every(it => T.loByKey[it.slo]), `the ${cutN.length} structures no LO covers are gone, and every station has a real LO`);
  }
}

/* ---------- Nerve quick-fire and clinical signs ---------- */
{
  const bad = [], qf = T.POOL.filter(it => it.qf), sg = T.POOL.filter(it => it.sg), S = { mcq: false };
  for (const it of qf) {
    const q = T.inst(it, S);
    if (!q.grade(it.model).ok) bad.push(`quick-fire: its own answer is marked wrong: ${it.q} → ${it.model}`);
    if (!q.why || !q.hint.text) bad.push(`quick-fire: no explanation or hint: ${it.q}`);
    if (q.grade("something else").ok || q.grade("").ok) bad.push(`quick-fire: marks nonsense right: ${it.q}`);
  }
  // Nerve roots: written any way, but exactly the right set.
  const R = (t, reg) => (T.rootSet(t, reg) || []).join();
  for (const [a, b] of [["C5-7", "c5, c6, c7"], ["C5 to T1", "c5 6 7 8 t1"], ["C5-1", "C5–T1"], ["L2 3 4", "l2-l4"], ["S1/2", "S1 and S2"], ["c567", "C5-C7"], ["T12", "thoracic 12"], ["L4-S3", "L4 L5 S1 S2 S3"], ["C8, T1", "c8 and t1"]]) if (R(a) !== R(b)) bad.push(`roots: ${a} (${R(a)}) should equal ${b} (${R(b)})`);
  if (R("5-7", "C") !== R("C5-7")) bad.push("roots: a bare number should use the expected region");
  for (const [a, b] of [["C5-6", "C5-7"], ["L2-4", "S2-4"], ["C8", "T1"]]) if (R(a) === R(b)) bad.push(`roots: ${a} shouldn't equal ${b}`);
  for (const t of ["C9", "dunno", "L7"]) if (T.rootSet(t, "C")) bad.push(`roots: ${t} isn't a root`);
  for (const it of qf.filter(x => x.roots)) { const one = it.roots[0].split(",").length === 1, extra = it.model + (one ? " and T4" : ""); if (one && !/T4/.test(it.model) && T.inst(it, S).grade(extra).ok) bad.push(`roots: an extra root is marked right: ${it.q}`); }
  for (const it of sg) {
    const s = it.sg, q = T.inst(it, S), what = `${s.id}: ${it.q}`;
    if (!q.hint.text || /undefined/.test(q.hint.text + q.prompt + q.answerHTML(0))) bad.push(`sign: broken text: ${what}`);
    if (q.grade("something else").ok) bad.push(`sign: marks nonsense right: ${what}`);
    if (it.sk === "c") { const inn = s.causes.map(([c]) => c); inn.forEach((c, i) => { const g = q.grade(c); if (!g.ok) bad.push(`sign: a listed cause is marked wrong: ${what} → ${c}`); else if (g.hit !== i) bad.push(`sign: ${c} is counted as ${inn[g.hit]} (${s.id})`); }); }
    else if (!q.grade(it.model).ok) bad.push(`sign: its own answer is marked wrong: ${what} → ${it.model}`);
    if (it.sk !== "c" && !q.why && it.sk === "n") bad.push(`sign: no explanation: ${what}`);
  }
  for (const s of Object.values(T.SGN)) {
    const m = s.pic.match(/href="@(\w+)"/); if (m && !T.SG.imgs[m[1]]) bad.push(`sign: ${s.id} has no picture ${m[1]}`);
    if (!s.its.some(it => it.sk === "n")) bad.push(`sign: ${s.id} is never asked by name`);
    if (/NaN|undefined/.test(s.pic)) bad.push(`sign: ${s.id} has a broken drawing`);
  }
  // Answers that must not pass.
  const ask = (id, k, a, ok) => { const it = T.SGN[id].its.find(x => k === "n" ? x.sk === "n" : x.q.includes(k)); if (!it) return bad.push(`sign: no question "${k}" on ${id}`); if (T.inst(it, S).grade(a).ok !== ok) bad.push(`sign: ${id} "${a}" should be ${ok ? "right" : "wrong"}`); };
  for (const [id, k, a, ok] of [["jvp-gianta", "n", "v wave", false], ["jvp-giantv", "n", "a wave", false], ["s3", "n", "s4", false], ["s4", "n", "third", false], ["s3", "n", "S3", true], ["f-lhh", "n", "right homonymous hemianopia", false], ["f-rhh", "n", "left homonymous hemianopia", false], ["f-lhh", "n", "homonymous hemianopia", false],
    ["f-sup", "n", "inferior quadrantanopia", false], ["f-sup", "n", "left superior quadrantanopia", true], ["osler", "n", "janeway lesions", false], ["heberden", "n", "bouchards nodes", false], ["bouchard", "n", "heberdens", false], ["central-cyanosis", "n", "peripheral cyanosis", false], ["valgus", "n", "varus", false], ["varus", "n", "valgus", false],
    ["umn-face", "n", "lower motor neurone", false], ["lmn-face", "n", "umn", false], ["third", "n", "4th", false], ["third", "n", "3rd nerve palsy", true], ["fourth", "n", "CN IV", true], ["sixth", "n", "third", false], ["as", "n", "aortic regurgitation", false], ["ar", "n", "aortic stenosis", false], ["ms", "n", "mitral regurgitation", false],
    ["crao", "n", "central retinal vein occlusion", false], ["crvo", "n", "retinal artery occlusion", false], ["tongue-dev", "n", "glossopharyngeal", false], ["uvula-dev", "n", "glossopharyngeal", false], ["film-sbo", "n", "large bowel obstruction", false], ["osler", "painful", "painless", false], ["janeway", "painful", "painful", false], ["horner-d", "side", "right", false],
    ["d-consolidation", "up or down", "down", false], ["d-effusion", "up or down", "up", false], ["d-tension", "towards or away", "towards", false], ["koilonychia", "n", "leukonychia", false], ["leukonychia", "n", "koilonychia", false], ["macule", "n", "papule", false], ["papule", "n", "macule", false], ["anterior-drawer", "n", "posterior drawer", false]]) ask(id, k, a, ok);
  // Every question in the app says which year it belongs to, and the year agrees with its LO.
  for (const it of T.POOL) {
    if (!/^Year [12]( · Stretch)?$/.test(T.yearTag(it))) bad.push(`no year on ${it.id}`);
    if (it.slo && T.yearTag(it) !== `Year ${T.loYr(it.slo)}`) bad.push(`wrong year on ${it.id}`);
  }
  for (const b of bad.slice(0, 80)) console.log("     ✗", b);
  ok(!bad.length, `quick-fire (${qf.length}) and clinical signs (${sg.length} questions on ${Object.keys(T.SGN).length} signs) mark themselves properly, and all ${T.POOL.length} questions in the app show a year${bad.length ? `: ${bad.length} problems` : ""}`);
}

// The home page countdown (calendar.md), on many days.
{
  const at = (y, m, d, h = 12, min = 0) => T.calAt(new Date(y, m - 1, d, h, min)), names = c => c.group.map(e => e.name).join(" | ");
  const html = (y, m, d, h = 12, min = 0) => T.calHTML(new Date(y, m - 1, d, h, min)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const c = at(2026, 12, 26);
  ok(c && c.days === 38 && c.next.name === "OSCE, part 1" && c.next.a === "2027-02-02", "on 26 December: 38 days to OSCE part 1 on 2 February");
  ok(names(c) === "OSCE, part 1 | CASE 2 Data, part 1 | CASE 2 Anatomy, part 1", "the three exams on consecutive days are listed together");
  ok(c.on.join() === "Winter break, until Sun 3 January" && c.restart.a === "2027-01-04" && c.after.map(x => x.e.name + " " + x.days).join("; ") === "Clinical Apprenticeship 3 100; SSCP case study due 129", "with what's on now, when teaching restarts and the two big things after");
  ok(/38 days OSCE, part 1 Tue 2 February CASE 2 Data, part 1 · Wed 3 February/.test(html(2026, 12, 26)) && /Teaching restarts Mon 4 January/.test(html(2026, 12, 26)), "and the card says so");
  ok(at(2027, 2, 1).days === 1 && /Tomorrow/.test(html(2027, 2, 1)) && at(2027, 2, 2).days === 0 && /Today OSCE, part 1 /.test(html(2027, 2, 2)), "Tomorrow and Today, and an exam still shows on its own day");
  ok(at(2027, 2, 3).days === 0 && names(at(2027, 2, 3)) === "CASE 2 Data, part 1 | CASE 2 Anatomy, part 1" && names(at(2027, 2, 4)) === "CASE 2 Anatomy, part 1" && at(2027, 2, 5).next.name === "Clinical Apprenticeship 3", "each exam day counts to the first one still to come");
  const pl = at(2027, 4, 14);
  ok(pl.on.join() === "Clinical Apprenticeship 3, week 2 of 5" && pl.next.name === "SSCP case study due" && pl.days === 20 && !pl.restart, "inside a placement: its week, and the next deadline");
  ok(at(2027, 4, 5).days === 0 && at(2027, 4, 5).next.k === "placement" && at(2027, 4, 4).days === 1 && at(2027, 4, 6).next.k === "deadline", "a placement is counted to until its first day, then is what's on");
  ok(at(2027, 5, 4, 13, 59).next.name === "SSCP case study due" && at(2027, 5, 4, 14, 0).days === 0 && /Today SSCP case study due Tue 4 May, 14:00/.test(html(2027, 5, 4, 9)) && at(2027, 5, 4, 14, 1).next.name === "Progress Test 2, part 1", "a 14:00 deadline counts on the day until 14:00 has passed");
  ok([0, 1, 23].every(h => at(2027, 3, 28, h, 30).days === 8) && at(2027, 3, 27, 23, 59).days === 9 && at(2027, 3, 29, 0, 0).days === 7, "the clocks going forward on 28 March don't shift the count");
  let slips = 0, seen = 0;
  for (let i = 0; i < 366; i++) for (const h of [0, 23]) {
    const d = new Date(2026, 7, 31 + i, h, 30), x = T.calAt(d);
    if (!x || !x.next) continue; seen++;
    const to = new Date(2026, 7, 31 + i + x.days), iso = `${to.getFullYear()}-${String(to.getMonth() + 1).padStart(2, "0")}-${String(to.getDate()).padStart(2, "0")}`;
    if (iso !== x.next.a) slips++;
  }
  ok(seen > 600 && !slips, `every day of the year at both ends of the day counts to the right date (${seen} moments, ${slips} wrong)`);
  ok(at(2026, 10, 31).days === 9 && at(2027, 10, 31) === null, "31 October: counts straight in 2026, nothing left in 2027");
  const late = at(2027, 7, 20);
  ok(late && !late.next && late.resits.length === 6 && late.months.flatMap(m => m[1]).every(e => e.k !== "resit" && e.b >= "2027-07-20"), "after the last big thing only the list is left, with resits kept apart and nothing past");
  ok(at(2027, 8, 2, 13).resits.length === 6 && at(2027, 8, 2, 15).resits.length === 5, "a resit due at 14:00 leaves the list after 14:00");
  ok(at(2027, 8, 29) && at(2027, 8, 30) === null && T.calHTML(new Date(2027, 7, 30)) === "" && T.calHTML(new Date(2030, 0, 1)) === "", "after the last date the card is empty");
  const all = T.CAL.splice(0); ok(T.calAt(new Date()) === null && T.calHTML(new Date()) === "", "with no dates there is no card and nothing breaks"); T.CAL.push(...all);
  ok(/<details class="calfold fold"><summary>Whole year/.test(T.calHTML(new Date(2026, 11, 26))) && /<h4>Resits<\/h4>/.test(T.calHTML(new Date(2026, 11, 26))) && /class="quiet"/.test(T.calHTML(new Date(2026, 11, 26))), "the whole year is in a closed fold, results quiet, resits under their own heading");
}

// "2 of:" marking, every LO with notes has questions, and drug prompts read properly.
{
  const m = "2 of: heat + flood / drown + malaria / dengue";
  ok(T.gradeSA("floods and heat", m) && T.gradeSA("heat, dengue", m) && !T.gradeSA("heat", m) && !T.gradeSA("flood, drowning", m), "\"2 of:\" needs two different items, in any order");
  const los = ["y1", "y2", "anat", "icm"].flatMap(k => T.DATA[k] || []).flatMap(w => w.los), review = ["i-139-3", "i-140-1", "y2-230-8"],  // revision sessions: a list of topics to revisit, with no facts of their own
    bare = los.filter(l => l.html && !review.includes(l.key) && !(T.BY_LO[l.key] || []).length);
  ok(los.length > 1000 && !bare.length, `every LO that has notes has a question, except three revision sessions${bare.length ? ": not " + bare.slice(0, 8).map(l => l.key).join(", ") : ""}`);
  const why = T.POOL.filter(it => it.t === "dwhy").flatMap(it => it.drug.ci.map(ci => T.whyNot(it.drug, ci).replace(/<[^>]+>/g, ""))), odd = why.filter(w => /\bin (with|stopping|starting|taking|only|give|not|driving|combined|can't|under|elderly|eGFR|warfarin|live vaccines|alcohol during|smoking)\b/i.test(w));
  ok(why.length > 200 && !odd.length, `drug caution prompts read properly (${why.length})${odd.length ? ": " + odd[0] : ""}`);
}

// Yield tags, and the filter in each quiz builder.
{
  const pageTags = Object.values(data.yield || {}).join(" ").split(" ").filter(Boolean), gone = pageTags.filter(id => !T.ITEM[id]);
  ok(!gone.length, `every id tagged in quiz/yield.txt is a question in the app (${pageTags.length} high or low)${gone.length ? ": not " + gone.slice(0, 5).join(", ") : ""}`);
  const hi = new Set(((data.yield || {}).h || "").split(" ")), lo = new Set(((data.yield || {}).l || "").split(" "));
  ok(T.POOL.every(it => it.dg ? [1, 2, 3].includes(it.yld) : it.yld === (hi.has(it.id) ? 3 : lo.has(it.id) ? 1 : 2)), "every question is high, mid or low, mid if untagged");
  const was = T.POOL.map(it => it.yld), srs = T.getSrs(), Q = T.qcfg;
  T.POOL.forEach((it, i) => { it.yld = 1 + i % 3; }); T.setSrs({});
  const L = [1, 2, 3], fams = ["sa", "num", "list", "lad"], sorted = a => a.map(it => it.id).sort().join();
  const pools = {
    "Build a quiz": y => T.poolFor({ scope: "all", fams: fams.concat("drug"), levels: L, yld: y }),
    Medicine: y => T.poolForG("med", { scope: "all", fams, levels: L, yld: y }),
    ICM: y => T.poolForG("icm", { scope: "all", fams, levels: L, yld: y }),
    Anatomy: y => T.poolForG("anat", { scope: "all", fams, levels: L, yld: y }),
    Drugs: y => T.poolForG("drugs", { scope: "all", fams: ["drug"], levels: L, yld: y }),
    "ICM examinations": y => T.examPool({ exams: ["knee", "cn", "cvs"], fams, levels: L, yld: y }),
    "Anatomy spotter": y => T.spPool({ regs: [], yr: "all", ask: "all", status: [], yld: y })
  };
  for (const [name, pool] of Object.entries(pools)) {
    const all = pool(undefined), parts = [3, 2, 1].map(v => pool([v]));
    ok(all.length > 20 && parts.every((p, i) => p.length && p.every(it => it.yld === 3 - i)) && parts.reduce((n, p) => n + p.length, 0) === all.length && sorted(pool([3, 2, 1])) === sorted(all) && sorted(pool([3, 1])) === sorted(all.filter(it => it.yld !== 2)),
      `${name}: each yield gives only its own questions, together they give all ${all.length}`);
  }
  // Each builder starts a quiz with the shared setting, and a repeat keeps it.
  T.GCFG.anat.cats = []; T.xcfg.exams = ["knee", "cn", "cvs"];
  const run = (start, y) => { T.clearQS(); Q.yld = y; start(); return T.getQS(); };
  const query = document.querySelector; document.querySelector = q => q.startsWith(".spfig") ? null : el;  // the stub page has no spotter picture to draw
  const starts = { "Build a quiz": () => T.startCustom(), Medicine: () => T.startGCustom("med"), ICM: () => T.startGCustom("icm"), Anatomy: () => T.startGCustom("anat"), Drugs: () => T.startGCustom("drugs"), "ICM examinations": () => T.startExamQuiz(), "Anatomy spotter": () => T.startSpot() };
  for (const [name, start] of Object.entries(starts)) {
    const s = run(start, [3]), only = q => q && q.items.length > 0 && q.items.every(it => it.yld === 3);
    const first = only(s), spec = JSON.parse(JSON.stringify(s.spec));
    Q.yld = [1]; s.more(); const again = only(T.getQS()); T.clearQS(); T.sessionHooks(spec).more(); const reopened = only(T.getQS());
    delete spec.cfg.yld; T.clearQS(); T.sessionHooks(spec).more(); const old = new Set(T.getQS().items.map(it => it.yld)).size > 1;
    ok(first && again && reopened && old, `${name}: a High quiz repeats as High; settings saved without a yield take every question`);
  }
  // Everything outside the builders ignores it.
  const mixed = q => new Set(q.items.map(it => it.yld)).size > 1;
  ok(mixed(run(() => T.startDaily(), [3])) && mixed(run(() => T.startSprint(), [3])) && T.contPlan(20).items.some(it => it.yld !== 3), "Daily 10, the sprint and Continue learning ignore the yield setting");
  T.setSrs(Object.fromEntries(T.POOL.slice(0, 30).map(it => [it.id, [1, T.dayNum() - 1, 1, 1, 0, 0]])));
  Q.yld = [3]; ok(new Set(T.dueItems(null).map(it => it.yld)).size === 3, "and so do reviews");
  T.setSrs({});
  // Wording, the row on each screen, Reset, and the tag on a question.
  const ft = y => T.filterText({ status: [], fams: [], yld: y }, L, []);
  ok(ft([3]) === "High yield" && ft([2, 3]) === "High and mid yield" && ft([1]) === "Low yield" && ft([3, 2, 1]) === "" && T.filterText({ status: [], fams: [], yld: [3] }, [2], []) === "Year 2, high yield", "the filters line says which yields are on");
  Q.yld = [3];
  const screens = [T.customHTML(), ...["med", "icm", "anat", "drugs"].map(g => T.gCustomHTML(g)), T.examHTML(), T.spotHTML()];
  ok(screens.every(h => /data-qyld="3" aria-pressed="true"/.test(h) && /data-qyld="2" aria-pressed="false"/.test(h) && /data-qyld="1" aria-pressed="false"/.test(h) && h.indexOf("data-qyld") < (h.indexOf('class="bfil"') < 0 ? Infinity : h.indexOf('class="bfil"'))), "all seven builders have the Yield row, above Filters");
  T.resetFilters("custom"); ok(Q.yld.join() === "3,2,1", "Reset filters puts every yield back");
  const it = T.POOL.find(x => x.t === "sa" && x.lvl === 2 && !x.sep); it.yld = 3;
  ok(T.cardInner({ it, q: T.inst(it, {}), placed: [], log: [] }, T.inst(it, {})).includes(">Year 2</b> · High yield<"), "a question shows its year and yield");
  T.POOL.forEach((x, i) => { x.yld = was[i]; }); T.setSrs(srs); T.clearQS();
  document.querySelector = query;
}

// How far each quiz goes: later weeks stay out, and every quiz type has its own limit.
{
  const wks = it => it.weeks.length ? it.weeks : it.slo ? [T.itWeeks(it)[0]] : [], num = id => parseInt(T.weeksById[id].num, 10), L = [1, 2, 3], fams = ["sa", "num", "list", "lad"], same = (a, b) => a.length === b.length && new Set(a.concat(b)).size === a.length;
  const srs = T.getSrs(), odd = T.POOL.filter(it => (it.sp || it.qf || it.sg) && !(T.itWeeks(it).length === 1 && T.weeksById[T.itWeeks(it)[0]] && T.weeksById[T.itWeeks(it)[0]].num));
  ok(!odd.length, `every spotter, quick-fire and sign question has a teaching week${odd.length ? ": not " + odd.length + ", such as " + odd[0].id : ""}`);
  T.setSrs(Object.fromEntries(T.POOL.map(it => [it.id, [1, T.dayNum() - 1, 1, 1, 0, 0]])));  // everything is due
  T.qcfg.levels = L; T.qcfg.yld = [3, 2, 1];
  const sp = { regs: [], yr: "all", ask: "all", on: "all", status: [], mix: 50 }, G = { scope: "all", fams, levels: L };
  const P = {
    main: () => T.sprintPool(), custom: () => T.poolFor({ scope: "all", fams: fams.concat("drug"), levels: L }), due: () => T.dueItems(null), med: () => T.poolForG("med", G), icm: () => T.poolForG("icm", G), iexam: () => T.examPool({ exams: T.EXAMS.map(e => e.id), fams, levels: L }),
    signs: () => T.sgPool({ secs: [], ask: "all", yr: "all", status: [] }), anat: () => T.poolForG("anat", G), spot: () => T.spPool(sp), quick: () => T.qkPool({ tops: [], yr: "all", status: [] }), drugs: () => T.poolForG("drugs", { ...G, fams: ["drug"] })
  };
  ok(T.UPTO.map(x => x[0]).sort().join() === Object.keys(P).sort().join(), "there is a limit for each of the 11 quiz types");
  const whole = {}, left = {}, bad = []; T.setUp({ every: "all" }); for (const k in P) whole[k] = P[k]();
  const byDate = id => { const w = T.weeksById[id]; return (w.year !== "y2" && !w.link) || !w.date || new Date(w.date + "T00:00:00") <= new Date(); };
  const rules = { auto: byDate, y1: id => num(id) < 200, "y2-205": id => num(id) <= 205, "y2-230": id => num(id) <= 230, "y1-114": id => num(id) <= 114 };
  for (const [v, rule] of Object.entries(rules)) {
    T.setUp({ every: v }); const all = Object.fromEntries(Object.keys(P).map(k => [k, P[k]()]));
    for (const k in P) { const want = whole[k].filter(it => !wks(it).length || wks(it).some(rule)); if (!same(all[k], want)) bad.push(`${k} up to ${v}: ${all[k].length}, not ${want.length}`); if (v === "auto") left[k] = whole[k].length - want.length; if (v !== "y2-230" && v !== "auto" && !all[k].length) bad.push(`${k} up to ${v} is empty`); }
    T.setUp(Object.fromEntries([["every", "all"]])); for (const k in P) { T.setUp({ every: "all", [k]: v }); if (!same(P[k](), all[k])) bad.push(`${k} set on its own to ${v}`); const o = Object.keys(P).find(x => x !== k && x !== "main"); if (P[o]().length !== whole[o].length) bad.push(`${k}'s limit changes ${o}`); }
  }
  ok(!bad.length, `each quiz type keeps to its own limit, on the calendar, at Year 1 and at weeks 114, 205 and 230${bad.length ? ": " + bad.slice(0, 4).join("; ") : ""}`);
  console.log("     left out on the calendar today: " + Object.entries(left).map(([k, n]) => `${k} ${n}`).join(", "));
  // A type with no limit of its own follows "every"; a week that no longer exists is ignored.
  T.setUp({ every: "y2-205", spot: "y2-999" }); ok(T.upOf("spot") === "y2-205" && T.upOf("drugs") === "y2-205", "a type without its own limit follows the one for every quiz"); T.setUp({}); ok(T.upOf("spot") === "auto" && T.upOf("every") === "auto", "to begin with, everything follows the calendar");
  // Rounds that start keep to it, whatever is started.
  const query = document.querySelector; document.querySelector = q => q.startsWith(".spfig") ? null : el; T.setUp({ every: "y2-205" });
  const early = it => !wks(it).length || wks(it).some(rules["y2-205"]), go = f => { T.clearQS(); f(); return T.getQS(); }, all = q => [q.cur && q.cur.it, ...q.items, ...q.queue].filter(Boolean);
  T.xcfg.exams = ["knee", "cn", "cvs"];
  const runs = { "Daily 10": () => T.startDaily(), sprint: () => T.startSprint(), "Build a quiz": () => T.startCustom(), Review: () => T.startDue("all"), Shaky: () => T.startShaky(), Spotter: () => T.startSpot({ ...sp, n: "all", how: "practice" }), "Quick-fire": () => T.startQuick({ tops: [], yr: "all", status: [], n: "all" }), Signs: () => T.startSigns({ secs: [], ask: "all", yr: "all", status: [], n: "all" }), Examinations: () => T.startExamQuiz() };
  for (const g of ["med", "icm", "anat", "drugs"]) { runs[g + " Daily 10"] = () => T.startGDaily(g); runs[g + " builder"] = () => T.startGCustom(g); runs[g + " review"] = () => T.startGDue(g, "all"); }
  T.setSrs(Object.fromEntries(T.POOL.map(it => [it.id, [0, T.dayNum() - 1, 3, 0, 0, 0]])));
  const late = Object.entries(runs).filter(([, f]) => { const q = go(f); return !q || !all(q).length || !all(q).every(early); }).map(x => x[0]);
  ok(!late.length, `no round has a question from a later week (${Object.keys(runs).length} ways to start one)${late.length ? ": " + late.join(", ") : ""}`);
  const mdl = Object.keys(T.MDL).flatMap(id => T.modelItems(T.MDL[id], "all")); ok(mdl.length > 100 && mdl.every(early), "nor does going through one model");
  T.setSrs({}); ok(T.contPlan(20).items.length && T.contPlan(20).items.every(early), "nor does Continue learning"); ok(T.recentWeeks().join() === "y2-203,y2-204,y2-205" && T.quizWeek().id === "y2-205", "the recent weeks stop at the limit"); T.setUp({ main: "y1" }); ok(T.quizWeek().id === "y1-147", "with Year 1 only, that's the end of Year 1"); T.setUp({ every: "y2-205" });
  ok(all(go(() => T.startWeekQuiz("y2-230"))).some(it => !early(it)) && all(go(() => T.startSigns({ id: Object.values(T.SGN).find(s => num(T.itWeeks(s.its[0])[0]) > 205).id }))).length > 0, "a later week or sign you pick yourself is still asked");
  // The pages: each has its own setting, says how much is left out, and doesn't offer later weeks.
  const pages = { custom: T.customHTML, med: () => T.gCustomHTML("med"), icm: () => T.gCustomHTML("icm"), anat: () => T.gCustomHTML("anat"), drugs: () => T.gCustomHTML("drugs"), iexam: T.examHTML, spot: T.spotHTML, quick: T.quickHTML, signs: T.signsHub, main: T.sprintHTML, due: () => T.dueHTML(null) };
  const hubs = { med: () => T.gHTML("med"), icm: () => T.gHTML("icm"), anat: () => T.gHTML("anat"), drugs: () => T.gHTML("drugs"), spot: T.modelsHTML };
  const one = (k, h) => (h.match(/data-upto="/g) || []).length === 1 && h.includes(`data-upto="${k}"`) && /<option value="" selected>Same as every quiz \(week 205\)/.test(h) && (k === "due" || /Leaves out [\d,]+ questions? from later weeks\./.test(h));
  const off = [...Object.entries(pages), ...Object.entries(hubs)].filter(([k, f]) => !one(k, f())).map(x => x[0]); ok(!off.length, `every quiz page has its own “Up to” (${Object.keys(pages).length + Object.keys(hubs).length} pages)${off.length ? ": not " + off.join(", ") : ""}`);
  const keep = JSON.stringify([T.qcfg, T.GCFG]); T.qcfg.scope = T.GCFG.anat.scope = T.GCFG.med.scope = T.GCFG.icm.scope = "weeks"; T.qcfg.weeks = ["y2-204", "y2-230"]; T.GCFG.med.weeks = ["y2-204", "y2-230"]; T.state.year = "quiz";
  const picks = h => [...h.matchAll(/(?:data-qweek|data-gk="week" data-gv)="([^"]+)"/g)].map(m => m[1]), seen = [T.customHTML(), ...["med", "anat", "icm"].map(g => T.gCustomHTML(g))].flatMap(picks);
  ok(seen.length > 10 && seen.every(id => T.weekReached(T.weeksById[id])) && /in 1 week</.test(T.customHTML()) && /in 1 week</.test(T.gCustomHTML("med")), "later weeks aren't offered, and one picked before doesn't count");
  { const [q, g] = JSON.parse(keep); Object.assign(T.qcfg, q); for (const k in g) Object.assign(T.GCFG[k], g[k]); }
  T.setUp({ every: "y2-205", spot: "all", drugs: "y2-205", quick: "y1" }); const f = T.upFold();
  ok((f.match(/data-upto=/g) || []).length === 12 && /Up to week 205, 2 differ</.test(f) && /id="up-same"/.test(f), "Quiz home lists every limit and says how many differ"); T.setUp({}); ok(!/differs?<|up-same/.test(T.upFold()) && T.homeHTML().includes('id="upfold"'), "and nothing extra when they're all the same");
  T.setSrs(srs); T.clearQS(); document.querySelector = query;
}

// Search on every quiz: each page has one, it narrows that quiz and nothing else, and the round keeps to it.
{
  const L = [1, 2, 3], fams = ["sa", "num", "list", "lad"], srs = T.getSrs(), F = T.qfind, wipe = () => { for (const k in F) delete F[k]; }, same = (a, b) => a.length === b.length && new Set(a.concat(b)).size === a.length;
  const query = document.querySelector; document.querySelector = q => q.startsWith(".spfig") ? null : el;
  T.setUp({ every: "all" }); T.qcfg.levels = L; T.qcfg.yld = [3, 2, 1]; const was = JSON.stringify([T.qcfg, T.GCFG, T.xcfg, T.spcfg, T.arcfg]);
  T.setMyQ({}); T.setMy({ s1: ["asthma", "Asthma is treated with salbutamol", 1, 1], s2: ["gout", "Gout is treated with colchicine", 1, 1] }); T.ensureQs(); T.buildMyPool(true);
  T.setSrs(Object.fromEntries(T.POOL.map(it => [it.id, [0, T.dayNum() - 1, 3, 0, 0, 0]])));
  Object.assign(T.spcfg, { view: "mix", ask: "all", on: "all", regs: [], n: "all", how: "practice", status: [] }); for (const g in T.GCFG) Object.assign(T.GCFG[g], { scope: "all", status: [], n: "all" }); T.xcfg.exams = []; T.xcfg.n = "all"; Object.assign(T.arcfg, { k: "n", secs: [], qs: [], n: "all" });
  const go = f => { T.clearQS(); f(); return T.getQS(); }, all = q => q ? [...new Set([q.cur && q.cur.it, ...q.items, ...q.queue].filter(Boolean))] : [];
  // page: [what's typed under, a word it has, its page, the way to start it, everything it could ask]
  const pages = {
    medicine: ["med", "asthma", () => T.gCustomHTML("med"), () => T.startGCustom("med"), () => T.poolForG("med", { ...T.GCFG.med, levels: L })],
    ICM: ["icm", "murmur", () => T.gCustomHTML("icm"), () => T.startGCustom("icm"), () => T.poolForG("icm", { ...T.GCFG.icm, levels: L })],
    anatomy: ["anat", "brachial plexus", () => T.gCustomHTML("anat"), () => T.startGCustom("anat"), () => T.poolForG("anat", { ...T.GCFG.anat, levels: L })],
    drugs: ["drugs", "heparin", () => T.gCustomHTML("drugs"), () => T.startGCustom("drugs"), () => T.poolForG("drugs", { ...T.GCFG.drugs, levels: L })],
    examinations: ["iexam", "tremor", T.examHTML, () => T.startExamQuiz(), () => T.examPool({ ...T.xcfg, exams: T.EXAMS.map(e => e.id), levels: L })],
    signs: ["signs", "clubbing", T.signsHub, () => T.startSigns({ secs: [], ask: "all", yr: "all", status: [], n: "all", term: F.signs }), () => T.sgPool({ secs: [], ask: "all", yr: "all", status: [] })],
    spotter: ["spot", "radial nerve", T.spotHTML, () => T.startSpot(), () => T.spPool(T.spcfg)],
    "quick-fire": ["quick", "facial nerve", T.quickHTML, () => T.startQuick({ tops: [], yr: "all", status: [], n: "all", how: "fire", term: F.quick }), () => T.qkPool({ tops: [], yr: "all", status: [] })],
    "muscle, nerve and artery drills": ["aref", "median nerve", T.refHubHTML, () => T.startArQuiz({ ...T.arcfg, term: F.aref }), () => T.arDrillPool(T.arcfg)],
    sprint: ["main", "diabetes", T.sprintHTML, () => T.startSprint(), () => T.sprintPool()],
    review: ["due", "kidney", () => T.dueHTML(null), () => T.startDue("all"), () => T.dueItems(null)],
    "medicine review": ["mdue", "asthma", () => T.dueHTML("med"), () => T.startGDue("med", "all"), () => T.dueItems("med")],
    "ICM review": ["idue", "murmur", () => T.dueHTML("icm"), () => T.startGDue("icm", "all"), () => T.dueItems("icm")],
    "anatomy review": ["adue", "kidney", () => T.dueHTML("anat"), () => T.startGDue("anat", "all"), () => T.dueItems("anat")],
    "drugs review": ["ddue", "heparin", () => T.dueHTML("drugs"), () => T.startGDue("drugs", "all"), () => T.dueItems("drugs")],
    "my questions": ["myq", "asthma", T.myqHTML, () => T.startMyqQuiz(null), () => T.POOL.filter(it => it.my)]
  };
  const bad = [], sizes = [];
  for (const [name, [k, word, page, start, pool]] of Object.entries(pages)) {
    wipe(); const box = page(); if ((box.match(/data-qfind="/g) || []).length !== 1 || !box.includes(`data-qfind="${k}"`)) bad.push(`${name} has no search`);
    const every = pool(); F[k] = word; const t = T.termTest(word), want = every.filter(t), q = go(start), got = all(q);
    if (!want.length || want.length >= every.length) bad.push(`${name}: “${word}” finds ${want.length} of ${every.length}`);
    if (!got.length || !got.every(t)) bad.push(`${name}: the round has ${got.filter(it => !t(it)).length} of ${got.length} not on “${word}”`);
    if (!["sprint", "my questions"].includes(name) && !same(got, want)) bad.push(`${name}: the round has ${got.length}, not ${want.length}`);
    if (!q || !q.title.includes(`: “${word}”`)) bad.push(`${name}: the round isn't named after the search (${q && q.title})`);
    if (!page().includes(`value="${word}"`)) bad.push(`${name}: the word isn't kept in the box`);
    // the same again, after the box has been cleared: the round keeps its own copy
    const spec = q && JSON.parse(JSON.stringify(q.spec)); wipe(); if (spec) { const again = all(go(T.sessionHooks(spec).more)); if (!again.length || !again.every(t)) bad.push(`${name}: another round forgets the search`); }
    F[k] = "zzqxv"; const none = page(); if (!/Search every quiz<\/button>/.test(none) || !/<button class="btn pri"[^>]* disabled/.test(none)) bad.push(`${name}: a word it doesn't have should say so and turn Start off`);
    F[k] = " , "; if (name === "examinations" ? all(go(start)).length : all(go(start)).length < got.length) bad.push(`${name}: a blank search should change nothing`);
    for (const o of Object.keys(pages)) if (o !== name) { F[k] = word; delete F[pages[o][0]]; if (pages[o][2]().includes(`value="${word}"`)) bad.push(`${name}'s search shows on ${o}`); }
    sizes.push(`${name} ${want.length}/${every.length}`);
  }
  wipe(); ok(!bad.length, `every quiz page has a search that narrows that quiz only (${Object.keys(pages).length} pages)${bad.length ? ": " + bad.slice(0, 6).join("; ") : ""}`); console.log("     " + sizes.join(", "));
  // What the search finds, and what it leaves for the settings to say.
  F.spot = "radial nerve"; const st = all(go(() => T.startSpot())); ok(st.some(it => it.t === "order") && st.some(it => it.t === "sa") && st.every(T.termTest("radial nerve")), "a spotter search covers order questions too");
  const med = T.GCFG.med; F.med = "asthma"; med.scope = "weeks"; med.weeks = []; const wide = T.poolForG("med", { ...med, levels: L, term: "asthma" }).length; med.weeks = ["y2-204"]; const nar = T.poolForG("med", { ...med, levels: L, term: "asthma" }).length; ok(wide > nar && !/Pick at least one/.test((med.weeks = [], T.gCustomHTML("med"))), `with no week picked a search covers them all (${wide}), and picking one narrows it (${nar})`); delete F.med;
  ok(/Pick at least one/.test(T.gCustomHTML("med")), "without a search you still pick a week"); med.scope = "all";
  T.setUp({ every: "y1" }); const here = T.poolForG("med", { ...med, levels: L }), seen = new Set(here), w2 = [...new Set(T.POOL.filter(it => it.gw.med.length && !seen.has(it) && it.t === "sa").slice(0, 400).flatMap(it => it.model.match(/[a-z]{9,}/g) || []))].find(w => !here.some(T.termTest(w))); F.med = w2; ok(/only comes up here in weeks you haven’t reached/.test(T.gCustomHTML("med")) && T.poolForG("med", { ...med, levels: L, term: w2 }).length === 0, "and none of its questions are asked"); ok(!!w2, `a word that's only in later weeks says so (${w2})`); T.setUp({ every: "all" }); wipe();
  F.spot = "radial nerve"; T.spcfg.view = "one"; T.spcfg.mreg = "head"; const m1 = T.modelsHTML(), names = [...m1.matchAll(/data-spmdl="([^"]+)"/g)].map(m => m[1]); ok(names.length && names.every(id => T.MDL[id].pins.some(n => /radial nerve/i.test(T.SP.pins[n][1])) || /radial nerve/i.test(T.MDL[id].name)) && !m1.includes("data-spmreg"), `one model at a time finds the models with it, in any region (${names.length})`); T.spcfg.view = "mix"; wipe();
  // Build a quiz: its search covers every quiz.
  const own = it => !it.sp && !it.sg && !it.qf && !it.ar;
  const S = (term, sf = T.famsOf({ scope: "search", sf: T.qcfg.sf })) => T.poolFor({ scope: "search", term, fams, sf, levels: L }), rn = S("radial nerve"), kinds = [["spotter", it => it.sp], ["drills", it => it.ar], ["quick-fire", it => it.qf], ["anatomy", it => !it.sep && it.gw.anat.length]];
  ok(kinds.every(([, f]) => rn.some(f)) && S("clubbing").some(it => it.sg) && S("asthma").some(it => it.my) && S("heparin").some(it => it.drug), `“Search every quiz” does: “radial nerve” is in ${kinds.map(([n, f]) => `${n} ${rn.filter(f).length}`).join(", ")}`);
  ok(S("radial nerve", ["spot"]).every(it => it.sp) && same(S("radial nerve", ["spot"]), T.spPool({ ...T.spcfg, term: "radial nerve" })), "it asks the same stations as the spotter would"); T.spcfg.on = "lab"; ok(S("radial nerve", ["spot"]).every(it => it.onm > 0) && same(S("radial nerve", ["spot"]), T.spPool({ ...T.spcfg, term: "radial nerve" })), "with the spotter's own settings");
  ok(T.poolFor({ scope: "search", term: "radial nerve", fams, levels: L }).every(own), "a search saved before keeps the question types it had"); ok(T.poolFor({ scope: "all", fams, levels: L }).every(own), "and Build a quiz without a search still leaves the spotter, signs and drills to their own pages");
  T.qcfg.scope = "search"; T.qcfg.term = "radial nerve"; const cu = T.customHTML(); ok(/\d+ spotter/.test(cu) && /\d+ anatomy drills/.test(cu), "it says how many come from each");
  T.qcfg.sf = ["sa"]; T.resetFilters("custom"); ok(T.qcfg.sf.length === 9, "Reset filters puts every type back");
  // Nothing typed can break the page.
  F.med = '"><img src=x onerror=1>'; ok(!T.gCustomHTML("med").includes("<img src=x"), "what's typed is shown as plain text"); wipe();
  const t0 = Date.now(); for (const w of ["heart", "nerve", "renal"]) S(w); ok(Date.now() - t0 < 1500, `three searches of everything take ${Date.now() - t0} ms`);
  { const [q, g, x, sp, ar] = JSON.parse(was); Object.assign(T.qcfg, q); for (const k in g) Object.assign(T.GCFG[k], g[k]); Object.assign(T.xcfg, x); Object.assign(T.spcfg, sp); Object.assign(T.arcfg, ar); }
  T.setMy({}); T.setMyQ({}); T.buildMyPool(true); T.setSrs(srs); T.setUp({}); T.clearQS(); document.querySelector = query;
}

console.log(failures ? `\n${failures} check(s) failed` : "\nall checks passed");
process.exit(failures ? 1 : 0);
