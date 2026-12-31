// Note-editing checks, run inside WebKit by check-notes.sh. Returns "ok"/"FAIL" lines.
const E = window.__E, lines = [], sleep = ms => new Promise(r => setTimeout(r, ms));
const ok = (cond, msg) => lines.push((cond ? "ok   " : "FAIL ") + msg);
const kd = key => document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
const ec = c => document.querySelector(`.ed-bar [data-ec="${c}"]`).click();
const ins = t => document.execCommand("insertText", false, t);
location.hash = "#y1-104"; await sleep(300);

let diffs = 0, n = 0, firstDiff = ""; for (const k in E.loByKey) { const a = E.loByKey[k].lo.html0; if (a) { n++; if (E.cleanNote(a) !== a) { diffs++; firstDiff = firstDiff || k; } } }
ok(diffs === 0, `${n} built-in notes survive the cleaner unchanged (${diffs} differ${firstDiff ? ", e.g. " + firstDiff : ""})`);
ok(E.textToHTML("line\n- a\n• b\n\npara") === "<p>line</p><ul><li>a</li><li>b</li></ul><p>para</p>", "plain-text paste turns dashes into bullets");
ok(E.cleanNote('<b style="font-weight:normal"><p><span style="font-weight:700">B</span> <span style="font-style:italic">I</span></p></b><script>x()</script><img src=x onerror=y()><a href="javascript:z()">L</a><table><tr><td style="color:red">c</td></tr></table>')
  === '<p><strong>B</strong> <em>I</em></p><p>L</p><div class="tbl"><table><tbody><tr><td>c</td></tr></tbody></table></div>', "pasted HTML is cleaned (scripts, images, links, styles removed)");

document.querySelector("#lo-y1-104-1 [data-edit]").click();
const body = document.querySelector(".lo.editing .lo-body");
ok(body && document.activeElement === body, "Edit opens the editor with the cursor in it");
ins("Line one"); ec("key");
ok(body.lastElementChild.outerHTML === '<div class="key">Line one</div>', "Key point wraps the current line");
document.execCommand("insertParagraph"); kd("Enter");
ok(body.lastElementChild.outerHTML === "<p><br></p>", "Enter on an empty key point leaves it");
ins("Item"); ec("list"); document.execCommand("insertParagraph"); ins("Sub"); kd("Tab");
ok(body.lastElementChild.outerHTML === "<ul><li>Item<ul><li>Sub</li></ul></li></ul>", "List button and Tab make a nested bullet");
document.execCommand("insertParagraph"); kd("Enter"); kd("Enter"); ins("After");
ok(body.lastElementChild.outerHTML === "<p>After</p>", "Enter on empty bullets steps out of the list");
ec("table"); ins("H1"); kd("Tab"); ins("H2"); kd("Tab"); ins("c1"); for (let i = 0; i < 4; i++) kd("Tab"); ins("new row");  // 2×3 table: three Tabs reach the last cell, the fourth adds a row
let t = [...body.querySelectorAll("table")].pop();
ok(t && t.rows.length === 4 && t.rows[3].cells[0].textContent === "new row", "Table: Tab moves between cells and adds a row at the end");
ec("col+"); ec("row-");
ok(t.rows.length === 3 && t.rows[0].cells.length === 3, "Table: add column, delete row");
await sleep(450);
const saved = (E.notesT()["y1-104-1"] || [""])[0];
ok(saved.includes('<div class="key">Line one</div><ul><li>Item<ul><li>Sub</li></ul></li></ul><p>After</p><div class="tbl">'), "edits save automatically as clean HTML");
kd("Escape");
const card = () => document.getElementById("lo-y1-104-1");
ok(!card().classList.contains("editing") && (card().querySelector(".lo-mine") || {}).textContent === "Edited", "Esc finishes; card shows Edited");
const q = document.getElementById("q"); q.value = "line one"; q.dispatchEvent(new Event("input")); await sleep(250);
ok(!!document.querySelector('.res[data-goto="y1-104-1"]'), "search finds the edited text");
q.value = ""; q.dispatchEvent(new Event("input")); await sleep(250);
card().querySelector("[data-edit]").click(); ins("throwaway"); ec("cancel"); await sleep(50);
ok(!card().querySelector(".lo-body").textContent.includes("throwaway") && E.notesT()["y1-104-1"][0] === saved, "Cancel drops only this round of changes");
const rb = card().querySelector("[data-restore]"); rb.click(); const armed = rb.textContent; rb.click();
ok(armed === "Tap again to confirm" && E.notesT()["y1-104-1"][0] === null && !card().querySelector(".lo-mine"), "Restore original needs two taps and brings the built-in note back");
location.hash = "#a-134"; await sleep(300);  // a Practical LO with no built-in notes
const first = document.getElementById("lo-a-134-4"), k = first.id.slice(3);
ok(first.querySelector("[data-edit]").textContent.includes("Add notes"), "LOs without notes offer Add notes");
first.querySelector("[data-edit]").click(); ins("Own words"); kd("Escape");
ok((document.getElementById("lo-" + k).querySelector(".lo-mine") || {}).textContent === "My notes" && E.notesT()[k][0] === "<p>Own words</p>", "own notes save on an empty LO");
// "I was right": a new point is saved, accepted next time and added to the LO's notes under My additions
const sa = E.RATE_ITEMS["y1-104-1"].find(it => it.t === "sa"), key = "y1-104-1", ans = "Plummer Vinson web";
const run = text => { E.startSession({ mode: "lo", title: "t", items: [sa] }); E.submit({ text }); return E.QS().cur; };
let c = run(ans);
ok(!c.ok, "a new point is marked wrong at first");
E.override();
const noteHas = () => (E.notesT()[key] || [""])[0] || "";
ok(c.ok && c.learned.where === "notes" && /My additions/.test(noteHas()) && noteHas().includes(ans), "I was right saves it and adds it to the LO's notes under My additions");
ok(/My additions/.test(document.querySelector(".learned").textContent), "the feedback says where it went");
E.learnAction("spelling");
ok(!noteHas().includes(ans) && E.mine(sa.id).length === 1, "'just another spelling' takes it out of the notes but keeps it accepted");
E.learnAction("point"); ok(noteHas().includes(ans), "'new point' puts it back");
E.learnAction("undo"); ok(!noteHas().includes(ans) && E.mine(sa.id).length === 0, "Undo removes the saved answer and the note");
c = run(ans); E.override();
c = run("plummer-vinson webb");
ok(c.ok, "next time the saved answer (with a slip) counts as right");
E.override();
ok(E.mine(sa.id).length === 0 && /Removed/.test(document.querySelector(".learned").textContent), "'Actually, I was wrong' removes a saved answer");
// "I was right" on a second try: the button is there, the answer is saved, and a matching first try counts too
{ const it2 = E.RATE_ITEMS["y1-104-2"] ? E.RATE_ITEMS["y1-104-2"].find(i => i.t === "sa") : Object.values(E.RATE_ITEMS).flat().find(i => i.t === "sa" && i !== sa);
  const wrongAns = "zebra crossing";
  E.startSession({ mode: "lo", title: "t", items: [it2] }); const Q = E.QS;
  E.submit({ text: wrongAns }); Q().cur.at = 0; document.getElementById("q-next").click();
  const c2 = Q().cur;
  E.submit({ text: wrongAns });
  ok(c2.again && !c2.ok && !!document.getElementById("q-override"), "the second try has an I was right button");
  document.getElementById("q-override").click();
  const first = Q().past.find(x => x.it === it2);
  ok(c2.ok && E.mine(it2.id).some(x => x[0] === wrongAns), "I was right on a second try saves the answer as accepted");
  ok(first.ok && Q().right === 2 && /first try/.test(document.querySelector(".fb").textContent), "the first try with the same answer counts as right too");
  const box = E.srs()[it2.id][0];
  ok(box >= 1 && E.srs()[it2.id][3] === 2, "it is scheduled as right (" + box + ")");
  document.getElementById("q-override").click();
  ok(!c2.ok && !first.ok && Q().right === 0 && !E.mine(it2.id).some(x => x[0] === wrongAns), "Actually, I was wrong puts both tries back and removes the saved answer");
  E.startSession({ mode: "lo", title: "t", items: [it2] }); E.submit({ text: "something else entirely" }); Q().cur.at = 0; document.getElementById("q-next").click();
  E.submit({ text: wrongAns }); document.getElementById("q-override").click();
  ok(Q().cur.ok && !Q().past[0].ok && Q().right === 1, "a different first answer stays wrong"); }
