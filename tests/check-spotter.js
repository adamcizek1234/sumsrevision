// Anatomy spotter checks, run inside WebKit by check-notes.sh, next to check-notes.js. Returns "ok"/"FAIL" lines.
const E = window.__E, lines = [], late = ms => new Promise(r => setTimeout(r, ms));
// The window is off screen, so WebKit runs its timers only once a second. This wait doesn't use one; the app's own exam
// clock does, so checks on that wait over a second.
const sleep = ms => new Promise(r => { const t = performance.now(), ch = new MessageChannel(); ch.port1.onmessage = () => performance.now() - t >= ms ? r() : ch.port2.postMessage(0); ch.port2.postMessage(0); });
const ok = (cond, msg) => lines.push((cond ? "ok   " : "FAIL ") + msg);
await sleep(300);
const run = async () => {
// Anatomy spotter: the builder; a practice station (picture and pin, hint, the name and outline after answering); exam
// mode (its own clock, no hints or marks until the end, time running out keeps what was typed); the round survives a reload.
{ const $1 = s => document.querySelector(s), click = s => { const e = $1(s); if (!e) throw new Error("no " + s); e.click(); }, answer = t => { $1("#qans").value = t; $1("#qform").requestSubmit(); };
  E.goMode("spot"); await sleep(100);
  ok(document.querySelectorAll("[data-spreg]").length === 7 && !!$1("#sp-start") && /CC BY-SA/.test($1(".foot-note").textContent), "the spotter builder shows seven regions and the credits for the models");
  click('[data-spn="10"]'); click('[data-sphow="practice"]'); if (!$1('[data-sppics]')) click('[data-bfil]'); await sleep(50); click('[data-sppics="3d"]'); click('[data-spask="write"]'); click('[data-spreg="upper"]'); await sleep(50); click("#sp-start"); await sleep(150);
  let c = E.QS().cur;
  const im = $1(".spfig .spnear"), pic = new Image(); pic.src = im.getAttribute("href"); await pic.decode().catch(() => {});
  ok(E.QS().queue.length === 9 && c.it.reg === "upper" && !!$1(".spfig .sptip") && !$1(".spout") && !$1("#view").textContent.includes("Pinned structure"), "a practice station shows the pinned picture without naming it");
  const vw = +im.getAttribute("width"), vb = s => $1(s).getAttribute("viewBox").split(" ").map(Number), on = s => $1(s).getAttribute("aria-pressed") === "true";
  ok(on('[data-spto="near"]') && Math.abs(vb(".spfig .spsvg")[2] - vw) < 1 && $1(".sploc.on") && +im.style.opacity === 1 && getComputedStyle($1(".spfig .spbox")).touchAction === "pan-y", "a station on a 3D model opens on the close-up, with the small map of the whole limb, and a finger can still scroll the page");
  click('[data-spto="whole"]'); await sleep(800); const W0 = vb(".spfig .spsvg");
  const farIm = $1(".spfig .spsvg image"), farPic = new Image(); farPic.src = farIm.getAttribute("href"); await farPic.decode().catch(() => {});
  ok(farIm !== im && farPic.naturalWidth > 600 && W0[2] > vw * 1.15 && on('[data-spto="whole"]') && !$1(".sploc.on"), "Whole shows the whole limb");
  click('[data-spto="near"]'); await sleep(800); ok(Math.abs(vb(".spfig .spsvg")[2] - vw) < 1 && on('[data-spto="near"]') && $1(".spbox.zoomed") && !!$1(".sploc") && +im.style.opacity === 1, "Close-up zooms to the sharp picture");
  const tip = () => { const r = $1(".spfig .sptip").getBoundingClientRect(), f = $1(".spfig .spsvg").getBoundingClientRect(); return [(r.left + r.width / 2 - f.left) / f.width, (r.top + r.height / 2 - f.top) / f.height, r.width]; }, near = tip();
  click('[data-spto="in"]'); await sleep(800); const n1 = vb(".spfig .spsvg"); ok(n1[2] < vw * .65 && tip().slice(0, 2).every(z => z > 0 && z < 1), "plus zooms in further and keeps the pin in view");
  for (let i = 0; i < 6; i++) { if ($1('[data-spto="in"]').disabled) break; click('[data-spto="in"]'); await sleep(620); } ok(Math.abs(vb(".spfig .spsvg")[2] - vw / 5) < 1 && $1('[data-spto="in"]').disabled, "zooming stops at five times the close-up");
  const drag = (x0, y0, x1, y1) => { const b = $1(".spfig .spbox"), ev = (t, x, y) => b.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, clientX: x, clientY: y, button: 0 })); const cap = b.setPointerCapture; b.setPointerCapture = () => {}; ev("pointerdown", x0, y0); ev("pointermove", (x0 + x1) / 2, (y0 + y1) / 2); ev("pointermove", x1, y1); ev("pointerup", x1, y1); b.dispatchEvent(new MouseEvent("click", { bubbles: true })); b.setPointerCapture = cap; };
  const b0 = vb(".spfig .spsvg"); drag(100, 100, 60, 130); await sleep(700); const b1 = vb(".spfig .spsvg"); ok(b1[0] > b0[0] && b1[1] < b0[1] && Math.abs(b1[2] - b0[2]) < .1, "dragging moves the picture without zooming it");
  click('[data-spto="near"]'); await sleep(800); ok(Math.abs(tip()[2] - near[2]) < .5, "the pin keeps its size");
  $1(".spfig .spbox").click(); await sleep(800); ok(vb(".spfig .spsvg").every((z, i) => Math.abs(z - W0[i]) < .1) && on('[data-spto="whole"]'), "a tap goes back to the whole limb"); $1(".spfig .spbox").click(); await sleep(800); ok(on('[data-spto="near"]'), "and another tap to the close-up");
  $1("#qans").value = "typing"; ok(on('[data-spto="near"]') && $1("#qans").value === "typing", "zooming leaves what's typed alone"); $1("#qans").value = "";
  ok(pic.naturalWidth === Math.round(vw * 1.5), `the picture opens in this browser engine (${pic.naturalWidth} px wide, drawn at ${vw})`);
  click("#q-hint"); await sleep(50); ok($1(".hintbox").textContent.includes(c.it.what), "the hint names the pinned structure");
  answer(c.it.model); await sleep(100);
  ok(c.ok && $1(".spwhat").textContent.includes(c.it.what) && $1(".spfig svg").getAttribute("aria-label").includes(c.it.sp[1]), "after answering, the structure is named");
  const wt = s => +getComputedStyle($1(s)).fontWeight; ok($1(".fb .spans").textContent === c.it.model && wt(".fb .spans") === 600 && wt(".spwhat") === 400 && !$1(".spwhat b"), "the answer is in bold and the pinned structure isn't");
  ok(on('[data-spto="near"]'), "and the picture stays where it was");
  click("[data-spzoom]"); await sleep(100); ok(!!$1("dialog.spzoom[open] .spclose") && Math.abs($1("dialog .spsvg").getBoundingClientRect().height + $1("dialog .spbar").getBoundingClientRect().height - innerHeight) < 2, "the picture opens full screen and fills it"); click('dialog [data-spto="whole"]'); await sleep(800); ok($1('dialog [data-spto="whole"]').getAttribute("aria-pressed") === "true" && on('.spfig [data-spto="near"]'), "with its own zoom"); click(".spclose"); await sleep(100); ok(!$1("dialog.spzoom"), "and closes");
  click("#q-next"); await sleep(150); ok(on('[data-spto="near"]'), "the next station opens on its close-up"); ok($1(".spfig .spg").getBoundingClientRect().top >= 0 && tip().slice(0, 2).every(z => z > 0 && z < 1), "with its pin on screen");
  E.goMode("spot"); await sleep(50); click('[data-sphow="exam"]'); click('[data-spsecs="45"]'); click('[data-spreg="upper"]'); await sleep(50); click("#sp-start"); await sleep(150);
  const S = E.QS(); c = S.cur;
  ok(S.exam === 45 && !$1("#q-hint") && !$1("#q-snooze") && /0:4[45]/.test($1("#qsecs").textContent), "exam mode has a clock for each station and no hints");
  answer(c.it.model); await sleep(100);
  ok(c.ok && S.cur !== c && !$1(".fb") && !$1("#q-prev"), "an exam answer moves straight on without marking");
  const saved = E.restoreSession(JSON.parse(JSON.stringify(E.snapSession(S)))); ok(saved.exam === 45 && saved.left > 0 && saved.past.length === 1 && saved.cur.it.id === S.cur.it.id, "a saved exam comes back at the same station with its clock");
  c = S.cur; $1("#qans").value = c.it.model; S.left = 0.2; await sleep(1300);
  ok(c.answered && c.ok && S.cur !== c && S.left > 43, "when time runs out, what was typed is marked and the next station starts");
  c = S.cur; S.left = 0.2; await sleep(1300); ok(c.answered && c.skipped && !c.ok, "an empty station counts as not answered");
  const left0 = S.left; document.querySelector('.years [data-year="anat"]').click(); await sleep(500); ok(Math.abs(S.left - left0) < 0.35, "the clock stops while another page is open");
  E.goMode("home"); await sleep(50); click("#q-resume"); await sleep(50);
  for (let i = 0; i < 12 && $1("#q-skip"); i++) { click("#q-skip"); await sleep(20); }
  ok(S.done && /2 of 10 stations right/.test($1("#view h2").textContent) && /20%/.test($1("#view").textContent) && document.querySelectorAll(".miss .spwas").length === 8, "the results give the score and name what was pinned at each missed station");
  click("#q-review"); await sleep(50); ok(!!$1(".fb") && !!$1(".spfig") && !!$1("#q-fwd"), "every station can be looked back at with its answer");
  // The year mix: a slider that updates the page as it moves.
  E.goMode("spot"); await sleep(50); click('[data-sphow="practice"]'); click('[data-spn="20"]'); await sleep(50);
  const slide = v => { const r = $1("#sp-mix"); r.value = v; r.dispatchEvent(new Event("input", { bubbles: true })); }, say = () => $1(".spmix").textContent.replace(/\s+/g, " ").trim() + " / " + $1("#sp-mixn").textContent;
  const r0 = $1("#sp-mix"); slide(30); ok($1("#sp-mix") === r0 && /^Year 1 30% ?Year 2 70% \/ 6 from Year 1 and 14 from Year 2\.$/.test(say()) && E.spcfg().mix === 30, `dragging the year mix says what the round will hold (${say()})`);
  slide(0); ok(/Year 1 0% ?Year 2 100% \/ Year 2 LOs only\./.test(say()), "all the way over is one year only"); slide(30); r0.focus(); r0.dispatchEvent(new Event("change", { bubbles: true })); await sleep(50); ok($1("#sp-mix").value === "30" && $1("#sp-mix") !== r0 && document.activeElement === $1("#sp-mix") && /^Start 20 stations/.test($1("#sp-start").textContent), "letting go redraws the page and keeps the slider selected");
  click("#sp-start"); await sleep(150); { const Y = [E.QS().cur.it, ...E.QS().queue]; ok(Y.length === 20 && Y.filter(it => it.lvl === 1).length === 6, "and the round holds 6 from Year 1 and 14 from Year 2"); }
  E.goMode("spot"); await sleep(50); slide(50); click('[data-spn="10"]'); await sleep(50);
  // A lab photo: one picture, whole at first, and its close-up is the part round the pin.
  E.goMode("spot"); await sleep(50); click('[data-sphow="practice"]'); click('[data-sppics="lab"]'); click('[data-spreg="upper"]'); await sleep(50); click("#sp-start"); await sleep(150);
  for (let i = 0; i < 40 && !/^ph/.test(E.QS().cur.it.sp[0]); i++) { E.goMode("spot"); await sleep(30); click("#sp-start"); await sleep(100); }   // the filter also has labelled photos of the lab's models
  const lab = $1(".spfig .spsvg image"), labPic = new Image(); labPic.src = lab.getAttribute("href"); await labPic.decode().catch(() => {});
  const L0 = vb(".spfig .spsvg"), box = $1(".spfig .spbox"), seen = () => { const t = tip(); return t[0] > 0 && t[0] < 1 && t[1] > 0 && t[1] < 1; };
  ok(/^ph/.test(E.QS().cur.it.sp[0]) && labPic.naturalWidth > 500 && L0[2] >= +lab.getAttribute("width") - 1 && on('[data-spto="whole"]') && seen(), "a lab photo opens whole, with a pin on it");
  click('[data-spto="near"]'); await sleep(800); const L1 = vb(".spfig .spsvg"); ok(L1[2] < L0[2] * .75 && on('[data-spto="near"]') && seen(), "its close-up zooms in on the pin");
  click('[data-spto="in"]'); await sleep(800); ok(vb(".spfig .spsvg")[2] < L1[2] * .8 && seen(), "and plus zooms in further, like the models"); click('[data-spto="whole"]'); await sleep(800); ok(Math.abs(vb(".spfig .spsvg")[2] - L0[2]) < 1, "and Whole goes back");
  // Order questions: tap the steps into place.
  E.goMode("spotorder"); await sleep(80); ok(on('[data-spask="order"]') && document.querySelectorAll("[data-spok]").length === 6, "Put in order opens the spotter with its own choices");
  { const u = $1('[data-upto="spot"]'); u.value = "all"; u.dispatchEvent(new Event("change", { bubbles: true })); await sleep(50); }  // the whole course, so there are enough stations
  click('[data-sppics="all"]'); click('[data-spok="art"]'); await sleep(50); click("#sp-start"); await sleep(150);
  const tap = i => click(`[data-step="${i}"]`), Q = E.QS(); c = Q.cur;
  ok(c.q.kind === "order" && c.it.ok === "art" && !!$1(".spfig .sptip") && $1("#q-check").disabled && !$1("#view").textContent.includes("Pinned structure"), "an order station shows its picture and the mixed-up steps");
  click('[data-spto="near"]'); await sleep(800); const Z = vb(".spfig .spsvg"), node = $1(".spfig .spsvg image");
  for (let i = 0; i < c.q.steps.length; i++) { tap(i); await sleep(20); }
  ok($1(".spfig .spsvg image") === node && vb(".spfig .spsvg").every((z, i) => Math.abs(z - Z[i]) < .1) && !$1("#q-check").disabled, "tapping steps leaves the picture alone, zoom included");
  click("#q-check"); await sleep(100); ok(c.ok && $1(".spwhat").textContent.includes(c.it.what) && !!$1(".fb .why") && document.querySelectorAll(".ladder li.ok").length === c.q.steps.length, "the right order is marked right, and the pin named");
  ok(wt(".ladder li b") >= 600 && document.querySelectorAll(".ladder li b").length === c.q.steps.length && wt(".spwhat") === 400, "its steps are in bold and the pinned structure isn't");
  await sleep(300); click("#q-next"); await sleep(100); c = Q.cur; tap(1); await sleep(20); tap(0); await sleep(20); for (let i = 2; i < c.q.steps.length; i++) { tap(i); await sleep(20); }
  click("#q-check"); await sleep(100); ok(!c.ok && document.querySelectorAll(".ladder li.bad").length === 2 && /you put:/.test($1(".ladder").textContent), "two steps the wrong way round is marked wrong, and shows which");
  await sleep(300); click("#q-next"); await sleep(100); c = Q.cur; click("#q-hint"); await sleep(50); ok(c.placed.length === 1 && c.placed[0] === 0 && $1(".hintbox").textContent.includes(c.it.what), "the hint places the first step and names the pin");
  click("#q-skip"); await sleep(100); ok(!c.ok && c.skipped && /left this one out/.test($1(".ladder").textContent) && !/undefined/.test($1("#view").textContent), "Don't know shows the right order");
  E.goMode("spot"); await sleep(50); click('[data-sphow="exam"]'); await sleep(50); click("#sp-start"); await sleep(150); const X = E.QS(); c = X.cur;
  ok(X.exam === 45 && c.q.kind === "order" && !$1("#q-hint") && /Next station/.test($1("#q-check").textContent), "order questions work in an exam too, if you pick them");
  for (let i = 0; i < c.q.steps.length; i++) { tap(i); await sleep(20); } X.left = 0.2; await sleep(1300); ok(c.answered && c.ok && X.cur !== c, "when time runs out, a finished order still counts");
  c = X.cur; tap(0); X.left = 0.2; await sleep(1300); ok(c.answered && !c.ok && c.skipped, "and an unfinished one doesn't"); click("#q-end"); await sleep(50); }
};
// If it stops or takes too long, say how far it got.
await Promise.race([run().catch(e => lines.push("ERROR " + e)), late(55000).then(() => lines.push("timeout after the last line"))]);
return lines.join("\n");
