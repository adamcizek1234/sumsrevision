// GEM Revision for Windows: a window around the same page as the web and Mac versions, served offline from inside the
// app at app://gem/ (a fixed address, so the page's saved progress stays put between runs and updates).
// Built by build-windows.sh. `--selftest` loads the page hidden, prints a JSON health check and quits.
const { app, BrowserWindow, Menu, dialog, nativeTheme, net, protocol, screen, session, shell } = require("electron");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const NAME = "GEM Revision";
const START = "app://gem/index.html";
const WEB = app.isPackaged ? path.join(process.resourcesPath, "web") : path.join(__dirname, "web");
const selfTest = process.argv.includes("--selftest");
// The self-test (run on the build Mac) keeps its throwaway data in the temp folder, not in Application Support.
if (selfTest) app.setPath("userData", path.join(app.getPath("temp"), "gem-revision-selftest"));

protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!selfTest && !app.requestSingleInstanceLock()) app.quit();

// Window size, position and zoom, remembered between runs.
const prefsFile = () => path.join(app.getPath("userData"), "window.json");
const loadPrefs = () => { try { return JSON.parse(fs.readFileSync(prefsFile(), "utf8")); } catch { return {}; } };
let prefs = {};
const savePrefs = () => { try { fs.writeFileSync(prefsFile(), JSON.stringify(prefs)); } catch {} };

let win;
const run = js => win && win.webContents.executeJavaScript(js).catch(() => {});
const click = id => run(`document.getElementById(${JSON.stringify(id)}).click()`);
function setZoom(z) {
  prefs.zoom = Math.min(2, Math.max(0.6, Math.round(z * 10) / 10));
  win.webContents.setZoomFactor(prefs.zoom); savePrefs();
}

function buildMenu() {
  const sections = [["Medicine", "yr-med"], ["ICM", "yr-icm"], ["Anatomy", "yr-anat"], ["Drugs", "yr-drugs"], ["Quiz", "yr-quiz"], ["My notes", "yr-mine"], ["Progress", "open-progress"], ["Mastered", "go-mastered"]];
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: "&File", submenu: [{ label: "New Quick Note", accelerator: "CmdOrCtrl+N", click: () => click("qn-open") }, { type: "separator" }, { role: "quit", label: "Exit" }] },
    { label: "&Edit", submenu: [
      { role: "undo" }, { role: "redo" }, { type: "separator" }, { role: "cut" }, { role: "copy" }, { role: "paste" }, { role: "selectAll" }, { type: "separator" },
      { label: "Search LOs and Drugs", accelerator: "CmdOrCtrl+F", click: () => run("const q = document.getElementById('q'); q.focus(); q.select(); q.scrollIntoView({ block: 'nearest' })") }] },
    { label: "&View", submenu: [
      { label: "Zoom In", accelerator: "CmdOrCtrl+=", click: () => setZoom((prefs.zoom || 1) + 0.1) },
      { label: "Zoom Out", accelerator: "CmdOrCtrl+-", click: () => setZoom((prefs.zoom || 1) - 0.1) },
      { label: "Actual Size", accelerator: "CmdOrCtrl+0", click: () => setZoom(1) },
      { type: "separator" }, { role: "reload", label: "Reload" }, { role: "togglefullscreen" }] },
    { label: "&Go", submenu: [
      { label: "Home", accelerator: "CmdOrCtrl+Shift+H", click: () => click("go-home") },
      { label: "Back", accelerator: "Alt+Left", click: () => click("nav-back") },
      { label: "Forward", accelerator: "Alt+Right", click: () => click("nav-fwd") },
      { type: "separator" },
      ...sections.map(([label, id], i) => ({ label, accelerator: `CmdOrCtrl+${i + 1}`, click: () => click(id) }))] },
    { label: "&Help", submenu: [{ label: `About ${NAME}`, click: () => dialog.showMessageBox(win, { type: "info", title: NAME, message: NAME, detail: `Version ${app.getVersion()}\nSwansea GEM learning-outcome revision.` }) }] },
  ]));
}

// Right-click: spelling suggestions (en-GB) and cut/copy/paste, which matter when editing notes.
function contextMenu(params) {
  const items = [];
  for (const s of params.dictionarySuggestions.slice(0, 5)) items.push({ label: s, click: () => win.webContents.replaceMisspelling(s) });
  if (params.misspelledWord) {
    if (!items.length) items.push({ label: "No suggestions", enabled: false });
    items.push({ label: "Add to dictionary", click: () => win.webContents.session.addWordToSpellCheckerDictionary(params.misspelledWord) }, { type: "separator" });
  }
  const f = params.editFlags;
  if (params.isEditable) items.push({ role: "cut", enabled: f.canCut }, { role: "copy", enabled: f.canCopy }, { role: "paste", enabled: f.canPaste }, { type: "separator" }, { role: "selectAll" });
  else if (params.selectionText.trim()) items.push({ role: "copy" });
  if (items.length) Menu.buildFromTemplate(items).popup({ window: win });
}

