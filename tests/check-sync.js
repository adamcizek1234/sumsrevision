// Saving, syncing and backup, headless: node tests/check-sync.js [lo-revision.html]
// Runs the page's own script as several pretend devices, with a pretend account (like claude.ai's: 256 KB a document) and
// pretend storage. The devices' clocks for waiting run 40 times faster. Exits 1 if anything fails.
const fs = require("fs"), path = require("path"), vm = require("vm");
const html = fs.readFileSync(process.argv[2] || path.join(__dirname, "..", "lo-revision.html"), "utf8").split('<script type="text/plain"')[0];
const dataTxt = html.match(/<script id="lo-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
const NAMES = "POOL, record, sync, pull, persistNote, loByKey, dayNum, store, histList, setHist, syncNote, ITEM, saveMyQ, saveMy, makeQs, saveMeta, saveSrs, saveAcc, setSnooze, noteIndex, KEPT, DOCS, backupText, loadBackup, saveBackup, mergeMeta, liveNotes, liveQs, hashStr";
const js = new vm.Script(html.match(/<script>\n([\s\S]*?)<\/script>\s*$/)[1].replace("  function cleanNote(src) {", "  function cleanNote(src) { return String(src).replace(/<(script|img)[^>]*>(.*?<\\/script>)?/g, '');")  // the real one needs a browser; check-notes tests it
  .replace("  initSync();\n", `  globalThis.__T = { ${NAMES}, get: k => KEPT[k]()[0], meta: () => meta, run: initSync, confNow: () => conf };\n`));
const FAST = 40, sleep = ms => new Promise(r => setTimeout(r, ms / FAST)), raw = ms => new Promise(r => setTimeout(r, ms));
// Long enough for everything to be sent, however busy this computer is: until nothing has reached the account for a while.
let acts = 0; const wait = async () => { await sleep(9000); for (let quiet = 0, n = acts; quiet < 5; n = acts) { await raw(30); quiet = acts === n ? quiet + 1 : 0; } };
let failed = 0; const ok = (c, msg) => { console.log((c ? "ok   " : "FAIL ") + msg); if (!c) failed++; };
class Storage {  // one browser's storage; its tabs hear about each other's changes
  constructor() { this.m = {}; this.tabs = []; this.full = false; }
  tab(on) { const me = { getItem: k => k in this.m ? this.m[k] : null, setItem: (k, v) => { if (this.full) throw new Error("QuotaExceededError"); const old = this.m[k]; if (old === String(v)) return; acts++; this.m[k] = String(v); for (const t of this.tabs) if (t !== me) setTimeout(() => t.on({ key: k, newValue: this.m[k] }), 1); }, on }; this.tabs.push(me); return me; }
}
function account() {
  const docs = {}, log = [], A = { docs, log, lat: 5, reads: 0, fault: null, get: n => docs["data/users/u1/" + n] && JSON.parse(docs["data/users/u1/" + n]), put: (n, d) => { docs["data/users/u1/" + n] = JSON.stringify(d); },
    all(group, field) { const out = {}; for (const k in docs) { const n = k.split("/").pop(); if (n.startsWith(group + "-") && /-\d$/.test(n)) Object.assign(out, JSON.parse(docs[k])[field]); } return out; } };
  const bad = (op, n) => { const e = A.fault && A.fault(op, n); if (e) throw { code: e, message: e }; };
  A.db = { doc: p => { const n = p.split("/").pop(); return { async get() { acts++; await sleep(A.lat); acts++; bad("get", n); A.reads++; const v = docs[p]; return { exists: !!v, data: () => v && JSON.parse(v) }; },
    async set(d) { const s = JSON.stringify(d); acts++; await sleep(A.lat); acts++; bad("set", n); if (Buffer.byteLength(s) > 262144) throw { code: "invalid_argument" }; log.push(n); docs[p] = s; } }; } };
  A.db.collection = p => { let field, value; const Q = { where(f, op, v) { if (op !== "==") throw new TypeError(op); field = f; value = v; return Q; }, limit: () => Q, async get() { acts++; await sleep(A.lat); acts++; bad("get", "query"); A.reads++;
    return { docs: Object.keys(docs).filter(k => k.startsWith(p + "/")).map(k => ({ id: k.slice(p.length + 1), data: () => JSON.parse(docs[k]) })).filter(d => d.data()[field] === value) }; } }; return Q; };
  return A;
}
function device(st, acc) {
  const el = new Proxy(function () {}, { get: (t, p) => p === "textContent" ? dataTxt : p === "value" ? "" : p === "dataset" ? {} : p === Symbol.toPrimitive ? () => "" : el, set: () => true, apply: () => el }), on = {};
  const g = { console, setTimeout: (f, ms, ...a) => setTimeout(f, (ms || 0) / FAST, ...a), clearTimeout, setInterval, clearInterval, URL, Blob, TextEncoder, performance };
  g.document = { getElementById: () => ({ textContent: dataTxt }), querySelector: () => el, querySelectorAll: () => [], addEventListener() {}, visibilityState: "visible", createElement: () => el, body: el, activeElement: null };
  g.window = { innerWidth: 1200, scrollTo() {}, addEventListener(t, f) { (on[t] ||= []).push(f); }, scrollY: 0 };
  if (acc) g.window.claude = { use: async n => n === "db" ? acc.db : n === "downloads" ? { save: async x => { acc.file = x; return { status: "saved" }; } } : { id: async () => "u1" } };
  g.location = { hash: "" }; g.history = { replaceState() {} }; g.localStorage = st.tab(e => (on.storage || []).forEach(f => f(e)));
  vm.createContext(g); js.runInContext(g); return g.__T;
}
const count = o => Object.keys(o).length, text = T => T.syncNote().replace(/<[^>]+>/g, ""), now = () => Math.floor(Date.now() / 1000);
const same = (A, B) => ["conf", "srs", "notes", "accepted", "picks", "snooze", "mynotes", "myq"].filter(k => { const a = A.get(k), b = B.get(k); return JSON.stringify(Object.keys(a).sort().map(i => [i, a[i]])) !== JSON.stringify(Object.keys(b).sort().map(i => [i, b[i]])); });
const T1 = {
  async "two devices"() {
    const acc = account(), A = device(new Storage(), acc), B = device(new Storage(), acc); await A.run(); await B.run(); await wait();
    const P = A.POOL, keys = Object.keys(A.loByKey), t = now();
    for (const it of P.slice(0, 30)) A.record(it.id, true); await wait(); B.record(P[100].id, true); await wait();
    ok(count(acc.all("srs", "items")) === 31, `30 answers on the phone, then 1 on a laptop that was already open: the account has all ${count(acc.all("srs", "items"))}`);
    A.get("conf")[keys[0]] = [3, t, 0, 0]; A.saveMeta(); await wait(); B.get("conf")[keys[1]] = [1, t, 0, 0]; B.saveMeta(); await wait();
    const cf = acc.get("state-0").conf; ok(cf[keys[0]][0] === 3 && cf[keys[1]][0] === 1, "and ratings made on both are all there");
    A.saveAcc(P[0].id, [["mine", "", t]]); await wait(); B.setSnooze(P[1].id, 7); B.saveAcc(P[2].id, [["yours", "", t]]); await wait();
    ok(count(acc.all("marks", "acc")) === 2 && count(acc.all("marks", "snz")) === 1, "so are accepted answers and snoozes");
    A.get("mynotes").n1 = ["", "Asthma: salbutamol opens the airways", t, t]; A.saveMy(); A.makeQs("n1"); A.saveMyQ(); await wait(); B.get("mynotes").n2 = ["", "Gout: allopurinol lowers urate over weeks", t, t]; B.saveMy(); await wait();
    ok(count(acc.all("mynotes", "items")) === 2 && count(acc.all("mynotes", "qs")) >= 1, "and quick notes with their questions");
    const T = A.dayNum(); A.meta().daily = { last: T, streak: 4, best: 6 }; A.saveMeta(); await wait(); B.meta().adaily = { last: T, streak: 2, best: 2 }; B.saveMeta(); await wait();
    ok(acc.get("state-0").meta.daily.streak === 4 && acc.get("state-0").meta.adaily.streak === 2, "a daily quiz on each keeps both streaks");
    await A.pull(); await B.pull(); await wait(); await A.pull(); await wait(); const d = same(A, B); ok(!d.length, `both devices end up the same${d.length ? ": not " + d : ""}`);
    const n = acc.log.length, m = acc.reads; await A.pull(); await B.pull(); await wait(); ok(acc.log.length === n, "and nothing more is sent when nothing has changed"); ok(acc.reads === m + 2, "checking for news takes one read");
    A.record(P[0].id, false); await wait(); ok(acc.log.length === n + 1 && /^srs-\d$/.test(acc.log[n]), "one answer sends one document"); ok(A.sync.mode === "synced" && /follows you/.test(text(A)), "and the page says it syncs");
  },
  async "an account from before v66"() {
    const acc = account(), D = device(new Storage()), P = D.POOL, keys = Object.keys(D.loByKey), t = now() - 9000, day = D.dayNum(), html0 = "<p>My own words</p>";
    acc.put("srs", { v: 1, items: Object.fromEntries(P.slice(0, 500).map(it => [it.id, [2, day, 3, 2, t, 0]])) });
    acc.put("mynotes", { v: 1, items: { n1: ["", "Asthma: salbutamol opens the airways", t, t] }, qs: {} });
    acc.put("state", { v: 1, conf: { [keys[0]]: [2, t, 0, 0] }, meta: { daily: { last: day, streak: 3, best: 9 }, sprintBest: 12, t }, notes: { [keys[1]]: [t, 1] }, acc: { [P[0].id]: [[["mine", "", t]], t] }, picks: { [P[3].id]: [[["a", "b"]], t] }, snz: { [P[1].id]: [-1, t] } });
    acc.put("note-" + keys[1], { v: 1, html: html0, t, base: "" }); const old = ["srs", "mynotes", "state"].map(n => JSON.stringify(acc.get(n))).join();
    const A = device(new Storage(), acc); await A.run(); await wait();
    ok(count(A.get("srs")) === 500 && A.confNow()[keys[0]] === 2 && A.meta().daily.best === 9 && A.meta().sprintBest === 12 && A.get("notes")[keys[1]][0] === html0 && count(A.get("accepted")) === 1 && count(A.get("picks")) === 1 && count(A.get("snooze")) === 1 && A.liveNotes().length === 1, "everything saved by the last version is picked up");
    ok(count(acc.all("srs", "items")) === 500 && count(acc.get("state-0").notes) === 1 && count(acc.all("marks", "acc")) === 1 && count(acc.all("mynotes", "items")) === 1, "and moved to the new documents");
    ok(["srs", "mynotes", "state"].map(n => JSON.stringify(acc.get(n))).join() === old, "with the old ones left as they were");
    const B = device(new Storage(), acc); await B.run(); await wait(); const d = same(A, B); ok(!d.length, `a second device gets the same${d.length ? ": not " + d : ""}`);
  },
  async "a full course"() {
    const acc = account(), st = new Storage(), A = device(st, acc); await A.run(); const t = now(), srs = A.get("srs"), my = A.get("mynotes");
    for (const it of A.POOL) srs[it.id] = [2, 20813, 13, 12, t, 1]; for (let i = 0; i < 1500; i++) my["note" + i] = ["", `Topic ${i}: ` + "what it is, why it matters and how it is treated ".repeat(5), t, t]; A.saveSrs(); A.saveMy(); await wait();
    const big = Math.max(...Object.values(acc.docs).map(d => Buffer.byteLength(d))); ok(A.sync.mode === "synced" && count(acc.all("srs", "items")) === A.POOL.length && count(acc.all("mynotes", "items")) === 1500, `all ${A.POOL.length.toLocaleString("en-GB")} questions answered and 1,500 quick notes still sync (the biggest document is ${Math.round(big / 1024)} of 256 KB)`);
    let used = 0; for (const k in st.m) used += st.m[k].length; ok(used < 4e6, `and fit in a browser's storage (${(used / 1e6).toFixed(1)} of about 5 million characters)`);
  }
};
const T2 = {
  async "edited notes"() {
    const acc = account(), A = device(new Storage(), acc), B = device(new Storage(), acc); await A.run(); await B.run(); await wait(); const [k, k2, k3] = Object.keys(A.loByKey), t = now() - 50, N = A.get("notes");
    acc.lat = 400; N[k] = ["<p>first</p>", t, "x"]; A.persistNote(k); await sleep(2100); N[k] = ["<p>first and second</p>", t + 2, "x"]; A.persistNote(k); await wait(); acc.lat = 5; ok(acc.get("note-" + k).html === "<p>first and second</p>", "typing while a note is being sent still gets the last words there");
    await B.pull(); ok(B.get("notes")[k][0] === "<p>first and second</p>", "and to the other device");
    N[k2] = ["<p>newer</p>", t + 20, ""]; A.persistNote(k2); await wait(); B.get("notes")[k2] = ["<p>older</p>", t + 10, ""]; B.persistNote(k2); await wait(); ok(acc.get("note-" + k2).html === "<p>newer</p>" && B.get("notes")[k2][0] === "<p>newer</p>", "an older edit from another device doesn't replace a newer one");
    N[k3] = ["<p>" + "word ".repeat(60000) + "</p>", t, ""]; A.persistNote(k3); A.record(A.POOL[0].id, true); await wait(); ok(A.sync.mode === "synced" && count(acc.all("srs", "items")) === 1 && !acc.get("note-" + k3) && /too long to send/.test(text(A)), "a note too long to send is kept here, the page says so, and the rest still syncs");
    N[k3] = ["<p>short</p>", t + 5, ""]; A.persistNote(k3); await wait(); ok(!!acc.get("note-" + k3) && !/too long/.test(text(A)), "and trimming it down sends it");
  },
  async "faults"() {
    const acc = account(), A = device(new Storage(), acc); await A.run(); await wait(); let n = 0;
    acc.fault = (op, d) => op === "set" && n++ < 1 ? "unavailable" : ""; A.record(A.POOL[0].id, true); await wait(); ok(count(acc.all("srs", "items")) === 1 && A.sync.mode === "synced", "a passing fault is tried again");
    n = 0; acc.fault = op => n++ < 1 ? "resource_exhausted" : ""; A.record(A.POOL[1].id, true); await sleep(70000); for (let i = 0; i < 400 && count(acc.all("srs", "items")) < 2; i++) await raw(50); await wait(); ok(count(acc.all("srs", "items")) === 2 && A.sync.mode === "synced", "too many requests waits a minute and carries on");
    acc.fault = () => "revoked"; A.record(A.POOL[2].id, true); await wait(); ok(A.sync.mode === "off" && /Sync has stopped/.test(text(A)), "losing access says that sync has stopped");
    const B = device(new Storage(), acc); let m = 0; acc.fault = () => m++ < 6 ? "unavailable" : ""; await B.run(); ok(B.sync.mode === "off", "so does an account that can't be reached"); for (let i = 0; i < 400 && B.sync.mode !== "synced"; i++) await raw(50); await wait(); ok(B.sync.mode === "synced" && count(B.get("srs")) === 2, "which is tried again by itself");
    acc.fault = op => op === "set" ? "quota_exceeded" : ""; B.record(B.POOL[9].id, true); await wait(); ok(/storage is full/.test(text(B)), "a full account says so");
  },
  async "two tabs"() {
    const st = new Storage(), A = device(st), B = device(st), P = A.POOL; for (const it of P.slice(0, 40)) A.record(it.id, true); await wait(); B.record(P[500].id, true); await wait();
    ok(count(JSON.parse(st.m["lorev:srs"])) === 41 && count(A.get("srs")) === 41, "40 answers in one tab and 1 in another: all 41 are saved");
    A.record(P[600].id, true); B.record(P[601].id, true); await wait(); ok(count(JSON.parse(st.m["lorev:srs"])) === 43 && !same(A, B).length, "even at the same moment");
    const k = Object.keys(A.loByKey)[0]; B.get("notes")[k] = ["<p>In tab B</p>", now(), ""]; B.persistNote(k); B.setHist([{ uid: "h1", title: "x" }]); await wait(); ok(A.loByKey[k].lo.html === "<p>In tab B</p>" && A.histList().length === 1, "a note edited in one shows in the other, and so does a finished quiz");
  },
  async "storage that is full"() {
    const st = new Storage(), A = device(st); A.record(A.POOL[0].id, true); ok(/saved in this browser/.test(text(A)), "normally it says progress is saved"); st.full = true; A.record(A.POOL[1].id, true); ok(/^Not saved/.test(text(A)) && A.store.bad.has("srs"), "when saving fails, it says so");
    st.full = false; A.record(A.POOL[2].id, true); ok(/saved in this browser/.test(text(A)) && count(JSON.parse(st.m["lorev:srs"])) === 3, "and once there is room, everything is saved after all");
  },
  async "backup"() {
    const A = device(new Storage()), P = A.POOL, keys = Object.keys(A.loByKey), t = now() - 100; for (const it of P.slice(0, 25)) A.record(it.id, true);
    A.get("conf")[keys[0]] = [3, t, 0, 0]; A.get("notes")[keys[1]] = ["<p>Mine</p>", t, ""]; A.saveAcc(P[0].id, [["mine", "", t]]); A.setSnooze(P[1].id, 7); A.get("mynotes").n1 = ["", "Asthma: salbutamol opens the airways", t, t]; A.saveMy(); A.makeQs("n1"); A.saveMyQ(); A.meta().daily = { last: 5, streak: 2, best: 8 };
    A.setHist([{ uid: "r1", title: "A quiz", mode: "custom", n: 5, right: 4, started: 1, ended: 2, qs: 5, firstRight: 4, cards: [{ i: P[0].id, s: 0, o: 1 }], resume: null }]);
    const file = A.backupText(), st = new Storage(), B = device(st), say = B.loadBackup(file), d = same(A, B); ok(!d.length && B.meta().daily.best === 8 && B.histList().length === 1 && B.loByKey[keys[1]].lo.html === "<p>Mine</p>" && /^Loaded the backup from/.test(say), `a backup brings everything to a new device${d.length ? ": not " + d : ""} (${say})`);
    const C = device(st); ok(!same(A, C).length && C.histList().length === 1, "and it is still there after reopening"); ok(/^Nothing to add/.test(B.loadBackup(file)), "loading it twice adds nothing");
    B.get("notes")[keys[1]] = ["<p>Newer</p>", now() + 5, ""]; B.loadBackup(file); ok(B.get("notes")[keys[1]][0] === "<p>Newer</p>", "something newer here isn't replaced");
    const was = JSON.stringify(B.get("srs")); ok(["", "hello", "[]", "{}", '{"app":"other","data":{}}', '{"app":"gem-revision-backup"}'].every(x => /isn’t a GEM Revision backup/.test(B.loadBackup(x))) && JSON.stringify(B.get("srs")) === was, "a file that isn't a backup changes nothing");
    const odd = JSON.parse(file); odd.data = { srs: { x1: [1, 2], x2: "no", x3: [1, 2, 3, 4, "5", 0], ok1: [1, 2, 3, 4, 5, 0] }, notes: { [keys[2]]: ['<p>Fine<img src=x onerror=alert(1)></p><script>alert(1)</scr' + 'ipt>', t, ""], [keys[3]]: [5, t] }, mynotes: { a: [1, 2, 3, 4] }, myq: { b: ["n", "q", "a", "notalist", "gap", 1, 1] }, accepted: { c: [["notarow"], 1] }, qhist: [{ uid: 5 }, null], qmeta: { daily: { last: "x", streak: "<b>" } }, conf: [1, 2] };
    const D = device(new Storage()), said = D.loadBackup(JSON.stringify(odd)); ok(count(D.get("srs")) === 1 && !count(D.get("mynotes")) && !count(D.get("myq")) && !count(D.get("accepted")) && !D.histList().length && D.meta().daily.streak === 0 && /7 entries couldn’t be read/.test(said), `damaged entries are left out (${said})`);
    const acc = account(), E = device(new Storage(), acc); await E.run(); await wait(); E.loadBackup(file); await wait(); ok(count(acc.all("srs", "items")) === 25 && !!acc.get("note-" + keys[1]) && count(acc.all("mynotes", "items")) === 1, "loading one with sync on sends it to the account");
    ok(await E.saveBackup() === "Backup saved." && JSON.parse(acc.file.data).app === "gem-revision-backup" && /^GEM revision backup \d{4}-\d\d-\d\d\.json$/.test(acc.file.filename), "the web version saves the file through claude.ai");
  }
};
(async () => {
  for (const [name, f] of [...Object.entries(T1), ...Object.entries(T2)]) { console.log("\n" + name); try { await f(); } catch (e) { ok(false, `${name} stopped: ${e && e.stack || JSON.stringify(e)}`); } }
  console.log(failed ? `\n${failed} check(s) failed` : "\nall sync checks passed"); process.exit(failed ? 1 : 0);
})();
