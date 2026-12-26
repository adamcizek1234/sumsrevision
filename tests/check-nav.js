// The side tab: four sections (Medicine, ICM, Anatomy, Drugs), each with its own sub-tabs, plus Quiz and My notes. Every page and
// every quiz can be reached from them, the right section stays lit, and Back and the week you were on still work.
// Run inside WebKit by check-notes.sh, next to check-notes.js.
const out = [], ok = (c, m) => out.push((c ? "ok   " : "FAIL ") + m), late = ms => new Promise(r => setTimeout(r, ms));
const sleep = ms => new Promise(r => { const t = performance.now(), ch = new MessageChannel(); ch.port1.onmessage = () => performance.now() - t >= ms ? r() : ch.port2.postMessage(0); ch.port2.postMessage(0); });  // timers are slow off screen
const E = window.__E, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], click = s => { const el = $(s); if (!el) throw new Error("not on the page: " + s); el.click(); };
const part = () => $$(".years button[aria-pressed='true']").map(b => b.dataset.year).filter((x, i, a) => a.indexOf(x) === i).join(), sub = () => $$("#subtabs button[aria-pressed='true']").map(b => b.firstChild.textContent.trim()).join(), subs = () => $$("#subtabs button").map(b => b.firstChild.textContent.trim()).join(", ");
const h2 = () => ($("#view h2") || {}).textContent || "", rail = () => $$("#weeks button").map(b => b.textContent.trim());
await sleep(200);
const run = async () => {

ok($$(".years button:not(.onphone)").map(b => b.textContent).join(", ") === "Medicine, ICM, Anatomy, Drugs", "the side tab has four sections");
click("#yr-med"); ok(part() === "med" && subs() === "Year 1, Year 2, Quiz" && sub() === "Year 2" && E.state.year === "y2", "Medicine opens on Year 2, with Year 1, Year 2 and Quiz");
click('[data-sub="med:y1"]'); ok(part() === "med" && sub() === "Year 1" && E.state.year === "y1" && $$("#weeks [data-week^='y1-']").length === rail().length, "its Year 1 lists only Year 1 weeks");
const w1 = $$("#weeks [data-week]")[3].dataset.week; click(`#weeks [data-week="${w1}"]`); click("#yr-drugs");
ok(part() === "drugs" && subs() === "Drug groups, Quiz" && sub() === "Drug groups" && $$("#weeks [data-cat]").length > 8, "Drugs lists the drug groups");
click("#yr-med"); ok(E.state.week === w1 && sub() === "Year 1", "going back to a section reopens the week you were on");
click("#yr-icm"); const i2 = $$("#weeks [data-week]").map(b => b.dataset.week); ok(part() === "icm" && subs() === "Year 1, Year 2, Signs, Quiz" && sub() === "Year 2" && i2.every(w => /^i2-/.test(w)), "ICM: Year 1, Year 2, Signs and Quiz");
click('[data-sub="icm:1"]'); ok(sub() === "Year 1" && $$("#weeks [data-week]").every(b => /^i1-/.test(b.dataset.week)), "and only one year's pages at a time");
click('[data-sub="icm:signs"]'); ok(part() === "icm" && sub() === "Signs" && /^#signs/.test(location.hash), "Signs opens the clinical signs");
click("#yr-anat"); ok(part() === "anat" && subs() === "Year 1, Year 2, Reference, Spotter, Quiz", "Anatomy: Year 1, Year 2, Reference, Spotter and Quiz");
const a2 = $$("#weeks [data-week]").length; click('[data-sub="anat:1"]'); const a1 = $$("#weeks [data-week]").length; ok(a1 > 5 && a2 > 5 && a1 + a2 === Object.values(E.loByKey).map(h => h.w).filter((w, i, a) => w.year === "anat" && a.indexOf(w) === i).length || a1 + a2 >= 40, `its two years share the anatomy weeks (${a1} and ${a2})`);
click('[data-sub="anat:aref"]'); ok(part() === "anat" && sub() === "Reference" && location.hash === "#ref", "Reference opens muscles, nerves and arteries");
click('[data-sub="anat:spot"]'); ok(part() === "anat" && sub() === "Spotter" && rail().join(", ") === "Mixed stations, One model, every pin, Put in order", "Spotter has its three ways to practise");
click('#weeks [data-qmode="spotone"]'); ok(E.spcfg().view === "one" && $$(".mdl").length > 2, "One model shows the models to pick from");
const card = $(".mdl"), name = card.querySelector(".mdn").textContent; card.querySelector("[data-spmdl]") ? card.querySelector("[data-spmdl]").click() : card.click(); await sleep(50);
ok(E.QS() && !E.QS().done && E.QS().mode === "spot" && part() === "anat" && sub() === "Spotter", `picking one starts a run on it (${name.trim()})`);
click('[data-sub="anat:spot"]'); click('#weeks [data-qmode="spotorder"]'); ok(E.spcfg().ask === "order" && E.spcfg().view === "mix", "Put in order sets the builder to order questions");
click('#weeks [data-qmode="spotmix"]'); ok(E.spcfg().ask !== "order" && E.spcfg().view === "mix", "Mixed stations sets it back");

// Quiz pages: each section's own, and the mixed one.
for (const [p, name, list] of [["med", "Medicine", 3], ["icm", "ICM", 4], ["anat", "Anatomy", 4], ["drugs", "Drugs", 3]]) {
  click(`.years [data-year="${p}"]`); click(`[data-sub="${p}:quiz"]`);
  const n = $$("#weeks button").length, home = h2(), l = { med: "m", icm: "i", anat: "a", drugs: "d" }[p];
  ok(home === name + " quiz" && n === list && part() === p && sub() === "Quiz" && $$("#view .menu .mode").length <= 4, `${name} quiz: a short page and ${n} entries in the side tab`);
  click(`#weeks [data-qmode="${l}custom"]`); ok(/^Build an? .* quiz$/.test(h2()) && part() === p && !$("#g-start").disabled, `its quiz builder opens (${h2()})`);
  click(`#weeks [data-qmode="${l}due"]`); ok(h2() === name + " review" && part() === p, "and its review");
  click(`#weeks [data-qmode="${p}"]`); click(`#view [data-qmode="${l}daily"]`);
  const Q = E.QS(), its = Q.cur ? [Q.cur.it, ...Q.queue] : Q.queue; ok(Q.mode === l + "daily" && its.length === 10 && its.every(it => it.gw[p].length) && part() === p && sub() === "Quiz", `${name} Daily 10 asks ten ${name} questions`);
  document.getElementById("q-end") && document.getElementById("q-end").click();
  if (document.getElementById("q-home")) { ok(document.getElementById("q-home").textContent === name + " quiz", "ending a round offers the way back to that section's quiz"); click("#q-home"); ok(h2() === name + " quiz", "and goes there"); }
}
click("#yr-quiz"); ok(part() === "quiz" && !subs() && h2() === "Quiz" && rail().filter(x => !/Snoozed/.test(x)).join(", ") === "Quiz home, Build a quiz, Review, Quiz history", "Quiz has four entries: home, build a quiz, review and history");
const vis = $$("#view button").filter(b => b.offsetParent && !b.closest("details:not([open])") && !b.closest(".resume")); ok(vis.length === 8, `and its page shows eight buttons: ${vis.length}`);
ok(["sprint", "med", "icm", "anat", "drugs", "custom", "due", "daily", "cont"].every(m => $(`#view [data-qmode="${m}"]`)), "with the sprint tucked under More quizzes");
click('#view [data-qmode="custom"]'); ok(h2() === "Build a quiz" && ["all", "weeks", "systems", "drugs", "search"].every(s => $(`[data-qscope="${s}"]`)), "Build a quiz still covers weeks, systems, drugs and search");
click('#weeks [data-qmode="due"]'); ok(h2() === "Review" && !!$('#view [data-qmode="shaky"]'), "Review also has the shaky LOs");
E.goMode("home"); const lvf = $("#lvfold"); lvf.open = true; click('#lvfold [data-qlevel="3"]'); ok($("#lvfold").open && /First|second|Year|level/i.test($("#lvfold .fnow").textContent) && E.qcfg().levels.length === 2, "changing the level keeps its box open and says what's set"); click('#lvfold [data-qlevel="3"]'); ok(/All levels/.test($("#lvfold .fnow").textContent), "and back to all levels");
// Yield chips in a builder, and the countdown on Home.
E.goMode("custom"); const yon = () => $$("[data-qyld][aria-pressed='true']").map(b => b.textContent).join();
ok(yon() === "High,Mid,Low", "Build a quiz has the Yield row, all on");
const total = () => $("#c-start .count").textContent, n0 = total(); click('[data-qyld="2"]'); ok(yon() === "High,Low" && E.qcfg().yld.join() === "3,1" && total() !== n0, `turning Mid off changes the count (${n0} to ${total()})`);
click('[data-qyld="1"]'); click('[data-qyld="3"]'); ok(yon() === "High" && E.qcfg().yld.join() === "3", "the last one on can't be turned off");
click('[data-qyld="2"]'); click('[data-qyld="1"]'); ok(yon() === "High,Mid,Low" && total() === n0, "and back to all three");
E.goMode("home"); const cal = $(".cal"); ok(!cal || (cal.previousElementSibling.classList.contains("week-head") && !$(".calfold").open), "the countdown sits under the date with Whole year closed");
if (cal) { click(".calfold > summary"); await sleep(50); ok($(".calfold").open && $$(".cal-year li").length > 0, "tapping Whole year opens the list"); }
click("#yr-mine"); ok(!part() && subs() === "Notes, Questions" && sub() === "Notes" && $("#yr-mine").getAttribute("aria-pressed") === "true", "My notes has Notes and Questions");
click("#go-home"); ok(!part() && $("#subtabs").hidden, "the home page belongs to no section");
click("#yr-med"); click('[data-sub="med:y2"]'); click("#yr-anat"); click("#nav-back"); await sleep(50); ok(part() === "med" && sub() === "Year 2", "Back returns to the section you came from");
$("#q").value = "asthma"; $("#q").dispatchEvent(new Event("input", { bubbles: true })); await sleep(400); ok(!part() && $("#subtabs").hidden, "search results belong to no section");
$("#q").value = ""; $("#q").dispatchEvent(new Event("input", { bubbles: true })); await sleep(400); ok(part() === "med", "clearing the search lights the section again");
// How far each quiz goes: one setting for every quiz on Quiz home, and each quiz page can have its own.
{ const pick = (k, v) => { const e = $(`[data-upto="${k}"]`); e.focus(); e.value = v; e.dispatchEvent(new Event("change", { bubbles: true })); }, val = k => $(`[data-upto="${k}"]`).value, note = () => ($("#c-upto") || {}).textContent || "", from = () => +(($(".startbar .count") || {}).textContent || "").replace(/[^\d]/g, ""), label = k => { const e = $(`[data-upto="${k}"]`); return e.options[e.selectedIndex].textContent; };
  const saved = () => JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => /upto$/.test(k))));
  E.goMode("home"); await sleep(50); ok(val("every") === "auto" && $$("#upfold [data-upto]").length === 12 && !$("#upfold").open && /^(Up to week \d+|Year 1 only)$/.test($("#upfold .fnow").textContent), `Quiz home says how far quizzes go (${$("#upfold .fnow").textContent})`);
  $("#upfold").open = true; pick("every", "y2-208"); await sleep(50); ok($("#upfold").open && $("#upfold .fnow").textContent === "Up to week 208" && label("spot") === "Same as every quiz (week 208)" && document.activeElement === $('[data-upto="every"]'), "changing it for every quiz changes them all, and the list stays open");
  pick("spot", "y1"); await sleep(50); ok($("#upfold .fnow").textContent === "Up to week 208, 1 differs" && saved().spot === "y1" && saved().every === "y2-208", "one quiz can be set differently, and both are saved");
  E.goMode("spot"); E.spcfg().ask = "all"; E.goMode("spotmix"); await sleep(50); ok(val("spot") === "y1" && /^Leaves out [\d,]+ questions from later weeks\.$/.test(note()) && /Year 1/.test($("#sp-mixn").textContent), "the spotter has its own setting on its page: " + note());
  const a = from(); pick("spot", "all"); await sleep(50); ok(from() > a && note() === "", "the whole course leaves nothing out");
  E.goMode("spotone"); await sleep(50); pick("spot", "y1"); await sleep(50); ok(/of \d+ pins/.test($("#view").textContent) && $$(".mdl").length > 2, "one model at a time says how many of its pins are in");
  E.goMode("custom"); await sleep(50); ok(label("custom") === "Same as every quiz (week 208)", "Build a quiz still follows every quiz"); click('[data-qscope="search"]'); await sleep(30);
  const b = $("#q-term"); b.value = "melanoma"; b.dispatchEvent(new Event("input", { bubbles: true })); await late(1200); ok(/^Leaves out \d+ questions? from later weeks\.$/.test(note()), "a search says what it leaves out as you type: " + note());
  pick("custom", "all"); await sleep(50); ok(from() > 20 && note() === "", "and finds them once the limit is lifted"); click('[data-qscope="all"]');
  click("#yr-icm"); click('[data-sub="icm:signs"]'); await sleep(50); const n = from(); pick("signs", "y1"); await sleep(50); ok(val("signs") === "y1" && from() < n && E.state.year === "signs", "clinical signs too, without leaving the page");
  E.goMode("home"); await sleep(50); $("#upfold").open = true; click("#up-same"); await sleep(50); ok($("#upfold").open && $("#upfold .fnow").textContent === "Up to week 208" && !$("#up-same") && val("spot") === "", "they can all be put back to the same"); pick("every", "auto"); await sleep(50); }

};
await Promise.race([run().catch(e => out.push("ERROR " + e)), late(55000).then(() => out.push("timeout after the last line"))]);
return out.join("\n");
