// Picking organs, areas and exact structures in the spotter builder, and the backup on the Progress page.
// Run inside WebKit by check-notes.sh, next to check-notes.js.
const E = window.__E, out = [], ok = (c, m) => out.push((c ? "ok   " : "FAIL ") + m), late = ms => new Promise(r => setTimeout(r, ms));
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], click = s => { const el = $(s); if (!el) throw new Error("not on the page: " + s); el.click(); };
const sleep = ms => new Promise(r => { const t = performance.now(), ch = new MessageChannel(); ch.port1.onmessage = () => performance.now() - t >= ms ? r() : ch.port2.postMessage(0); ch.port2.postMessage(0); });  // timers are slow off screen
const text = s => ($(s) ? $(s).textContent : "").replace(/\s+/g, " ").trim(), n = () => +(/from (?:the )?([\d,]+)/.exec(text("#view .bsum, #view .startbar, #view")) || [])[1]?.replace(",", "");
await sleep(300);
const run = async () => {
E.goMode("spot"); await sleep(50);
ok($$("[data-spreg]").length === 7 && !$("[data-sparea]"), "the builder starts with the seven regions only");
click('[data-spreg="thorax"]'); await sleep(30); const areas = $$("[data-sparea]").map(b => b.querySelector(".nm").textContent);
ok(areas.length === E.SPA.filter(a => a.reg === "thorax").length && areas[0] === "Heart" && !$("[data-spstr]") && $$("[data-sparea] .ct").every(x => /^(\d+\/\d+|0)$/.test(x.textContent)), `picking a region lists its areas, each with how many you've got right (${areas.join(", ")})`);
const whole = $("#sp-start").textContent; click('[data-sparea="heart"]'); await sleep(30);
ok($('[data-sparea="heart"]').getAttribute("aria-pressed") === "true" && !!$('[data-pgo="sps-heart"]') && !$("[data-spstr]") && /Heart/.test(text("#view")), "picking an area offers its exact structures, folded away");
click('[data-pgo="sps-heart"]'); await sleep(30); const strs = $$("[data-spstr]").map(b => b.querySelector(".nm").textContent); ok(strs.length > 15 && strs.includes("Mitral valve") && new Set(strs).size === strs.length, `which open into a list (${strs.length} in the heart)`);
click('[data-spstr="heart:Mitral valve"]'); await sleep(30); const ct = +$('[data-spstr="heart:Mitral valve"] .ct').textContent.split("/")[1];
click('[data-spn="10"]'); await sleep(30); click("#sp-start"); await sleep(100); const its = [E.QS().cur.it, ...E.QS().queue]; ok(its.length === Math.min(10, ct) && its.every(it => (it.it || it).st === "Mitral valve") && /mitral valve/i.test(E.QS().title), `a round on one structure holds only that (${its.length} of ${ct}, “${E.QS().title}”)`);
E.goMode("spot"); await sleep(50); click('[data-spreg="lower"]'); click('[data-sparea="knee"]'); await sleep(30); click("#sp-start"); await sleep(100);
{ const q = [E.QS().cur.it, ...E.QS().queue]; ok(q.every(it => it.st === "Mitral valve" || it.at.includes("knee")) && E.QS().title === "Anatomy spotter: knee and popliteal fossa, mitral valve", `areas from two regions mix (${E.QS().title})`); }
E.goMode("spot"); await sleep(50); click('[data-spareanone="thorax"]'); await sleep(30); ok(!E.spcfg().areas.includes("heart") && !E.spcfg().strs.length && E.spcfg().areas.includes("knee"), "Clear takes a region's areas and structures off again");
click('[data-spreg="thorax"]'); click('[data-spreg="lower"]'); await sleep(30); ok(!E.spcfg().areas.length && !E.spcfg().regs.length && !$("[data-sparea]"), "and leaving a region leaves its areas too");
if (!$("[data-spkd]")) click("[data-bfil]"); await sleep(30); ok($$("[data-spkd]").length === 7 && $$("[data-sptop]").length === 6, "the filters have types of structure and what is asked");
click('[data-spkd="n"]'); click('[data-sptop="x"]'); await sleep(30); click("#sp-start"); await sleep(100); { const q = [E.QS().cur.it, ...E.QS().queue]; ok(q.length === 10 && q.every(it => it.kd === "n"), "a round on what nerves do holds only nerves"); }
E.goMode("spot"); await sleep(50); ok(text("#c-filters") === "Nerves, on action and function", "the filters are put in words"); if (!$("[data-breset]")) click("[data-bfil]"); await sleep(30); click("[data-breset]"); await sleep(30); ok(!E.spcfg().kinds.length && !E.spcfg().asks.length, "and Reset clears them");
// Backup.
click("#open-progress"); await sleep(100); ok(!!$("[data-bksave]") && !!$("#bk-file") && $("#psec-backup #sync-note"), "the Progress page has the backup, and says where progress is saved");
const file = JSON.parse(E.backupText()), k = Object.keys(E.loByKey)[3], t = Math.floor(Date.now() / 1000); file.data.notes[k] = ["<p>From the backup <b>bold</b></p><script>window.__bad = 1<\/script><img src=x onerror='window.__bad = 1'>", t, ""]; file.data.conf[k] = [3, t, 0, 0];
const give = async x => { const dt = new DataTransfer(); dt.items.add(new File([x], "backup.json", { type: "application/json" })); $("#bk-file").files = dt.files; $("#bk-file").dispatchEvent(new Event("change", { bubbles: true })); for (let i = 0; i < 60 && !text("#bk-note"); i++) await sleep(50); return text("#bk-note"); };
let said = await give(JSON.stringify(file)); ok(/^Loaded the backup from .* 20\d\d: 2 answers, ratings and notes added\.$/.test(said) && E.loByKey[k].lo.html.includes("<strong>bold</strong>") + E.loByKey[k].lo.html.includes("<b>bold</b>") === 1 && !/script|img/.test(E.loByKey[k].lo.html) && !window.__bad, `loading a file adds what's in it, cleaned (${said})`);
said = ""; click("#yr-med"); click("#open-progress"); await sleep(50); said = await give("not a backup"); ok(/isn’t a GEM Revision backup/.test(said), `and another file is turned away (${said})`);
// Saving that fails.
{ const real = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error("full"); }; E.store.set("srs", {}); await sleep(50); ok(/^Not saved/.test(text("#sync-note")) && $("#sync-note").classList.contains("bad") && !!$(".toast [data-bksave], #toast [data-bksave]"), "when nothing can be saved, the page says so and offers a backup"); Storage.prototype.setItem = real; E.store.set("srs", {}); await sleep(20); ok(/saved/.test(text("#sync-note")) && !/^Not/.test(text("#sync-note")), "and takes it back once saving works"); }
};
await Promise.race([run().catch(e => out.push("ERROR " + e + " " + (e.stack || ""))), late(55000).then(() => out.push("timeout after the last line"))]);
return out.join("\n");
