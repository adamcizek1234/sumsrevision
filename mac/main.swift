// GEM Revision: a native macOS window around the revision page (lo-revision.html).
// The page and its fonts ship inside the app (Contents/Resources/web) and are served from a private
// gemrev:// origin, so it works offline and localStorage (quiz progress, confidence ratings) persists.
// Built by mac/build-mac.sh. `--selftest` loads the page hidden, prints a JSON health check and quits.
import AppKit
import UniformTypeIdentifiers
import WebKit

let appName = "GEM Revision"
let scheme = "gemrev"
let startURL = URL(string: "\(scheme)://app/index.html")!

/// Serves files from the bundled web folder for gemrev://app/<path>.
final class BundleSchemeHandler: NSObject, WKURLSchemeHandler {
    let root: URL
    init(root: URL) { self.root = root.standardizedFileURL }

    static let types = ["html": "text/html; charset=utf-8", "css": "text/css; charset=utf-8", "js": "text/javascript; charset=utf-8",
                        "json": "application/json", "woff2": "font/woff2", "png": "image/png", "svg": "image/svg+xml"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        let rel = url.path == "/" || url.path.isEmpty ? "index.html" : String(url.path.dropFirst())
        let file = root.appendingPathComponent(rel).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let data = try? Data(contentsOf: file) else {
            task.didFailWithError(NSError(domain: NSURLErrorDomain, code: NSURLErrorFileDoesNotExist))
            return
        }
        let type = Self.types[file.pathExtension.lowercased()] ?? "application/octet-stream"
        let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                       headerFields: ["Content-Type": type, "Content-Length": String(data.count)])!
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandlerWithReply {
    var window: NSWindow!
    var web: WKWebView!
    let selfTest = CommandLine.arguments.contains("--selftest")

    func applicationDidFinishLaunching(_ notification: Notification) {
        buildMenu()

        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.setURLSchemeHandler(BundleSchemeHandler(root: Bundle.main.resourceURL!.appendingPathComponent("web")), forURLScheme: scheme)
        config.userContentController.addUserScript(WKUserScript(
            source: "window.GEMREV_APP = true; window.__errs = []; addEventListener('error', e => __errs.push(String(e.message)));",
            injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "gemrevSave")

        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.setValue(false, forKey: "drawsBackground")  // no white flash before the page paints in dark mode
        web.pageZoom = UserDefaults.standard.object(forKey: "pageZoom") as? CGFloat ?? 1

        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1240, height: 820),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
        window.title = appName
        window.minSize = NSSize(width: 380, height: 480)
        window.tabbingMode = .disallowed
        window.contentView = web
        window.center()
        window.setFrameAutosaveName("MainWindow")
        if !selfTest {
            window.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        }
        web.load(URLRequest(url: startURL))
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    // MARK: Links: anything outside the app opens in the default browser.

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void) {
        if let url = action.request.url, url.scheme != scheme, url.scheme != "about" {
            NSWorkspace.shared.open(url)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url { NSWorkspace.shared.open(url) }
        return nil
    }

    // MARK: Backups: the page has no downloads or file picker of its own here. The self-test uses a temp file, with no windows.

    let testFile = FileManager.default.temporaryDirectory.appendingPathComponent("gem-revision-selftest.json")

    /// The page sends {name, text}; the reply is true once it is saved, false if cancelled.
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping @MainActor (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.protocol == scheme,
              let body = message.body as? [String: Any], let name = body["name"] as? String, let text = body["text"] as? String else {
            replyHandler(nil, "nothing to save"); return
        }
        func write(_ url: URL) {
            do { try Data(text.utf8).write(to: url, options: .atomic); replyHandler(true, nil) } catch { replyHandler(nil, error.localizedDescription) }
        }
        if selfTest { write(testFile); return }
        let panel = NSSavePanel()
        panel.nameFieldStringValue = name
        panel.allowedContentTypes = [.json]
        panel.beginSheetModal(for: window) { answer in
            if answer == .OK, let url = panel.url { write(url) } else { replyHandler(false, nil) }
        }
    }

    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo,
                 completionHandler: @escaping @MainActor ([URL]?) -> Void) {
        if selfTest { completionHandler([testFile]); return }
        let panel = NSOpenPanel()
        panel.allowsMultipleSelection = parameters.allowsMultipleSelection
        panel.allowedContentTypes = [.json]
        panel.beginSheetModal(for: window) { answer in completionHandler(answer == .OK ? panel.urls : nil) }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { webView.reload() }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard selfTest else { return }
        let probe = """
        (() => {
          const prev = localStorage.getItem('lorev:selftest');
          localStorage.setItem('lorev:selftest', String(Date.now()));
          const fonts = [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))];
          return JSON.stringify({ previousRun: prev, title: document.title, heading: (document.querySelector('#view h2') || {}).innerText,
            loCards: document.querySelectorAll('.lo').length, errors: window.__errs, fontsLoaded: fonts,
            syncNote: (document.querySelector('#sync-note') || {}).innerText || null, app: !!window.GEMREV_APP, picture: window.__pic || null, saved: window.__saved || null, loaded: (document.querySelector('#bk-note') || {}).innerText || null });
        })()
        """
        // Loads one pack of labelled pictures and draws the first: `picture` above is its width, or null if that failed.
        run("{ const was = window.dgPics; window.dgPics = o => { was(o); const im = new Image(); im.onload = () => window.__pic = im.naturalWidth; im.src = 'data:image/avif;base64,' + Object.values(o)[0]; }; const s = document.createElement('script'); s.src = 'diagrams/0.js'; document.head.append(s); }")
        // Saves a backup, then loads it again.
        DispatchQueue.main.asyncAfter(deadline: .now() + 2) {
            self.run("document.getElementById('open-progress').click(); document.querySelector('[data-bksave]').click()")
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
            self.run("window.__saved = document.querySelector('#bk-note').innerText; document.querySelector('#bk-file').click()")
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 5) {
            webView.evaluateJavaScript(probe) { result, error in
                print(result as? String ?? "error: \(String(describing: error))")
                // give WebKit time to write localStorage to disk before quitting
                DispatchQueue.main.asyncAfter(deadline: .now() + 2) { exit(error == nil ? 0 : 1) }
            }
        }
    }

    // MARK: Menu actions that drive the page

    func run(_ js: String) { web.evaluateJavaScript(js, completionHandler: nil) }
    @objc func goBack() { run("document.getElementById('nav-back').click()") }
    @objc func goForward() { run("document.getElementById('nav-fwd').click()") }
    @objc func quickNote() { run("document.getElementById('qn-open').click()") }
    @objc func findInApp() { run("const q = document.getElementById('q'); q.focus(); q.select(); q.scrollIntoView({ block: 'nearest' })") }
    @objc func openSection(_ item: NSMenuItem) { run("document.getElementById('\(item.representedObject as! String)').click()") }
    @objc func zoomIn() { setZoom(web.pageZoom + 0.1) }
    @objc func zoomOut() { setZoom(web.pageZoom - 0.1) }
    @objc func actualSize() { setZoom(1) }
    func setZoom(_ z: CGFloat) {
        web.pageZoom = min(2, max(0.6, (z * 10).rounded() / 10))
        UserDefaults.standard.set(web.pageZoom, forKey: "pageZoom")
    }

    func buildMenu() {
        let bar = NSMenu()
        func submenu(_ title: String, _ items: [NSMenuItem]) -> NSMenu {
            let menu = NSMenu(title: title)
            items.forEach(menu.addItem)
            let holder = NSMenuItem()
            holder.submenu = menu
            bar.addItem(holder)
            return menu
        }
        func item(_ title: String, _ action: Selector?, _ key: String = "", _ mods: NSEvent.ModifierFlags = .command, target: AnyObject? = nil) -> NSMenuItem {
            let i = NSMenuItem(title: title, action: action, keyEquivalent: key)
            i.keyEquivalentModifierMask = mods
            i.target = target
            return i
        }

        _ = submenu(appName, [
            item("About \(appName)", #selector(NSApplication.orderFrontStandardAboutPanel(_:))),
            .separator(),
            item("Hide \(appName)", #selector(NSApplication.hide(_:)), "h"),
            item("Hide Others", #selector(NSApplication.hideOtherApplications(_:)), "h", [.command, .option]),
            item("Show All", #selector(NSApplication.unhideAllApplications(_:))),
            .separator(),
            item("Quit \(appName)", #selector(NSApplication.terminate(_:)), "q"),
        ])
        _ = submenu("File", [item("New Quick Note", #selector(quickNote), "n", target: self)])
        _ = submenu("Edit", [
            item("Undo", Selector(("undo:")), "z"),
            item("Redo", Selector(("redo:")), "z", [.command, .shift]),
            .separator(),
            item("Cut", #selector(NSText.cut(_:)), "x"),
            item("Copy", #selector(NSText.copy(_:)), "c"),
            item("Paste", #selector(NSText.paste(_:)), "v"),
            item("Select All", #selector(NSText.selectAll(_:)), "a"),
            .separator(),
            item("Search LOs and Drugs", #selector(findInApp), "f", target: self),
        ])
        _ = submenu("View", [
            item("Zoom In", #selector(zoomIn), "=", target: self),
            item("Zoom Out", #selector(zoomOut), "-", target: self),
            item("Actual Size", #selector(actualSize), "0", target: self),
            .separator(),
            item("Enter Full Screen", #selector(NSWindow.toggleFullScreen(_:)), "f", [.command, .control]),
        ])
        var sections: [NSMenuItem] = []
        for (n, (title, id)) in [("Medicine", "yr-med"), ("ICM", "yr-icm"), ("Anatomy", "yr-anat"), ("Drugs", "yr-drugs"), ("Quiz", "yr-quiz"), ("My Notes", "yr-mine"), ("Progress", "open-progress"), ("Mastered", "go-mastered")].enumerated() {
            let i = item(title, #selector(openSection(_:)), String(n + 1), target: self)
            i.representedObject = id
            sections.append(i)
        }
        let home = item("Home", #selector(openSection(_:)), "h", [.command, .shift], target: self)
        home.representedObject = "go-home"
        _ = submenu("Go", [home, item("Back", #selector(goBack), "[", target: self), item("Forward", #selector(goForward), "]", target: self), .separator()] + sections)
        let windowMenu = submenu("Window", [
            item("Minimize", #selector(NSWindow.performMiniaturize(_:)), "m"),
            item("Zoom", #selector(NSWindow.performZoom(_:))),
            item("Close", #selector(NSWindow.performClose(_:)), "w"),
        ])
        NSApp.mainMenu = bar
        NSApp.windowsMenu = windowMenu
    }
}

MainActor.assumeIsolated {
    let app = NSApplication.shared
    let delegate = AppDelegate()
    app.delegate = delegate
    app.setActivationPolicy(.regular)
    app.run()
}