// Review due: pick how many, remembered for next time
{ const T = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000), s = E.srs();
  for (const it of Object.values(E.RATE_ITEMS).flat().filter(i => i.t === "sa" && !i.sep && i.lvl === 1).slice(0, 30)) s[it.id] = [1, T - 1, 1, 1, 0, 0];
  const go = () => document.getElementById("q-due-go"), size = () => E.QS().queue.length + 1;
  E.goMode("due");
  document.querySelector('[data-duen="5"]').click();
  ok(/Start 5 questions/.test(go().textContent) && E.qcfg().dueN === 5, "Review due offers a choice and shows it on the button");
  go().click();
  ok(E.QS().mode === "due" && size() === 5, "a 5-question review gives 5 questions");
  E.QS().done = true; E.goMode("due");
  const inp = document.getElementById("due-custom"); inp.value = "7"; inp.dispatchEvent(new Event("input", { bubbles: true }));
  ok(/Start 7 questions/.test(go().textContent) && E.qcfg().dueN === 7, "typing a number updates the button and is remembered");
  go().click(); ok(size() === 7, "a typed number of questions is used");
  E.QS().done = true; E.goMode("due"); document.querySelector('[data-duen="all"]').click(); go().click();
  ok(size() >= 30, "All takes every due question (" + size() + ")");
  E.QS().done = true; }
