import AppKit
import WebKit
// Loads a page in WKWebView (the Mac app's engine) and runs an async JS function body from a file; prints its result.
final class D: NSObject, WKNavigationDelegate { var done = false; func webView(_ w: WKWebView, didFinish n: WKNavigation!) { done = true } }
MainActor.assumeIsolated {
  let app = NSApplication.shared; app.setActivationPolicy(.accessory)
  let cfg = WKWebViewConfiguration(); cfg.websiteDataStore = .nonPersistent()  // fresh storage every run
  let wv = WKWebView(frame: NSRect(x: 0, y: 0, width: 1200, height: 900), configuration: cfg)
  let win = NSWindow(contentRect: NSRect(x: -3000, y: 0, width: 1200, height: 900), styleMask: [.titled], backing: .buffered, defer: false)
  win.contentView = wv; win.orderFront(nil); win.makeKey(); win.makeFirstResponder(wv)
  let d = D(); wv.navigationDelegate = d
  let url = URL(fileURLWithPath: CommandLine.arguments[1])
  wv.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
  while !d.done { RunLoop.main.run(until: Date().addingTimeInterval(0.05)) }
  let js = try! String(contentsOfFile: CommandLine.arguments[2], encoding: .utf8)
  var result: String? = nil
  wv.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { r in
    switch r { case .success(let v): result = "\(v)"; case .failure(let e): result = "ERROR \(e)" }
  }
  let end = Date().addingTimeInterval(60)
  while result == nil && Date() < end { RunLoop.main.run(until: Date().addingTimeInterval(0.05)) }
  print(result ?? "timeout")
}
