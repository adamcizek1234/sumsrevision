// Labelled pictures, run inside WebKit by check-notes.sh on a page with the small made-up set below it. Returns "ok"/"FAIL" lines.
const E = window.__E, lines = [], ok = (cond, msg) => lines.push((cond ? "ok   " : "FAIL ") + msg);
const sleep = ms => new Promise(r => { const t = performance.now(), ch = new MessageChannel(); ch.port1.onmessage = () => performance.now() - t >= ms ? r() : ch.port2.postMessage(0); ch.port2.postMessage(0); });
const $1 = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], click = s => { const e = $1(s); if (!e) throw new Error("no " + s); e.click(); }, answer = t => { $1("#qans").value = t; $1("#qform").requestSubmit(); }, text = s => $1(s).textContent.replace(/\s+/g, " ").trim();
await sleep(300);
const run = async () => {
  const P = E.POOL.filter(it => it.dg), by = id => E.ITEM[id], round = (ids, mode = "spot") => E.startSession({ mode, title: "Test", items: ids.map(by), spec: { k: "retry" }, back: "spot" });
  ok(P.length === 8 && P.every(it => it.sp && it.sep && it.fam === "spot" && it.at !== null) && by("t1").spn === by("t7").spn, "every labelled question is a spotter station, and questions on one label share its pin");
  // Where they turn up.
  const cfg = { ...E.spcfg(), on: "lab", set: "all", pics: "all", names: "off" }, n = c => E.spPool({ ...cfg, ...c }).filter(it => it.dg).map(it => it.id).sort().join(" "); E.setUpto("all");
  ok(n({}) === "t7 t8" && n({ on: "all" }) === "t5 t7 t8" && n({ on: "all", names: "only" }) === "t1 t2 t3 t4 t6", "a round on the lab models takes only the labels whose structure is on one, and naming ones only when asked for");
  ok(n({ on: "all", pics: "lab" }) === "t7 t8" && n({ on: "all", pics: "3d" }) === "" && n({ on: "all", pics: "none" }) === "" && n({ on: "all", pics: "dg" }) === "t5" && n({ on: "all", kinds: ["v"] }) === "t8" && n({ on: "all", regs: ["upper"] }) === "t5", "the picture, type and region filters work on them");
  ok(!E.poolFor({ ...E.qcfg(), scope: "all" }).some(it => it.dg) && !E.poolForG("anat", { ...E.acfg(), fams: ["sa"] }).some(it => it.dg), "they stay out of the medicine quizzes and the written anatomy ones");
  E.setUpto("y1"); ok(n({ on: "all" }) === "t7 t8", "the week limit leaves out a Year 2 week's"); E.setUpto("all");
  // A station.
  round(["t1", "t5"]); await sleep(400);
  ok(text(".qprompt") === "Name the artery labelled “?”." && $$(".spfig .dgc").length === 4 && $$(".spfig .dga").length === 1 && $$(".spfig .dgq").length === 1 && !$1(".spfig .dgo") && !text(".qtag").includes("Test arteries") && !$1(".spfig svg").getAttribute("aria-label").includes("Test arteries"), "a station covers every label, marks the one asked about, and keeps back a title that says the answer");
  ok($1(".spfig image").getAttribute("href").startsWith("data:image/avif") && !$1(".spbox.dgwait") && $1('.spfig [data-spto="whole"]').getAttribute("aria-pressed") === "true", "its picture comes from the page itself in the one-file version, and opens whole");
  click("#q-hint"); await sleep(50); ok(/starts with “S”/.test(text(".hintbox")), "the hint gives the first letter only");
  answer("splenic vein"); await sleep(100); ok(!E.QS().cur.ok, "another label on the picture is wrong, however close");
  ok($$(".spfig .dgo").length === 1 && !$1(".spfig .dga") && $$(".spfig .dgc").length === 3 && text(".qtag").includes("Test arteries") && text(".fb .spans") === "Splenic artery", "the answer lifts only its own cover and shows the title");
  const g = (id, a) => E.spGrade(by(id), a);
  ok(g("t1", "splenic artery") && g("t1", "the splenic") && g("t1", "splenic arteri") && !g("t1", "splenic nerve") && !g("t1", "") && g("t2", "splenic vein") && !g("t2", "splenic artery"), "marking takes the name, a short form and a slip, but not another kind of structure");
  await sleep(200); click("#q-next"); await sleep(400); ok(text(".qprompt") === "Which nerve is at risk here?" && !$1(".spfig .dgc") && text(".qtag").includes("Test wrist"), "a picture with nothing to cover asks its own question"); answer("median"); await sleep(500);
  ok($$(".fb .dgpic img").length === 1 && $1(".fb .dgpic img").src.startsWith("data:image/avif") && E.QS().cur.ok, "the answer comes with its picture, from a file in the web version"); click(".fb .dgpic"); await sleep(150); ok(!!$1("dialog.spzoom[open] image[href^='data:']"), "which opens full screen"); $1("dialog").close();
  round(["t7"]); await sleep(300); ok(text(".qprompt") === "The artery labelled “?” runs along an organ. Which one?", "a label can stand in the middle of a question"); click("#q-hint"); await sleep(50); ok(/label is: Splenic artery/.test(text(".hintbox")), "whose hint is what the label says");
  answer("spleen"); await sleep(100); ok(!E.QS().cur.ok && text(".fb").includes("The label" ) && text(".fb").includes("Splenic artery") && text(".fb").includes("along the top"), "the answer says what the label was, and why"); ok(!g("t8", "superior mesenteric artery") && g("t8", "superior mesenteric vein") && g("t8", "SMV"), "a vein asked for isn't an artery");
  round(["t4"]); await sleep(400); ok($$(".spfig .dgc").length === 1 && $1(".spfig .dga").getAttribute("transform") === "rotate(30 100 100)", "a picture set to cover one label leaves the rest, and a tilted cover stays tilted");
  round(["t6"]); await sleep(700); ok(!!$1(".spbox.dgwait.dgbad"), "a picture that can't load says so");
  // Pictures with written questions.
  const need = Object.keys(window.DIAGRAMS.with)[0], other = Object.keys(window.DIAGRAMS.with)[1];
  round([need], "custom"); await sleep(400); ok($$(".sgfig .dgpic img").length === 1 && $1(".sgfig .dgpic img").src.startsWith("data:image/avif") && !$1(".sgfig .dgpic").getAttribute("aria-label").includes("wrist"), "a written question asked from a picture shows it"); click(".sgfig .dgpic"); await sleep(150); ok(!!$1("dialog.spzoom[open] image[href^='data:']"), "and opens it full screen"); $1("dialog").close();
  answer("x"); await sleep(400); ok($$(".fb .dgpics .dgpic img").length === 1, "its answer has its own picture");
  round([other], "custom"); await sleep(300); ok(!$1(".sgfig") && !$1(".dgpic"), "a picture for the answer waits for it"); answer("x"); await sleep(300); ok($$(".fb .dgpics .dgpic img[src^='data:']").length === 1 && $1(".fb .dgpic").getAttribute("aria-label").includes("Test arteries"), "then comes with its title");
  ok(E.itemText(by("t8")).startsWith("Splenic vein: ") && E.itemText(by("t8")).includes("labelled “?”") && E.qLabel(by("t2"))[1] === "Splenic vein", "lists say what the label is");
  E.goMode("spot"); await sleep(50); if (!$1("[data-sppics]")) click("[data-bfil]"); await sleep(50); ok($$("[data-sppics]").map(b => b.textContent).join().includes("Diagrams"), "the spotter's picture filter has Diagrams");
};
try { await run(); } catch (e) { lines.push("ERROR " + e.message + " " + (e.stack || "").split("\n")[0]); }
return lines.join("\n");