// Saved rounds survive closing the app, unfinished rounds can be carried on, and every round goes into the history
{ const P = Object.values(E.RATE_ITEMS).flat(), items = P.filter(i => i.t === "sa" && !i.sep).slice(40, 46), Q = E.QS;
  const next = () => { Q().cur.at = 0; document.getElementById("q-next").click(); };
  E.startSession({ mode: "custom", title: "Saved round test", items });
  E.submit({ text: "zzz" }); next(); E.submit({ text: "yyy" });
  const saved = JSON.parse(localStorage.getItem("lorev:qround"));
  ok(saved && saved.n === 2 && saved.past.length === 1 && saved.cur.answered, "the round is saved after every answer");
  const R = E.restoreSession(saved);
  ok(R.n === 2 && R.cur.q.prompt === Q().cur.q.prompt && R.queue.length === Q().queue.length && R.past[0].given === "zzz", "a saved round rebuilds with the same questions and answers");
  const nums = P.filter(i => i.t === "num").slice(0, 2).concat(P.filter(i => i.t === "next").slice(0, 2));
  E.startSession({ mode: "custom", title: "MCQ round", items: nums, mcq: true });
  const h0 = E.histList()[0];
  ok(h0.title === "Saved round test" && h0.paused && h0.resume && h0.cards.length === 2, "starting another quiz keeps the unfinished one to carry on");
  const opts = Q().cur.q.opts.join("|"), R2 = E.restoreSession(E.snapSession(Q()));
  ok(R2.cur.q.opts.join("|") === opts, "multiple choice options come back in the same order");
  E.carryOn(h0.uid);
  ok(Q().title === "Saved round test" && Q().n === 2 && Q().cur.answered && !E.histList().some(e => e.uid === h0.uid), "Carry on picks up exactly where it left off");
  let guard = 0; while (!Q().done && guard++ < 60) { if (!Q().cur.answered) E.submit({ text: "zzz" }); else next(); }
  const h1 = E.histList()[0];
  ok(Q().done && h1.uid === h0.uid && !h1.paused && !h1.resume && h1.cards.length === Q().n, "a finished round goes into the history with every answer (" + h1.cards.length + ")");
  ok(!JSON.parse(localStorage.getItem("lorev:qround")), "a finished round is no longer kept as in progress");
  E.startSession({ mode: "custom", title: "Ended round", items: items.slice(0, 3) }); E.submit({ text: "zzz" }); document.getElementById("q-end").click();
  ok(E.histList()[0].title === "Ended round" && E.histList()[0].early && E.histList()[0].resume, "ending early keeps what's left to carry on");
  { const e = E.histList()[0], was = e.resume;  // an update can take out every question that was left
    e.resume = { ...was, queue: ["gone-1", "gone-2"], cur: null }; E.goMode("hist");
    ok(!document.querySelector('.hrow [data-carry="' + e.uid + '"]'), "no Carry on when none of the questions left are in the app any more");
    e.resume = { ...was, queue: ["gone-1", ...was.queue] }; E.goMode("hist");
    ok(!!document.querySelector('.hrow [data-carry="' + e.uid + '"]'), "Carry on stays while some of them are");
    e.resume = was; }
  E.goMode("hist");
  ok(document.querySelectorAll(".hrow").length >= 2 && !!document.querySelector('.hrow [data-carry]'), "Quiz history lists the rounds, with Carry on for unfinished ones");
  document.querySelector('[data-hist="' + h1.uid + '"]').click();
  ok(document.querySelectorAll(".hq").length === h1.cards.length && !!document.getElementById("h-retry"), "a round's page lists every question with Retry missed");
  document.getElementById("go-home").click();
  ok(/Recent quizzes/.test(document.getElementById("view").textContent) && /Carry on with the quiz/.test(document.getElementById("view").textContent), "the dashboard shows recent quizzes and Carry on"); }
// Looking back at earlier questions in a round
{ const P = Object.values(E.RATE_ITEMS).flat(), items = [P.find(i => i.t === "sa"), P.find(i => i.t === "num"), P.find(i => i.t === "order")];
  E.startSession({ mode: "custom", title: "t", items }); const Q = E.QS, click = id => document.getElementById(id).click();
  for (let k = 0; k < 2; k++) { E.submit({ text: "zzz" }); Q().cur.at = 0; click("q-next"); }
  click("q-prev");
  ok(Q().view === 1 && /question 2 of 2/.test(document.querySelector(".count.looking").textContent) && !!document.querySelector(".qcard.reviewing .fb"), "Previous shows the last answered question with its answer and explanation");
  click("q-prev2"); click("q-fwd"); click("q-fwd");
  ok(Q().view === null && !!document.getElementById("qans") === (Q().cur.q.kind === "typed"), "Next steps forward and returns to the current question"); }
// Full-list questions, as specified: numbered slots fill as you type, a wrong entry is flagged and uses no slot, Done
// shows what was missed, every item is needed, a fair extra is acknowledged, a miss comes back in the same round with what
// you found filled in (the rest "still to find") and counts like a second try, a "same as" match is saved, and
// "I was right" works.
{ const P = Object.values(E.RATE_ITEMS).flat(), L = P.find(i => i.t === "list" && /hands in a cardiovascular/.test(i.title)), other = P.find(i => i.t === "sa");
  const Q = E.QS, n = L.items.length, click = id => document.getElementById(id).click();
  const type = v => { document.getElementById("qlist").value = v; document.getElementById("qlistform").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); };
  const got = () => document.querySelectorAll(".lslots.live li.got").length, msg = () => document.querySelector(".lmsg").textContent, verdict = () => document.querySelector(".fb .verdict").textContent;
  E.startSession({ mode: "custom", title: "List test", items: [L, other] });
  ok(document.querySelectorAll(".lslots.live li").length === n && document.getElementById("qlistcount").textContent === `0 of ${n}`, "a full list shows a numbered slot per item and a count");
  type("clubbing");
  ok(got() === 1 && document.getElementById("qlistcount").textContent === `1 of ${n}` && /Clubbing/.test(document.querySelector(".lslots.live li.got").textContent), "a right entry drops into the next slot and the count goes up");
  type("hepatomegaly");
  ok(got() === 1 && /not on the list/.test(msg()) && /hepatomegaly/.test(document.getElementById("qlistlive").textContent), "an entry that isn't on the list is flagged and uses no slot");
  type("clubbing"); ok(got() === 1 && /Already have/.test(msg()), "repeating one you've found doesn't use a slot");
  type("palmar crease pallor"); ok(got() === 1 && /fair, but not one of the/.test(msg()), "a fair answer that isn't one of the items is acknowledged, not flagged");
  type("splinter haemorrhages, janeway lesions"); ok(got() === 3, "one entry can name two items");
  click("q-listdone");
  ok(Q().cur.answered && !Q().cur.ok && document.querySelectorAll(".fb .lslots li.lmiss").length === n - 3 && verdict().includes(`Not quite: 3 of ${n}`), "Done fills the empty slots with what you missed, and missing any means it isn't right");
  ok(/Not on the list/.test(document.querySelector(".lwrong").textContent) && /Fair, but not needed here/.test(document.querySelector(".lwrong").textContent) && document.querySelectorAll("[data-lmatch], [data-lsame] optgroup").length > 0 && !!document.getElementById("q-override"), "the result lists wrong entries with 'same as' choices, fair extras separately, and offers I was right");
  Q().cur.at = 0; click("q-next"); E.submit({ text: "zzz" }); Q().cur.at = 0; click("q-next");
  ok(Q().cur.it === L && Q().cur.again && got() === 3 && document.querySelectorAll(".lslots .tofind").length === n - 3 && /Second try/.test(document.getElementById("qlistlive").textContent) && /from your first try/.test(document.getElementById("qlistlive").textContent), "a missed list comes back in the same round with your found items filled in and the rest still to find");
  for (const [shown] of L.items.filter((_, i) => ![0, 1, 3].includes(i))) type(shown);
  ok(Q().cur.answered && Q().cur.ok && verdict().includes(`Right: all ${n} (3 from your first try)`), "finding the rest completes it");
  ok(E.srs()[L.id][0] === 1, "it counts like a second try: no further up the schedule than a first-time pass (box " + E.srs()[L.id][0] + ")");
  E.startSession({ mode: "custom", title: "Match test", items: [L] });
  type("fingertip infarcts"); L.items.forEach(([shown], i) => { if (i !== 2) type(shown); }); click("q-listdone");
  const chip = document.querySelector('[data-lmatch="0:2"]'); ok(!!chip, "a wrong entry can be matched to the item it meant");
  chip.click();
  ok(Q().cur.ok && verdict().includes("Right, with your matches") && E.mine(L.id + "#2").some(x => x[0] === "fingertip infarcts"), "matching it counts the item and saves your wording");
  E.startSession({ mode: "custom", title: "Match again", items: [L] }); type("fingertip infarcts");
  ok(Q().cur.log[0].i === 2, "next time that wording is accepted for that item");
  type("tar staining"); click("q-listdone"); click("q-override");
  ok(Q().cur.ok && verdict().includes(`Marked right: 2 of ${n} found`), "I was right marks a list right");
  click("q-override"); ok(!Q().cur.ok, "and Actually, I was wrong puts it back"); }
