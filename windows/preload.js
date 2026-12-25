// Tells the page it's running in the Windows app (it then says progress is "saved on this PC") and collects page
// errors for the --selftest health check.
const { contextBridge } = require("electron");

const errors = [];
window.addEventListener("error", e => errors.push(String(e.message)));
contextBridge.exposeInMainWorld("GEMREV_APP", "windows");
contextBridge.exposeInMainWorld("GEMREV_ERRORS", () => errors.slice());