function createWindow() {
  prefs = loadPrefs();
  // Where it was last time, unless that screen is gone: at least a corner of the title bar has to be on one that's there.
  const seen = screen.getAllDisplays().some(({ workArea: a }) => prefs.x + (prefs.w || 1240) > a.x + 80 && prefs.x < a.x + a.width - 80 && prefs.y >= a.y - 10 && prefs.y < a.y + a.height - 40);
  win = new BrowserWindow({
    width: prefs.w || 1240, height: prefs.h || 820, ...(seen ? { x: prefs.x, y: prefs.y } : {}), minWidth: 380, minHeight: 480, show: false, title: NAME,
    backgroundColor: nativeTheme.shouldUseDarkColors ? "#0f1319" : "#f4f6f9",
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, spellcheck: true },
  });
  if (prefs.max) win.maximize();
  win.webContents.on("did-finish-load", () => win.webContents.setZoomFactor(prefs.zoom || 1));
  win.once("ready-to-show", () => { if (!selfTest) win.show(); });
  win.on("close", () => { const b = win.getNormalBounds(); Object.assign(prefs, { x: b.x, y: b.y, w: b.width, h: b.height, max: win.isMaximized() }); savePrefs(); });

  // Anything outside the app opens in the default browser.
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("app://gem/")) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  win.webContents.on("context-menu", (e, params) => contextMenu(params));
  win.webContents.on("render-process-gone", () => win.reload());

  // A backup saves through the usual Save As window (Electron's own); the self-test puts it in the temp folder instead.
  const kept = path.join(app.getPath("temp"), "gem-revision-selftest.json");
  if (selfTest) win.webContents.session.on("will-download", (e, item) => item.setSavePath(kept));

  if (selfTest) win.webContents.on("did-finish-load", () => setTimeout(async () => {
    fs.rmSync(kept, { force: true });
    // Loads one pack of labelled pictures and draws the first: `picture` below is its width, or null if that failed.
    await win.webContents.executeJavaScript(`{ const was = window.dgPics; window.dgPics = o => { was(o); const im = new Image(); im.onload = () => window.__pic = im.naturalWidth; im.src = 'data:image/avif;base64,' + Object.values(o)[0]; }; const s = document.createElement('script'); s.src = 'diagrams/0.js'; document.head.append(s); }`).catch(() => {});
    await win.webContents.executeJavaScript(`location.hash = ""; document.getElementById("open-progress").click(); document.querySelector("[data-bksave]").click()`, true).catch(() => {});
    await new Promise(r => setTimeout(r, 1500)); let backup = null; try { backup = JSON.parse(fs.readFileSync(kept, "utf8")).app; } catch {}
    const out = await win.webContents.executeJavaScript(`(() => {
      const prev = localStorage.getItem('lorev:selftest');
      localStorage.setItem('lorev:selftest', String(Date.now()));
      const fonts = [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))];
      return JSON.stringify({ previousRun: prev, title: document.title, heading: (document.querySelector('#view h2') || {}).innerText,
        errors: window.GEMREV_ERRORS ? window.GEMREV_ERRORS() : null, fontsLoaded: fonts,
        syncNote: (document.querySelector('#sync-note') || {}).innerText || null, app: window.GEMREV_APP || null, picture: window.__pic || null });
    })()`).catch(e => JSON.stringify({ error: String(e) }));
    console.log(JSON.stringify({ ...JSON.parse(out), backup, onScreen: screen.getAllDisplays().some(({ bounds: a }) => { const b = win.getBounds(); return b.x < a.x + a.width && b.x + b.width > a.x && b.y < a.y + a.height && b.y >= a.y; }) }));
    await session.defaultSession.flushStorageData();
    setTimeout(() => app.exit(0), 800);
  }, 2000));

  win.loadURL(START);
}

app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  protocol.handle("app", req => {
    const file = path.normalize(path.join(WEB, decodeURIComponent(new URL(req.url).pathname)));
    if (!file.startsWith(WEB + path.sep) || !fs.existsSync(file)) return new Response("Not found", { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  session.defaultSession.setSpellCheckerLanguages(["en-GB"]);
  buildMenu();
  createWindow();
});
app.on("window-all-closed", () => app.quit());