// Saving other answers on a list, like "I was right": another way of saying an item you found, and a right answer that
// isn't one of the items (accepted from then on, added to the notes); both can be seen and removed.
{ const P = Object.values(E.RATE_ITEMS).flat(), L = P.find(i => i.t === "list" && /hands in a cardiovascular/.test(i.title)), Q = E.QS, click = id => document.getElementById(id).click();
  const type = v => { document.getElementById("qlist").value = v; document.getElementById("qlistform").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); };
  const note = () => ((E.notesT()[L.lo] || [""])[0] || "");
  E.startSession({ mode: "custom", title: "Save test", items: [L] });
  type("clubbing"); type("drumstick fingers"); type("beau's lines"); click("q-listdone");
  const sel = document.querySelector('[data-lsame="1"]'); ok(!!sel && !!document.querySelector('[data-lxtra="2"]'), "each entry not on the list offers 'same as one you found' and 'It's a right answer too'");
  sel.value = "f0"; sel.dispatchEvent(new Event("change", { bubbles: true }));
  ok(Q().cur.alias[1] === 0 && E.mine(L.id + "#0").some(x => x[0] === "drumstick fingers") && /another way of saying Clubbing/.test(document.querySelector(".lwrong").textContent), "picking a found item saves the wording as another way of saying it");
  document.querySelector('[data-lxtra="2"]').click();
  ok(E.mine(L.id).some(x => x[0] === "beau's lines") && /beau's lines/i.test(note()) && /My additions/.test(note()), "It's a right answer too saves it and adds it to the notes under My additions");
  document.querySelector('[data-lxnote="2"]').click(); ok(!/beau's lines/i.test(note()) && E.mine(L.id).length === 1, "it can be taken back out of the notes and stay accepted");
  document.querySelector('[data-lxtra="2"]').click(); ok(E.mine(L.id).length === 0, "Undo removes it");
  document.querySelector('[data-lxtra="2"]').click();
  { const t = document.querySelector(".lsaved").textContent; ok(/drumstick fingers/.test(t) && /beau's lines/.test(t) && /Remove/.test(t), "your saved answers for the list are shown, each with Remove"); }
  E.startSession({ mode: "custom", title: "Save test 2", items: [L] }); type("beau's lines"); type("drumstick fingers");
  ok(Q().cur.log[0].i === -2 && Q().cur.log[1].i === 0, "saved right-too answer counts as fair, saved wording counts as the item");
  click("q-listdone");
  document.querySelector('[data-lunsave="x:0"]').click(); document.querySelector('[data-lunsave="0:0"]').click();
  ok(E.mine(L.id).length === 0 && !E.mine(L.id + "#0").some(x => x[0] === "drumstick fingers"), "saved answers can be removed from the list's result"); }
// Adding something you typed to the list: it gets its own slot (counted now and from then on), goes in the notes, and
// can be undone or removed; in a routine you choose the step it follows.
{ const P = Object.values(E.RATE_ITEMS).flat(), L = P.find(i => i.t === "list" && /hands in a cardiovascular/.test(i.title)), Q = E.QS, click = id => document.getElementById(id).click();
  const R = P.find(i => i.t === "list" && /^Respiratory examination: the full/.test(i.title));
  const type = v => { document.getElementById("qlist").value = v; document.getElementById("qlistform").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); };
  const n = L.items.length, note = () => ((E.notesT()[L.lo] || [""])[0] || ""), verdict = () => document.querySelector(".fb .verdict").textContent;
  E.startSession({ mode: "custom", title: "Add test", items: [L] });
  type("clubbing"); type("koilonychia"); click("q-listdone");
  ok(!!document.querySelector('[data-ladd="1"]'), "an entry that isn't on the list offers Add it to the list");
  document.querySelector('[data-ladd="1"]').click();
  ok(Q().cur.q.items.length === n + 1 && Q().cur.log[1].i === n && verdict().includes(`2 of ${n + 1}`) && /koilonychia/i.test(note()) && /added to the list/.test(document.querySelector(".lwrong").textContent),
    "adding it gives it its own slot, counts it as found now, and puts it in the notes");
  document.querySelector('[data-ladd="1"]').click();
  ok(Q().cur.q.items.length === n && Q().cur.log[1].i === -1 && !/koilonychia/i.test(note()), "Undo takes it off the list and out of the notes");
  document.querySelector('[data-ladd="1"]').click();
  E.startSession({ mode: "custom", title: "Add test 2", items: [L] });
  ok(document.querySelectorAll(".lslots.live li").length === n + 1 && document.getElementById("qlistcount").textContent === `0 of ${n + 1}`, "next time the list has a slot for it");
  type("koilonychia"); ok(Q().cur.log[0].i === n, "and typing it fills that slot");
  L.items.forEach(([shown]) => type(shown));
  ok(Q().cur.answered && Q().cur.ok, "the list is right when your item is found too");
  document.querySelector('[data-lunsave="+:0"]').click();
  E.startSession({ mode: "custom", title: "Add test 3", items: [L] });
  ok(document.querySelectorAll(".lslots.live li").length === n, "removing it from your saved answers takes it off the list");
  E.startSession({ mode: "custom", title: "Routine add", items: [R] });
  type("wash hands"); type("warm the stethoscope"); click("q-listdone");
  const sel = document.querySelector('[data-laddat="1"]'); ok(!!sel, "in a routine you choose where the new step goes");
  sel.value = R.id + "#0"; sel.dispatchEvent(new Event("change", { bubbles: true }));
  ok(Q().cur.q.items[1] === "warm the stethoscope" && Q().cur.log[1].i === 1 && /as step 2/.test(document.querySelector(".lwrong").textContent), "it goes in after the step you chose");
  document.querySelector('[data-ladd="1"]').click(); ok(Q().cur.q.items.length === R.items.length, "and can be undone"); }
// An acronym list shows its letters in the slots, and an answer fills its own letter's slot.
{ const P = Object.values(E.RATE_ITEMS).flat(), S = P.find(i => i.t === "list" && /^What does SOCRATES stand for/.test(i.title)), Q = E.QS;
  const type = v => { document.getElementById("qlist").value = v; document.getElementById("qlistform").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); };
  E.startSession({ mode: "custom", title: "Letters", items: [S] });
  ok([...document.querySelectorAll(".lslots.letters .n")].map(x => x.textContent).join("") === "SOCRATES", "an acronym's slots show its letters");
  type("onset"); const lis = document.querySelectorAll(".lslots.letters li");
  ok(lis[1].classList.contains("got") && !lis[0].classList.contains("got"), "an answer fills its own letter's slot"); }
// A path typed out of order: each step drops into its own place; a step given after a later one is flagged (amber ↕,
// "you gave it after step N"), and finding them all is still right.
{ const P = Object.values(E.RATE_ITEMS).flat(), S = P.find(i => i.t === "list" && /^What is the path of sperm/.test(i.title)), Q = E.QS;
  const type = v => { document.getElementById("qlist").value = v; document.getElementById("qlistform").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); };
  E.startSession({ mode: "custom", title: "Path", items: [S] });
  type("epididymis"); type("seminiferous tubules");
  const lis = document.querySelectorAll(".lslots.live li");
  ok(lis[3].classList.contains("got") && lis[0].classList.contains("ooo") && /after step 4/.test(lis[0].textContent) && !lis[1].classList.contains("got"), "steps typed out of order drop into their own places, the late one flagged");
  ["rete testis", "efferent ductules", "vas deferens", "ejaculatory duct", "urethra"].forEach(type);
  const v = document.querySelector(".fb .verdict").textContent;
  ok(Q().cur.answered && Q().cur.ok && /Right: all 7 \(3 out of sequence\)/.test(v) && document.querySelectorAll(".fb .lslots li.ooo").length === 3, "finding them all is right, with the out-of-sequence ones flagged (" + v + ")"); }
