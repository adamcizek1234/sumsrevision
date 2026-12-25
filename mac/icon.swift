// Draws the app icon (white stethoscope on the app's blue) into an .iconset folder for iconutil.
// Usage: icon <output.iconset> [--windows]   (--windows: fuller tile, no macOS drop shadow)
import AppKit

let out = URL(fileURLWithPath: CommandLine.arguments[1])
let windows = CommandLine.arguments.contains("--windows")
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)

func render(_ px: Int) -> Data {
    let s = CGFloat(px)
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: px, pixelsHigh: px, bitsPerSample: 8, samplesPerPixel: 4,
                               hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)

    // macOS icon grid: an 824/1024 rounded square, centred, with a soft drop shadow.
    let inset = windows ? s * 24 / 1024 : s * 100 / 1024
    let tile = NSRect(x: inset, y: windows ? inset : inset * 1.15, width: s - 2 * inset, height: s - 2 * inset)
    let shape = NSBezierPath(roundedRect: tile, xRadius: tile.width * 0.225, yRadius: tile.width * 0.225)
    let shadow = NSShadow()
    shadow.shadowColor = NSColor.black.withAlphaComponent(0.28)
    shadow.shadowBlurRadius = s * 0.025
    shadow.shadowOffset = NSSize(width: 0, height: -s * 0.012)
    if !windows { shadow.set() }
    NSColor(srgbRed: 0.17, green: 0.29, blue: 0.62, alpha: 1).setFill()
    shape.fill()
    NSShadow().set()
    NSGradient(starting: NSColor(srgbRed: 0.27, green: 0.43, blue: 0.82, alpha: 1),
               ending: NSColor(srgbRed: 0.11, green: 0.19, blue: 0.45, alpha: 1))!.draw(in: shape, angle: -90)

    if let symbol = NSImage(systemSymbolName: "stethoscope", accessibilityDescription: nil)?
        .withSymbolConfiguration(.init(pointSize: s * (windows ? 0.48 : 0.40), weight: .semibold)) {
        let white = NSImage(size: symbol.size, flipped: false) { r in
            symbol.draw(in: r)
            NSColor.white.set()
            r.fill(using: .sourceAtop)
            return true
        }
        let z = white.size
        white.draw(in: NSRect(x: tile.midX - z.width / 2, y: tile.midY - z.height / 2, width: z.width, height: z.height))
    }

    NSGraphicsContext.restoreGraphicsState()
    return rep.representation(using: .png, properties: [:])!
}

for base in [16, 32, 128, 256, 512] {
    try! render(base).write(to: out.appendingPathComponent("icon_\(base)x\(base).png"))
    try! render(base * 2).write(to: out.appendingPathComponent("icon_\(base)x\(base)@2x.png"))
}
