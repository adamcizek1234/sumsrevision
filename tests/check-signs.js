// Clinical signs and nerve quick-fire checks, run inside WebKit by check-notes.sh. Returns "ok"/"FAIL" lines.
const E = window.__E, lines = [], late = ms => new Promise(r => setTimeout(r, ms));
// The window is off screen, so WebKit runs its timers only once a second. This wait doesn't use one; the app's own exam
// clock does, so checks on that wait over a second.
const sleep = ms => new Promise(r => { const t = performance.now(), ch = new MessageChannel(); ch.port1.onmessage = () => performance.now() - t >= ms ? r() : ch.port2.postMessage(0); ch.port2.postMessage(0); });
const ok = (cond, msg) => lines.push((cond ? "ok   " : "FAIL ") + msg);
await sleep(300);
const run = async () => {
// Clinical signs and nerve quick-fire on screen: every picture opens, and a round of each runs from start to finish.
  const $1 = s => document.querySelector(s), $a = s => [...document.querySelectorAll(s)], click = s => { const e = $1(s); if (!e) throw new Error("no " + s); e.click(); }, answer = t => { $1("#qans").value = t; $1("#qform").requestSubmit(); };
  E.goMode("signs"); await sleep(50);
  ok($a(".sghub .sgsec").length === 7 && location.hash === "#signs", "the signs page lists seven systems");
  const photos = new Map(), bad = []; let cards = 0;
  for (const id of $a(".sghub .sgsec").map(b => b.dataset.sgsec)) {
    click(`.weeks [data-sgsec="${id}"]`);
    for (const c of $a(".sgcard")) { cards++; const im = c.querySelector("svg image"), sv = c.querySelector("svg"); if (im) photos.set(im.getAttribute("href"), c.id); if (sv && !(sv.getBoundingClientRect().height > 20)) bad.push(c.id); if (!/Year [12]/.test(c.querySelector(".ex").textContent)) bad.push(c.id + " year"); }
  }
  ok(cards === 166 && !bad.length, `all ${cards} cards show a year, and their pictures have a size${bad.length ? ": " + bad.slice(0, 5) : ""}`);
  const lost = []; await Promise.all([...photos].map(async ([h, id]) => { const p = new Image(); p.src = h; await p.decode().catch(() => {}); if (!p.naturalWidth) lost.push(id); }));
  ok(photos.size === 64 && !lost.length, `all ${photos.size} photos open in this browser engine${lost.length ? ": not " + lost : ""}`);
  click('.weeks [data-sgsec="eye"]'); click("#sg-hide"); await sleep(50); ok(!$1(".sgcard h4") && $a(".sgshow").length === 41, "Self-test hides the names"); click("[data-sgshow]"); ok($a(".sgcard h4").length === 1, "and a tap shows one"); click("#sg-hide");
  click('[data-sgquiz="f-bitemporal"]'); await sleep(50); let c = E.QS().cur;
  ok(E.QS().queue.length === 2 && !!$1(".qcard.sign .sgpic svg") && $1(".qtag .lvl").textContent === "Year 1" && !/bitemporal/i.test($1(".sgpic").getAttribute("aria-label")), "a sign quiz shows the picture and the year, not the name");
  answer(c.it.model); await sleep(50); ok(c.ok, "and marks the answer");
  E.goMode("quick"); await sleep(50); click('[data-qkhow="fire"]'); click('[data-qkn="10"]'); click("#qk-start"); await sleep(50); c = E.QS().cur;
  ok(E.QS().queue.length === 9 && /^Year [12]$/.test($1(".qtag .lvl").textContent), "a quick-fire round of ten starts, with the year on the question");
  answer(c.it.model); await sleep(50); ok(c.ok && E.QS().cur !== c && $1(".qflash").textContent.includes("Right"), "a right answer goes straight on, and shows under the next question");
  c = E.QS().cur; answer("zebra"); await sleep(50); ok(!c.ok && E.QS().cur === c && !!$1(".fb .why"), "a wrong one stops to explain"); click("#q-next"); await sleep(50); ok(!$1(".qflash") && E.QS().queue.some(x => (x.it || x) === c.it), "and comes back later in the round");
  E.goMode("quick"); await sleep(50); click('[data-qkhow="race"]'); click("#qk-start"); await sleep(50); c = E.QS().cur; answer("zebra"); await sleep(50);
  ok(E.QS().timed === 60 && $1(".fb.no .model").textContent.length > 1, "against the clock, a wrong answer shows the right one briefly"); await sleep(3500); ok(E.QS().cur !== c && !!$1("#qans"), "then goes on by itself");
};
// If it stops or takes too long, say how far it got.
await Promise.race([run().catch(e => lines.push("ERROR " + e)), late(55000).then(() => lines.push("timeout after the last line"))]);
return lines.join("\n");