// Snooze from a round: a choice of this question or every question on its LO, and for how long; it moves on at once
// (an unanswered question doesn't count) and can be undone; Quiz → Snoozed lists it and Bring back returns it.
{ const P = Object.values(E.RATE_ITEMS).flat(), Q = E.QS, click = id => document.getElementById(id).click();
  const a = P.find(i => i.t === "sa" && !i.sep && E.RATE_ITEMS[i.lo].filter(x => x.t === "sa").length >= 2), b = E.RATE_ITEMS[a.lo].find(x => x !== a && x.t === "sa"), c = P.find(i => i.t === "sa" && i.lo !== a.lo);
  E.startSession({ mode: "custom", title: "Snooze test", items: [a, b, c] });
  click("q-snooze");
  ok(!!document.querySelector(".snzbox") && document.querySelectorAll("[data-snzscope]").length === 2 && document.querySelectorAll("[data-snz]").length === 3, "Snooze offers this question or all on its LO, for a week, a month or until you bring it back");
  document.querySelector('[data-snzscope="t"]').click(); document.querySelector('[data-snz="7"]').click();
  ok(Q().cur.it === c && !Q().queue.length && Q().n === 0 && /Snoozed all \d+ questions on that LO for a week/.test(document.querySelector(".snzmsg").textContent), "snoozing the LO moves straight past its questions without counting them");
  click("q-unsnz");
  ok(Q().cur.it === a && Q().queue.includes(b) && Q().queue.includes(c) && E.snzT()["lo:" + a.lo][0] === 0, "Undo puts them back in the round");
  click("q-snooze"); document.querySelector('[data-snz="-1"]').click();
  ok(Q().cur.it !== a && E.snzT()[a.id][0] === -1, "one question can be snoozed until you bring it back");
  E.goMode("snoozed");
  const row = document.querySelector(`[data-wake="${a.id}"]`);
  ok(!!row && /Until you turn it back on/.test(row.closest("li").textContent), "Quiz → Snoozed lists it");
  row.click();
  ok(!document.querySelector(`[data-wake="${a.id}"]`) && E.snzT()[a.id][0] === 0, "Bring back returns it"); }
// Quick note: N opens it, the heading is suggested as you type, Save files it under that heading in My notes, where it
// links the other headings it mentions (both ways); Edit or move refiles it; Delete asks first.
{ const press = k => document.body.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
  E.openMine(); if (document.activeElement) document.activeElement.blur(); press("n");
  const ta = document.getElementById("qn-text");
  ok(!document.getElementById("qn").hidden && document.activeElement === ta, "N opens a quick note with the cursor in it");
  ta.value = "Wells over 4: straight to CTPA for PE. If DVT signs, scan the leg first"; ta.dispatchEvent(new Event("input", { bubbles: true })); await sleep(300);
  const picked = document.querySelector('#qn-sugg [aria-pressed="true"]');
  ok(picked && picked.textContent === "Pulmonary embolism", "the heading is suggested from what you type (" + (picked && picked.textContent) + ")");
  document.getElementById("qn-save").click();
  const id = Object.keys(E.myT()).find(k => E.myT()[k][0] === "pulmonary-embolism");
  ok(document.getElementById("qn").hidden && !!id && !document.getElementById("toast").hidden, "Save files the note and says where");
  document.querySelector("#toast [data-mcond]").click();
  ok(location.hash === "#mine-pulmonary-embolism" && /Pulmonary embolism/.test(document.querySelector(".mypage h2").textContent) && !!document.querySelector('.mtext a[data-mcond="deep-vein-thrombosis"]'), "its page shows the note, with deep vein thrombosis linked");
  ok(!!document.querySelector('.weeks [data-mcond="pulmonary-embolism"][aria-selected="true"]') && /Heart and vasculature/.test(document.getElementById("weeks").textContent), "the side bar lists it under its body system");
  document.querySelector(`[data-medit="${id}"]`).click();
  ok(!document.getElementById("qn").hidden && ta.value.startsWith("Wells"), "Edit or move opens the note");
  document.querySelector("[data-qnother]").click(); const oc = document.getElementById("qn-cond"); oc.value = "deep vein thrombosis"; oc.dispatchEvent(new Event("input", { bubbles: true }));
  document.getElementById("qn-save").click();
  ok(E.myT()[id][0] === "deep-vein-thrombosis", "and moves it to another heading");
  E.openMine("deep-vein-thrombosis");
  ok(!!document.querySelector('.mlinks [data-mcond="pulmonary-embolism"]'), "a heading lists the conditions its notes mention");
  E.openMine("pulmonary-embolism");
  ok(!!document.querySelector('.mlinks [data-mcond="deep-vein-thrombosis"]') && /Quiz this condition · \d+/.test(document.querySelector("[data-quizcond]").textContent), "and the ones whose notes mention it, with a quiz on it");
  E.openMine("deep-vein-thrombosis");
  document.querySelector(`[data-mdel="${id}"]`).click();
  ok(!!document.querySelector("[data-mdelyes]") && E.myT()[id][0] === "deep-vein-thrombosis", "Delete asks first");
  document.querySelector("[data-mdelyes]").click();
  ok(E.myT()[id][0] === null && !document.querySelector(".mnote"), "then deletes it (kept as a deletion so it syncs)"); }
// Cmd/Ctrl+N opens a quick note as well as N; the My notes page lists headings by body system (no recent-notes list).
{ const press = (k, o = {}) => document.body.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true, ...o }));
  E.openMine(); if (document.activeElement) document.activeElement.blur(); press("n", { metaKey: true });
  ok(!document.getElementById("qn").hidden, "Cmd+N opens a quick note");
  press("Escape"); press("n", { ctrlKey: true });
  ok(!document.getElementById("qn").hidden, "so does Ctrl+N");
  const ta = document.getElementById("qn-text"); ta.value = "Koplik spots"; ta.dispatchEvent(new Event("input", { bubbles: true })); await sleep(300);
  document.getElementById("qn-save").click(); E.openMine();
  ok(!!document.querySelector('#mn-body [data-mcond="measles"]') && !/Recently added/.test(document.getElementById("view").textContent), "My notes lists the heading under its body system, with no recently added list"); }
// The search box finds your own notes too (listed first); opening any result highlights what you searched for.
{ const q = document.getElementById("q"), find = async v => { q.value = v; q.dispatchEvent(new Event("input")); await sleep(250); };
  E.openMine(); document.getElementById("qn-open").click();
  const ta = document.getElementById("qn-text"); ta.value = "Tension pneumothorax: needle decompression first, then a chest drain.\n- big long note line\n- needle again"; ta.dispatchEvent(new Event("input", { bubbles: true })); await sleep(300);
  document.getElementById("qn-save").click();
  await find("needle decompression");
  const r = document.querySelector(".results .res[data-mnote]"), g = r && r.closest(".res-group");
  ok(!!r && g.querySelector("h3").textContent === "My notes" && g === document.querySelector(".results .res-group") && r.querySelectorAll("mark").length >= 2, "search lists your notes first, with the words marked");
  const nid = r.dataset.mnote; r.click();
  const ms = [...document.querySelectorAll(`#mn-${nid} mark.shl`)].map(m => m.textContent.toLowerCase());
  ok(location.hash.startsWith("#mine-") && ms.filter(m => m === "needle").length === 2 && ms.includes("decompression") && !document.querySelector(".mfoot mark"), "opening a note highlights every match in it (" + ms.join(", ") + ")");
  await find("virchow");
  const lr = document.querySelector(".results .res[data-goto]"), lk = lr.dataset.goto; lr.click();
  const lm = [...document.querySelectorAll(`#lo-${lk} mark.shl`)];
  ok(lm.length > 0 && lm.every(m => m.textContent.toLowerCase() === "virchow") && !document.querySelector(`.lo:not(#lo-${lk}) mark.shl`), "opening an LO highlights the word in its notes only (" + lm.length + ")");
  await find("warfarin");
  const dr = document.querySelector(".results .res[data-opendrug]"), did = dr.dataset.opendrug; dr.click();
  ok(document.querySelectorAll(`#drug-${did} mark.shl`).length > 0, "and a drug card the same");
  E.openMine(); const mf = document.getElementById("mn-find"); mf.value = "chest drain"; mf.dispatchEvent(new Event("input", { bubbles: true })); await sleep(250);
  document.querySelector(`#mn-res [data-mnote="${nid}"]`).click();
  ok([...document.querySelectorAll(`#mn-${nid} mark.shl`)].map(m => m.textContent).join("|") === "chest drain", "so does Find on the My notes page");
  E.openMine(); ok(!document.querySelector("mark.shl"), "highlights go when the page is redrawn"); }
// Saving a note like one you already have asks first: merge, keep only the new or old one, or keep both.
{ const ta = document.getElementById("qn-text"), live = () => Object.values(E.myT()).filter(n => n[0] != null).length, dup = () => document.getElementById("qn-dup");
  const write = async v => { document.getElementById("qn-open").click(); ta.value = v; ta.dispatchEvent(new Event("input", { bubbles: true })); await sleep(250); document.getElementById("qn-save").click(); };
  const n0 = live(), tid = Object.keys(E.myT()).find(k => E.myT()[k][0] != null && /^Tension pneumothorax/.test(E.myT()[k][1]));
  await write("Tension pneumothorax: needle decompression first, then a chest drain.");
  ok(!dup().hidden && /You already have this note/.test(dup().textContent) && document.activeElement.dataset.qndup === "old" && !document.getElementById("qn-save").offsetParent, "saving a note you already have stops to ask, showing the old one");
  document.querySelector('[data-qndup="old"]').click();
  ok(document.getElementById("qn").hidden && live() === n0 && /Not saved/.test(document.getElementById("toast").textContent), "Don't save it again keeps just the old one");
  await write("Tension pneumothorax needs needle decompression and a chest drain asap");
  ok(!dup().hidden && /looks like a note you already have/.test(dup().textContent) && dup().querySelectorAll("mark").length >= 4 && document.querySelectorAll("[data-qndup]").length === 5, "a similar note offers merge, keep new, keep old or both, with the shared words marked");
  document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
  ok(dup().hidden && !document.getElementById("qn").hidden && document.activeElement === ta, "Esc goes back to editing");
  document.getElementById("qn-save").click(); document.querySelector('[data-qndup="merge"]').click();
  ok(live() === n0 && /needs needle decompression and a chest drain asap$/.test(E.myT()[tid][1]) && /^Tension pneumothorax: needle/.test(E.myT()[tid][1]), "Merge adds it to the old note");
  await write("Tension pneumothorax needs needle decompression and a chest drain asap"); document.querySelector('[data-qndup="both"]').click();
  ok(live() === n0 + 1, "Save it anyway keeps both");
  await write("Addison's: low Na, high K, low BP; short synacthen test");
  const aid = Object.keys(E.myT()).find(k => /^Addison's: low/.test(E.myT()[k][1]));
  ok(document.getElementById("qn").hidden && !!aid, "an unrelated note saves straight away");
  await write("Addison's disease: hyponatraemia, hyperkalaemia, hypotension; do a short synacthen test"); document.querySelector('[data-qndup="new"]').click();
  ok(E.myT()[aid][0] === null && Object.values(E.myT()).some(n => n[0] != null && /^Addison's disease: hypo/.test(n[1])), "Keep only the new one deletes the old"); }
// Saving a note makes a few questions for the bank; My questions lists them by MLA heading, where you can edit, delete
// or quiz them; deleting the note deletes them.
{ const ta = document.getElementById("qn-text"), Q = () => E.myQ(), ofNote = id => Object.entries(Q()).filter(([, x]) => x[0] === id);
  const live = () => Object.values(Q()).filter(x => x[0] != null && E.myT()[x[0]] && E.myT()[x[0]][0] != null).length;
  document.getElementById("qn-open").click(); ta.value = "STEMI within 12 hours of onset -> primary PCI if it can be done within 120 minutes, otherwise thrombolysis"; ta.dispatchEvent(new Event("input", { bubbles: true })); await sleep(250);
  document.getElementById("qn-save").click();
  const nid = Object.keys(E.myT()).find(k => /^STEMI within/.test(E.myT()[k][1] || "")), qs = ofNote(nid);
  ok(qs.length >= 2 && new RegExp(qs.length + " questions made").test(document.getElementById("toast").textContent) && E.liveQs().length === live(), "saving a note makes questions and says how many (" + qs.length + ")");
  document.getElementById("yr-mine").click(); document.querySelector('[data-sub="mine:myq"]').click();
  ok(location.hash === "#myq" && !!document.getElementById("mqh-acute-coronary-syndromes") && /Heart and vasculature/.test(document.getElementById("view").textContent) && !!document.querySelector('#weeks [data-myqh="acute-coronary-syndromes"]') && document.querySelector('[data-sub="mine:myq"]').getAttribute("aria-pressed") === "true" && document.querySelector('[data-sub="mine:myq"] small').textContent === String(live()) && document.getElementById("yr-mine").getAttribute("aria-pressed") === "true", "My questions (My notes > Questions) lists them under their MLA heading and body system");
  const qid = qs.find(([, x]) => x[4] === "gap")[0];
  document.querySelector(`[data-mqedit="${qid}"]`).click();
  ok(document.activeElement.id === "mqe-q", "Edit opens the question for editing");
  document.getElementById("mqe-a").value = "thrombolysis (alteplase)"; document.getElementById("mqe-also").value = "alteplase, tenecteplase"; document.querySelector(`[data-mqsave="${qid}"]`).click();
  ok(Q()[qid][2] === "thrombolysis (alteplase)" && Q()[qid][3].join() === "alteplase,tenecteplase" && Q()[qid][7] === 1 && /also accepts alteplase, tenecteplase/.test(document.getElementById("mq-" + qid).textContent), "Save keeps your answer and what else to accept");
  document.querySelector(`[data-mqedit="${qid}"]`).click(); document.getElementById("mqe-a").value = "zzz"; document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
  ok(Q()[qid][2] === "thrombolysis (alteplase)" && !document.querySelector(".mq.editing"), "Esc cancels an edit");
  const other = qs.find(([k]) => k !== qid)[0];
  document.querySelector(`[data-mqdel="${other}"]`).click(); document.querySelector(`[data-mqdelyes="${other}"]`).click();
  ok(Q()[other][0] === null && !document.getElementById("mq-" + other), "Delete removes a question");
  document.querySelector('[data-myqquiz="acute-coronary-syndromes"]').click();
  ok(location.hash === "#quiz" && E.QS().items.length >= 1 && E.QS().items.every(it => it.my) && /My notes · Acute coronary syndromes/.test(document.querySelector(".qtag").textContent), "Quiz these runs a round of just those, marked as from your notes");
  E.openMine("acute-coronary-syndromes");
  ok(!!document.querySelector('[data-myqopen="acute-coronary-syndromes"]'), "the heading's notes page links to its questions");
  document.querySelector(`[data-mdel="${nid}"]`).click(); document.querySelector("[data-mdelyes]").click();
  ok(ofNote(nid).length === 0 && E.liveQs().length === live(), "deleting the note deletes its questions"); }
// Muscles, nerves and arteries: the Anatomy tab links to the reference; a region page lists its cards, whose nerve and
// artery names open their own cards; Self-test hides the answers until tapped; Quiz me runs that card's drills; search
// finds a card by any of its details and opens it with the words marked; Back returns.
{ document.querySelector('.years [data-year="anat"]').click(); await sleep(100);
  const refBtn = document.querySelector('[data-sub="anat:aref"]');
  ok(!!refBtn && /Reference/.test(refBtn.textContent), "the Anatomy section has a Reference sub-tab");
  refBtn.click(); await sleep(100);
  ok(location.hash === "#ref" && document.querySelectorAll(".arreg").length === 15 && !!document.getElementById("ar-go") && document.querySelector('.years [data-year="anat"]').getAttribute("aria-pressed") === "true", "the overview shows every region and the drill builder, with Anatomy still selected");
  document.querySelector('[data-arsec="m-upper"]').click(); await sleep(100);
  ok(location.hash === "#ref-m-upper" && document.querySelectorAll(".arcard").length === 50 && /Supraspinous fossa/.test(document.getElementById("ar-m-supraspinatus").textContent), "a region page shows its cards (50 upper limb muscles)");
  document.querySelector('#ar-m-supraspinatus [data-argo="n-suprascapular-nerve"]').click(); await sleep(100);
  ok(location.hash === "#ref-n-upper" && document.getElementById("ar-n-suprascapular-nerve").classList.contains("flash"), "a nerve named on a muscle's card opens the nerve's card");
  document.getElementById("ar-hide").click(); await sleep(50);
  const cell = document.querySelector("#ar-n-radial-nerve .arhid"), nHid = document.querySelectorAll(".arhid").length;
  cell.click();
  ok(nHid > 40 && document.querySelectorAll(".arhid").length === nHid - 1 && !cell.classList.contains("arhid"), "Self-test hides the answers and a tap shows one");
  document.getElementById("ar-hide").click(); await sleep(50);
  ok(!document.querySelector(".arhid"), "turning Self-test off shows them all");
  document.querySelector('[data-arquiz="n-radial-nerve"]').click(); await sleep(100);
  ok(location.hash === "#quiz" && E.QS().items.length >= 4 && E.QS().items.every(it => it.ar && it.ar.id === "n-radial-nerve"), "Quiz me runs that card's drills");
  const q = document.getElementById("q"); q.value = "regimental badge"; q.dispatchEvent(new Event("input", { bubbles: true })); await sleep(350);
  const hit = document.querySelector('.res[data-argo="n-axillary-nerve"]');
  ok(!!hit, "search finds a card by its details (regimental badge → axillary nerve)");
  hit.click(); await sleep(150);
  ok(location.hash === "#ref-n-upper" && !!document.querySelector("#ar-n-axillary-nerve mark"), "a search result opens the card with the words marked");
  document.getElementById("nav-back").click(); await sleep(150);
  ok(/regimental badge/.test(document.getElementById("view").textContent) && document.getElementById("q").value === "regimental badge", "Back returns to the search"); }
return lines.join("\n");
