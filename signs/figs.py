"""Drawings for the Clinical signs page. draw(spec) turns the picture line of signs.md ("vf T T", "eyes horner") into an SVG.
Colours that must follow light and dark mode are classes styled in template.html (.sgf …); skin, eyes and retinas are fixed."""
import math, random, re

_n = 0
def _uid():
    global _n; _n += 1; return f"sg{_n}"
def _svg(w, h, body): return f'<svg class="sgf" viewBox="0 0 {w} {h}">{body}</svg>'
def t(x, y, s, c="", size=0): return f'<text x="{x}" y="{y}"{f" class={chr(34)}{c}{chr(34)}" if c else ""}{f" style={chr(34)}font-size:{size}px{chr(34)}" if size else ""}>{s}</text>'
def p(d, c="i", x=""): return f'<path class="{c}" d="{d}"{x}/>'
def f_(d, fill, x=""): return f'<path d="{d}" fill="{fill}"{x}/>'
def circ(x, y, r, fill="none", x_=""): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"{x_}/>'
def r1(v): return f"{v:.1f}".rstrip("0").rstrip(".")
SKIN, SKIN2, SKINL = "#e6bd98", "#c9976e", "#8a5a3a"

# ---------- Visual fields: what the patient sees, left eye on the left ----------
SEEN, LOST = "#f6f1e4", "#39424c"
def _field(cx, eye, k):
    R, cy = 62, 72; i = _uid(); out = f'<clipPath id="{i}"><circle cx="{cx}" cy="{cy}" r="{R}"/></clipPath>' + circ(cx, cy, R, SEEN)
    side = {"T": -1 if eye == "L" else 1, "N": 1 if eye == "L" else -1, "L": -1, "R": 1}
    s = ""
    for part in k.split("+"):
        if part == "-": continue
        if part == "all": s += circ(cx, cy, R, LOST)
        elif part in side: s += f'<rect x="{cx if side[part] > 0 else cx - R}" y="{cy - R}" width="{R}" height="{2 * R}" fill="{LOST}"/>'
        elif part in ("UL", "UR", "DL", "DR"): s += f'<rect x="{cx if part[1] == "R" else cx - R}" y="{cy - R if part[0] == "U" else cy}" width="{R}" height="{R}" fill="{LOST}"/>'
        elif part in ("Ls", "Rs"):   # half lost with the centre spared
            q = -1 if part == "Ls" else 1; s += f_(f"M{cx} {cy - R}A{R} {R} 0 0 {1 if q > 0 else 0} {cx} {cy + R}V{cy + 15}A15 15 0 0 {0 if q > 0 else 1} {cx} {cy - 15}Z", LOST)
        elif part == "low": s += f'<rect x="{cx - R}" y="{cy}" width="{2 * R}" height="{R}" fill="{LOST}"/>'
        elif part == "centre": s += circ(cx, cy, 19, LOST)
        elif part == "tunnel": s += f_(f"M{cx - R} {cy}a{R} {R} 0 1 0 {2 * R} 0a{R} {R} 0 1 0 {-2 * R} 0ZM{cx - 17} {cy}a17 17 0 1 1 34 0a17 17 0 1 1 -34 0Z", LOST, ' fill-rule="evenodd"')
        elif part == "arc":   # from the blind spot, arching over the centre to the nasal side
            q = side["T"]; bx = cx + q * 21; nx = cx - q * 44
            s += f_(f"M{bx - q * 1} {cy + 7}Q{bx + q * 6} {cy - 44} {cx - q * 4} {cy - 43}Q{nx + q * 2} {cy - 40} {nx} {cy}L{nx + q * 20} {cy}Q{nx + q * 20} {cy - 18} {cx - q * 2} {cy - 20}Q{bx - q * 8} {cy - 18} {bx - q * 8} {cy + 4}Z", LOST)
        elif part == "blind": s += f'<ellipse cx="{cx + side["T"] * 23}" cy="{cy + 5}" rx="13" ry="17" fill="{LOST}"/>'
    out += f'<g clip-path="url(#{i})">{s}</g>'
    if not any(x in k for x in ("all", "blind", "arc")) and not (k in ("T", "L", "R", "Ls", "Rs") and side.get(k[0]) == side["T"]) and k != "tunnel" and not (k == "low"): out += f'<ellipse cx="{cx + side["T"] * 21}" cy="{cy + 4}" rx="3.4" ry="4.6" fill="{LOST}"/>'
    return out + f'<path d="M{cx - R} {cy}H{cx + R}M{cx} {cy - R}V{cy + R}" stroke="#8b96a1" stroke-width=".9" stroke-dasharray="3 3"/>' + circ(cx, cy, 2.2, "#c2412f") + circ(cx, cy, R, "none", ' class="mm"') + t(cx, 152, "Left eye" if eye == "L" else "Right eye")
def vf(l, r): return _svg(300, 160, _field(78, "L", l) + _field(222, "R", r))

def path():
    """The visual pathway from above, with lesion sites A to F on the right side."""
    L, R = "#2f7fc4", "#d2703a"; o = ""   # blue: the left half of what is seen; orange: the right half
    line = lambda d, c, w=5: f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
    for cx in (92, 228): o += circ(cx, 42, 24, "#fbfaf6", ' class="mm"') + f'<ellipse cx="{cx}" cy="20" rx="9" ry="4" fill="#6d9ab5"/>'
    # each retina: its left half sees the right field, its right half the left field
    o += line("M76 58A22 22 0 0 0 91 65", R, 4) + line("M93 65A22 22 0 0 0 108 58", L, 4) + line("M212 58A22 22 0 0 0 227 65", R, 4) + line("M229 65A22 22 0 0 0 244 58", L, 4)
    # left eye: outer half (right field) stays left; nose half (left field) crosses to the right
    o += line("M89 67L89 80Q90 96 128 116Q138 122 132 140L112 176", R) + line("M95 67L95 80Q96 92 150 112Q184 124 188 142L208 176", L)
    o += line("M231 67L231 80Q230 96 192 116Q182 122 194 140L214 173", L) + line("M225 67L225 80Q224 92 170 112Q136 124 126 138L106 173", R)
    for cx in (106, 214): o += f'<ellipse cx="{cx}" cy="182" rx="13" ry="9" class="ff mm"/>'
    # radiations: the outer loop (Meyer's, upper field) and the inner, parietal one (lower field)
    for s, c in ((-1, R), (1, L)):
        x = lambda v: r1(160 + s * v)
        o += line(f"M{x(58)} 190Q{x(66)} 226 {x(16)} 262", c) + line(f"M{x(66)} 186Q{x(112)} 190 {x(100)} 226Q{x(86)} 262 {x(18)} 274", c)
        o += f'<path d="M{x(2)} 252Q{x(30)} 250 {x(26)} 272Q{x(22)} 288 {x(2)} 288Z" class="ff mm"/>' + line(f"M{x(8)} 262V278", c, 6)
    def mark(x, y, s): return f'<circle cx="{x}" cy="{y}" r="9.5" class="fs bb"/>' + t(x, y + 4, s, "lt")
    o += mark(250, 84, "A") + p("M241 84H236", "b") + mark(160, 92, "B") + p("M160 102V107", "b") + mark(218, 146, "C") + p("M209 148L201 151", "b") + mark(275, 206, "D") + p("M265 208L261 210", "b") + mark(186, 214, "E") + p("M194 219L201 224", "b") + mark(204, 288, "F") + p("M195 284L186 279", "b")
    o += t(92, 12, "Left eye") + t(228, 12, "Right eye") + t(66, 185, "LGN") + t(258, 185, "") + t(36, 244, "Temporal", "", 10) + t(36, 256, "lobe", "", 10) + t(118, 304, "Occipital lobe", "", 10)
    return _svg(320, 312, o)

# ---------- Eyes, as you face the patient (their right eye on your left) ----------
def eye(cx, cy, droop=0, pup=6.5, dx=0, dy=0, up=44, brow=0, lid=0):
    i = _uid(); shape = f"M{cx - 46} {cy}Q{cx} {cy - up} {cx + 46} {cy}Q{cx} {cy + 40} {cx - 46} {cy}Z"
    o = f'<clipPath id="{i}"><path d="{shape}"/></clipPath>' + f_(shape, "#fdfcf8") + f'<g clip-path="url(#{i})">'
    o += circ(cx + dx, cy + dy, 17.5, "#5d92ae") + circ(cx + dx, cy + dy, 17.5, "none", ' stroke="#33596e" stroke-width="1.5"') + circ(cx + dx, cy + dy, pup, "#15181b") + circ(cx + dx + 5, cy + dy - 6, 2.3, "#fff", ' opacity=".85"')
    if droop: o += f_(f"M{cx - 50} {cy - 40}H{cx + 50}L{cx + 46} {cy}Q{cx} {r1(cy - up + droop * 72)} {cx - 46} {cy}Z", SKIN)
    o += "</g>"
    y = cy - up + droop * 72
    o += f'<path d="M{cx - 46} {cy}Q{cx} {r1(y)} {cx + 46} {cy}" fill="none" stroke="#4a2f1f" stroke-width="2.6" stroke-linecap="round"/><path d="M{cx - 46} {cy}Q{cx} {cy + 40} {cx + 46} {cy}" fill="none" stroke="{SKINL}" stroke-width="1.4"/>'
    o += f'<path d="M{cx - 40} {cy - 13}Q{cx} {cy - 48 + droop * 8} {cx + 40} {cy - 13}" fill="none" stroke="{SKIN2}" stroke-width="1.6"/>'
    return o + f'<path d="M{cx - 42} {cy - 34 + brow}Q{cx} {cy - 58 + brow} {cx + 42} {cy - 34 + brow}" fill="none" stroke="#5a3b27" stroke-width="6" stroke-linecap="round" opacity=".8"/>'
def _pair(l, r, h=112, extra="", tilt=0, labels=True, cy=66):
    """l and r: the patient's left and right eye (keyword dicts)."""
    i = _uid(); g = eye(82, cy, **r) + eye(218, cy, **l) + f'<path d="M140 {cy + 26}Q150 {cy + 34} 160 {cy + 26}" fill="none" stroke="{SKIN2}" stroke-width="2"/>' + extra
    if tilt: g = f'<g transform="rotate({tilt} 150 {cy})">{g}</g>'
    return f'<clipPath id="{i}"><rect width="300" height="{h}" rx="12"/></clipPath><g clip-path="url(#{i})"><rect width="300" height="{h}" fill="{SKIN}"/>{g}</g>' + (t(82, h + 17, "Patient's right") + t(218, h + 17, "Patient's left") if labels else "")
def _arrow(x1, y1, x2, y2, c="b"):
    a = math.atan2(y2 - y1, x2 - x1); h = 7
    return p(f"M{r1(x1)} {r1(y1)}L{r1(x2)} {r1(y2)}M{r1(x2 - h * math.cos(a - .5))} {r1(y2 - h * math.sin(a - .5))}L{r1(x2)} {r1(y2)}L{r1(x2 - h * math.cos(a + .5))} {r1(y2 - h * math.sin(a + .5))}", c)
def _torch(x, y): return f'<g transform="translate({x} {y})"><path d="M-6 0L-24 -16H24L6 0Z" fill="#ffe28a" opacity=".85" transform="rotate(180)"/><rect x="-7" y="0" width="14" height="8" rx="2" fill="#555"/><rect x="-5" y="8" width="10" height="17" rx="3" fill="#777"/></g>'
def eyes(k):
    look = lambda s: t(150, 143, s)
    if k == "normal": return _svg(300, 136, _pair({}, {}))
    if k == "horner": return _svg(300, 136, _pair(dict(droop=.26, pup=3.4), {}))
    if k == "third": return _svg(300, 136, _pair({}, dict(droop=.44, pup=11, dx=-15, dy=9, brow=-6)))
    if k == "sixth": return _svg(300, 150, _pair(dict(dx=0), dict(dx=19)) + look("Asked to look to their left"))
    if k == "fourth": return _svg(300, 136, _pair({}, dict(dx=7, dy=-9), tilt=11))
    if k == "ino": return _svg(300, 150, _pair(dict(dx=0), dict(dx=-19), extra=_arrow(52, 104, 34, 104, "dk") + _arrow(58, 104, 76, 104, "dk")) + look("Asked to look to their right"))
    if k == "blown": return _svg(300, 136, _pair(dict(pup=5), dict(pup=13.5)))
    if k == "pinpoint": return _svg(300, 136, _pair(dict(pup=1.7), dict(pup=1.7)))
    if k == "graves": return _svg(300, 136, _pair(dict(up=66, dy=1), dict(up=66, dy=1)))
    if k in ("rapd", "argyll"):
        row = lambda y, a, b: f'<g transform="translate(0 {y})">{_pair(a, b, 112, labels=False, cy=56)}</g>'
        if k == "rapd": return _svg(300, 282, row(0, dict(pup=4), dict(pup=4)) + _torch(82, 84) + t(150, 128, "Light on the right eye") + row(138, dict(pup=9.5), dict(pup=9.5)) + _torch(218, 222) + t(150, 266, "Light swung to the left eye"))
        return _svg(300, 282, row(0, dict(pup=6), dict(pup=6)) + _torch(82, 84) + _torch(218, 84) + t(150, 128, "Shining a light") + row(138, dict(pup=2.6, dx=-9), dict(pup=2.6, dx=9)) + t(150, 266, "Looking at a near finger"))

# ---------- Face, tongue and palate ----------
def face(k):
    """umn / lmn: weakness of the patient's left side (your right)."""
    o = f'<path d="M110 8C58 8 42 52 44 96C46 150 78 196 110 196S174 150 176 96C178 52 162 8 110 8Z" fill="{SKIN}" stroke="{SKINL}" stroke-width="1.6"/>'
    ln = lambda d, w=2, c=SKINL: f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
    for y in (28, 36, 44): o += ln(f"M66 {y + 4}Q86 {y - 3} 106 {y + 2}") + ("" if k == "lmn" else ln(f"M114 {y + 2}Q134 {y - 3} 154 {y + 4}"))
    o += ln("M62 62Q80 50 98 60", 5, "#5a3b27") + (ln("M122 66Q140 60 158 70", 5, "#5a3b27") if k == "lmn" else ln("M122 60Q140 50 158 62", 5, "#5a3b27"))
    o += ln("M66 82Q82 91 98 82", 3, "#4a2f1f") + ln("M70 87L67 91M82 89V94M93 87L96 91", 1.4, "#4a2f1f")   # screwed shut
    if k == "lmn": o += f_("M122 82Q140 71 158 82Q140 93 122 82Z", "#fdfcf8", ' stroke="#4a2f1f" stroke-width="1.8"') + circ(140, 80, 6.5, "#5d92ae") + circ(140, 80, 2.8, "#15181b")
    else: o += ln("M122 82Q138 91 154 82", 3, "#4a2f1f") + ln("M126 87L123 91M138 89V94M149 87L152 91", 1.4, "#4a2f1f")
    o += ln("M110 78V112Q100 120 104 122M110 122Q118 122 117 116") + ln("M86 118Q72 130 74 148", 2.4)
    o += f_("M78 142Q96 152 114 153Q134 156 148 168Q128 168 112 164Q92 160 78 142Z", "#fff", ' stroke="#a04a44" stroke-width="2.6" stroke-linejoin="round"')
    return _svg(220, 222, o + t(78, 214, "Patient's right", "", 10) + t(150, 214, "Patient's left", "", 10))
def tongue():
    o = f'<rect width="220" height="170" rx="12" fill="{SKIN}"/><path d="M34 62Q110 18 186 62Q176 130 110 138Q44 130 34 62Z" fill="#5c1f22" stroke="#b7605a" stroke-width="7" stroke-linejoin="round"/><path d="M58 58Q110 34 162 58L158 68Q110 50 62 68Z" fill="#fbf8ef"/>'
    o += '<path d="M78 92Q80 70 110 72Q138 74 142 96Q160 122 168 146Q170 162 152 162Q132 160 118 140Q84 128 78 92Z" fill="#e58a8a" stroke="#b45a5e" stroke-width="2"/><path d="M108 80Q124 108 152 152" fill="none" stroke="#b45a5e" stroke-width="2"/><path d="M140 104Q146 108 144 114M148 120Q154 122 153 129M132 100Q137 103 136 108" fill="none" stroke="#a84a50" stroke-width="2"/>'
    return _svg(220, 192, o + t(54, 185, "Patient's right", "", 10) + t(166, 185, "Patient's left", "", 10))
def palate():
    o = f'<rect width="220" height="170" rx="12" fill="{SKIN}"/><path d="M30 78Q40 18 110 18T190 78Q188 152 110 154Q32 152 30 78Z" fill="#c9676a" stroke="#b7605a" stroke-width="7"/><path d="M50 60Q110 20 170 60" fill="none" stroke="#fbf8ef" stroke-width="9"/>'
    o += '<path d="M64 118Q58 60 92 62Q104 62 104 74Q132 78 150 90Q160 100 158 118Z" fill="#7a2c30"/><path d="M92 62Q104 62 103 74Q94 92 86 98Q78 98 82 88Q92 76 92 62Z" fill="#e08a8a" stroke="#a84a50" stroke-width="1.6"/><path d="M52 122Q110 100 168 122Q166 152 110 153Q54 152 52 122Z" fill="#e58a8a" stroke="#b45a5e" stroke-width="2"/>'
    return _svg(220, 192, o + _arrow(122, 58, 104, 58, "dk") + t(54, 185, "Patient's right", "", 10) + t(166, 185, "Patient's left", "", 10))

# ---------- Neck vein waves and heart sounds ----------
def jvp(k):
    """One beat is 120 wide: a wave before S1, c just after, v before the fall after S2."""
    beat = {"normal": [(0, 0), (10, 26), (22, 6), (32, 13), (46, -8), (72, 18), (90, -2), (120, 0)], "noa": [(0, 2), (12, 2), (24, 3), (32, 12), (46, 0), (72, 20), (90, -2), (120, 2)],
            "gianta": [(0, 0), (12, 56), (24, 8), (32, 14), (46, -6), (72, 18), (90, 2), (120, 0)], "giantv": [(0, 4), (10, 18), (20, 12), (34, 34), (62, 58), (74, 54), (90, -4), (120, 4)]}
    n = 3; x0, y0 = 14, 92; pts = []
    for b in range(n):
        B = beat["normal" if k == "cannon" else k]
        if k == "cannon" and b == 1: B = [(0, 0), (12, 4), (26, 20), (38, 66), (50, 8), (72, 18), (90, -2), (120, 0)]
        pts += [(x0 + b * 120 + x, y0 - y) for x, y in B[:-1]]
    pts.append((x0 + 360, y0))
    d = f"M{pts[0][0]} {pts[0][1]}"
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]): m = (x1 + x2) / 2; d += f"C{r1(m)} {r1(y1)} {r1(m)} {r1(y2)} {r1(x2)} {r1(y2)}"
    o = p(d, "a w3")
    for b in range(n):
        X = x0 + b * 120; o += p(f"M{X + 26} 118V134", "i w3") + p(f"M{X + 76} 120V134", "i w3") + t(X + 26, 148, "S1") + t(X + 76, 148, "S2")
        if k == "normal": o += t(X + 10, 58, "a", "lt") + t(X + 36, 72, "c", "lt") + t(X + 74, 66, "v", "lt") + t(X + 50, 112, "x") + t(X + 92, 108, "y")
    return _svg(388, 154, o)
def murmur(k):
    S1, S2, S1b, y = 40, 140, 300, 70
    def bar(x, h=30, c="i w4"): return p(f"M{x} {y - h}V{y + h}", c)
    o = p(f"M10 {y}H330", "m") + bar(S1) + bar(S2) + bar(S1b)
    def hatch(x1, x2, amp):
        d = f"M{x1} {y}"; n = int((x2 - x1) / 3)
        for i in range(n + 1): x = x1 + (x2 - x1) * i / n; a = amp((x - x1) / (x2 - x1)); d += f"L{r1(x)} {r1(y - a if i % 2 else y + a)}"
        return p(d, "b")
    if k == "as": o += hatch(50, 132, lambda u: 25 * math.sin(math.pi * u) + 1)
    if k == "mr": o += hatch(43, 138, lambda u: 16)
    if k == "ar": o += hatch(143, 238, lambda u: 24 * (1 - u) + 1)
    if k == "ms": o += p(f"M160 {y - 20}V{y + 20}", "a w3") + t(160, 116, "snap") + hatch(174, 296, lambda u: 14 - 7 * math.sin(math.pi * min(1, u / .8)) + (9 * max(0, (u - .8) / .2)))
    if k == "mvp": o += p(f"M88 {y - 20}V{y + 20}", "a w3") + t(88, 116, "click") + hatch(94, 138, lambda u: 6 + 12 * u)
    if k == "pda": o += hatch(43, 296, lambda u: 7 + 18 * math.exp(-((u - .38) / .2) ** 2))
    if k == "s3": o += bar(172, 16, "b w4")
    if k == "s4": o += bar(272, 16, "b w4")
    return _svg(340, 126, o + "".join(t(x, 116, s) for x, s in ((S1, "S1"), (S2, "S2"), (S1b, "S1"))) + (t(90, 14, "systole", "", 10) + t(220, 14, "diastole", "", 10)))

# ---------- Chest: patient's right on your left, as on a film ----------
def chest(k):
    sh = {"tension": 16, "collapse": -14}.get(k, 0)   # everything in the middle shifts; the problem is on the patient's right
    i = _uid(); lungR = "M112 44C84 46 58 90 54 158Q54 176 72 172Q104 160 128 168Q134 120 130 74Q128 44 112 44Z"
    lungL = "M188 44C216 46 242 90 246 158Q246 176 228 172Q196 160 172 168Q166 120 170 74Q172 44 188 44Z"
    o = '<path d="M118 14C116 30 70 34 46 58C30 100 32 160 34 198H266C268 160 270 100 254 58C230 34 184 30 182 14" class="ff mm"/>'
    air, dark = "#a9cbe3", "#31404f"
    if k == "collapse": lungR = "M118 92C100 96 92 130 90 156Q92 170 104 164Q116 158 128 164Q134 130 130 104Q126 92 118 92Z"
    if k in ("simple", "tension"):
        full = "M112 44C84 46 56 90 50 164Q52 186 76 184Q108 180 126 184Q134 120 130 74Q128 44 112 44Z" if k == "tension" else lungR
        o += f_(full, dark, ' stroke="#1d2833" stroke-width="1.6"')
        o += f_("M126 84C108 90 102 118 106 140Q116 150 128 142Q134 110 126 84Z" if k == "tension" else "M116 58C96 66 78 100 76 152Q80 164 98 158Q116 152 128 158Q134 120 130 78Q126 56 116 58Z", air, ' stroke="#587d98" stroke-width="1.6"')
    else: o += f_(lungR, air, ' stroke="#587d98" stroke-width="1.6"')
    g = f_(lungL, air, ' stroke="#587d98" stroke-width="1.6"')
    if k == "tension": g = f'<g transform="translate(222 0) scale(.9 1) translate(-218 0)">{g}</g>'
    o += g
    if k == "effusion": o += f'<clipPath id="{i}"><path d="{lungR}"/></clipPath><path d="M50 104Q92 146 134 134V190H50Z" fill="#e0b64f" clip-path="url(#{i})" opacity=".95"/>'
    if k == "consolidation": o += f'<clipPath id="{i}"><path d="{lungR}"/></clipPath><g clip-path="url(#{i})"><path d="M50 122Q90 112 134 124V178H50Z" fill="#f3f3ee"/><path d="M128 126L104 138L84 154M104 138L98 158M116 132L114 156" stroke="#587d98" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>'
    # trachea and heart
    o += f'<path d="M150 6L{150 + sh * .9} 66M{150 + sh * .9} 66L{128 + sh * .5} 90M{150 + sh * .9} 66L{172 + sh * .5} 90" fill="none" stroke="#8a97a3" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M150 6L{150 + sh * .9} 66M{150 + sh * .9} 66L{128 + sh * .5} 90M{150 + sh * .9} 66L{172 + sh * .5} 90" fill="none" stroke="#eef2f5" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
    o += f'<path d="M{138 + sh} 104C{122 + sh} 128 {128 + sh} 164 {152 + sh} 168C{184 + sh} 172 {206 + sh} 160 {198 + sh} 144C{188 + sh} 118 {168 + sh} 100 {138 + sh} 104Z" fill="#c9675c" stroke="#8f3f38" stroke-width="1.6" opacity=".95"/>'
    o += p("M44 184Q90 " + ("190" if k == "tension" else "150" if k != "collapse" else "136") + " 138 176M166 176Q212 150 258 184", "i")
    return _svg(300, 226, o + t(78, 216, "Patient's right") + t(222, 216, "Patient's left"))
def breath(k):
    y, d, x = 60, "M8 60", 8.0
    def wave(w, a):
        nonlocal d, x
        d += f"C{r1(x + w * .18)} {y - a} {r1(x + w * .32)} {y - a} {r1(x + w / 2)} {y}S{r1(x + w * .82)} {r1(y + a * .6)} {r1(x + w)} {y}"; x += w
    def flat(w):
        nonlocal d, x
        x += w; d += f"H{r1(x)}"
    if k == "normal": [wave(38, 20) for _ in range(9)]
    if k == "kussmaul": [wave(22, 46) for _ in range(16)]
    if k == "cheyne":
        for _ in range(2): [wave(15, a) for a in (8, 18, 30, 42, 46, 40, 28, 16, 7)]; flat(38)
    if k == "biot":
        for n, a, g in ((4, 32, 46), (3, 30, 30), (5, 34, 54), (2, 28, 20)): [wave(13, a) for _ in range(n)]; flat(g)
    if k == "slow": [wave(86, 18) for _ in range(4)]
    return _svg(364, 124, p("M8 60H356", "m") + p(d, "a w3") + t(30, 118, "") + t(182, 118, "time"))

# ---------- Spinal cord and patterns of lost feeling ----------
def cord(k):
    i = _uid(); cx = 150; out = "M150 22C74 22 40 62 42 100C44 146 92 176 150 176S256 146 258 100C260 62 226 22 150 22Z"
    # the back of the cord is at the top
    o = f'<clipPath id="{i}"><path d="{out}"/></clipPath><path d="{out}" class="ff"/>'
    DC = "M150 24V92L128 78Q120 50 104 30Q126 22 150 24Z"; DCr = "M150 24V92L172 78Q180 50 196 30Q174 22 150 24Z"
    CSl, CSr = "M66 66Q88 58 104 80Q100 104 78 108Q56 96 66 66Z", "M234 66Q212 58 196 80Q200 104 222 108Q244 96 234 66Z"
    STl, STr = "M58 122Q80 114 100 132Q112 156 104 164Q74 152 58 122Z", "M242 122Q220 114 200 132Q188 156 196 164Q226 152 242 122Z"
    o += f'<g clip-path="url(#{i})">' + "".join(f_(x, c) for x, c in ((DC, "#7fb2dd"), (DCr, "#7fb2dd"), (CSl, "#e6a06a"), (CSr, "#e6a06a"), (STl, "#8cc79c"), (STr, "#8cc79c"))) + "</g>"
    o += f_("M118 44Q132 74 140 92H160Q168 74 182 44Q190 48 184 66Q176 88 176 100Q196 108 192 134Q184 150 172 138Q164 118 150 116Q136 118 128 138Q116 150 108 134Q104 108 124 100Q124 88 116 66Q110 48 118 44Z", "#b9b2bd", ' stroke="#857d8b" stroke-width="1"') + circ(150, 104, 3, "#fff", ' stroke="#857d8b"')
    dm = {"half": "M150 0H300V200H150Z", "anterior": "M0 84H300V200H0Z", "posterior": "M100 0H200V60L176 92H124L100 60Z", "central": "M150 72Q196 72 196 106Q196 138 150 138T104 106Q104 72 150 72Z", "all": "M0 0H300V200H0Z"}.get(k)
    if k == "anterior": dm = "M40 60Q92 62 112 86Q150 92 188 86Q208 62 260 60V200H40Z"
    if dm: o += f'<g clip-path="url(#{i})"><path d="{dm}" class="dmg"/></g>'
    o += f'<path d="{out}" class="i"/>' + t(150, 14, "Back") + t(150, 192, "Front")
    o += t(150, 46, "Fine touch,", "on", 9) + t(150, 57, "position", "on", 9) + t(80, 88, "Power", "on", 9) + t(220, 88, "Power", "on", 9) + t(82, 139, "Pain", "on", 9) + t(218, 139, "Pain", "on", 9)
    return _svg(300, 200, o + t(28, 104, "Left", "", 10) + t(276, 104, "Right", "", 10))
def body(k):
    """Front view (or back for saddle). The patient's right is on your left."""
    i = _uid(); H = "M80 8a14 16 0 1 0 .1 0Z"
    B = "M73 38Q50 42 46 58L34 112L28 142Q26 150 32 151Q37 151 38 144L46 114L56 78L58 118Q54 150 56 180L58 222L50 232Q50 238 58 238H70L76 180L80 140L84 180L90 238H102Q110 238 110 232L102 222L104 180Q106 150 102 118L104 78L114 114L122 144Q123 151 128 151Q134 150 132 142L126 112L114 58Q110 42 87 38Z"
    o = f'<clipPath id="{i}"><path d="{B}"/><path d="{H}"/></clipPath><path d="{B}" class="ff mm"/><path d="{H}" class="ff mm"/>'
    z = lambda d, c="ls": f'<path d="{d}" class="{c}"/>'
    s = {"glove": z("M0 118H52V170H0ZM108 118H160V170H108ZM0 176H160V240H0Z"), "level": z("M56 92H104V120L160 176V240H0V176L56 120Z"),
         "hemi": z("M0 0H80V240H0Z"), "cape": z("M0 36H160V84H104V96H56V84H0Z") + z("M0 84H56V160H0ZM104 84H160V160H104Z"),
         "saddle": z("M62 118Q80 108 98 118L96 160L84 150L80 142L76 150L64 160Z"),
         "brown": z("M80 92H104V120L112 176V240H80Z", "ls") + z("M56 92H80V240H48V176L56 120Z", "lp")}[k]
    o += f'<g clip-path="url(#{i})">{s}</g>'
    if k == "saddle": o += p("M80 140V152M62 122Q70 130 79 126M98 122Q90 130 81 126", "m")
    cap = {"saddle": "From behind"}.get(k, "From in front")
    o += t(80, 256, cap)
    w = 160
    if k == "brown":
        w = 300; o += f'<rect x="150" y="96" width="13" height="13" rx="3" class="lp"/><rect x="150" y="132" width="13" height="13" rx="3" class="ls"/>' + '<text x="170" y="106" class="st">Can’t feel a pinprick</text><text x="170" y="142" class="st">Weak, and can’t feel</text><text x="170" y="155" class="st">vibration or position</text>'
    return _svg(w, 264, o)

# ---------- Back of the eye: a right eye, disc on the nose side (your right) ----------
def fundus(k):
    rnd = random.Random(k); i = _uid(); cx = cy = 100; dx, dy = 142, 98; mx, my = 82, 104
    base = {"crao": "#ecd3b4", "normal": "#d9713a"}.get(k, "#d56c38")
    o = f'<radialGradient id="{i}g"><stop offset="0" stop-color="{base}"/><stop offset=".8" stop-color="{base}"/><stop offset="1" stop-color="{"#c79d74" if k == "crao" else "#a8461f"}"/></radialGradient><clipPath id="{i}"><circle cx="100" cy="100" r="92"/></clipPath><circle cx="100" cy="100" r="92" fill="url(#{i}g)"/><g clip-path="url(#{i})">'
    o += circ(mx, my, 15, "#b8481f", f' opacity="{0 if k == "crao" else .5}"')
    thin = k in ("crao", "rp"); fat = k == "crvo"
    ves = lambda d, w, c: f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
    V = ["M142 92C140 60 112 40 74 36C52 34 34 44 20 54", "M142 104C142 136 114 160 78 164C54 166 34 156 18 146", "M146 92C152 66 164 50 186 44", "M146 104C154 130 166 146 186 150", "M118 52C112 38 104 26 92 14", "M118 148C112 162 104 174 94 186"]
    A = ["M140 92C132 66 108 48 76 46C58 46 44 54 32 64", "M140 104C134 130 110 150 80 153C60 154 46 148 34 138", "M144 92C146 74 156 60 176 58", "M144 104C148 122 158 136 176 138"]
    wig = lambda d: re.sub(r"C([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)", lambda m: f"C{float(m[1]) + 12} {m[2]} {float(m[3]) - 14} {float(m[4]) + 12}", d)
    if k in ("crvo", "proliferative"): V = [wig(d) for d in V] if k == "crvo" else V
    o += "".join(ves(d, 1.4 if thin else 5 if fat else 3.6, "#7d1f1c") for d in V) + "".join(ves(d, 1 if thin else 2.2, "#b5352b") for d in A)
    def away(r0=0):
        while True:
            a, r = rnd.random() * 2 * math.pi, 86 * math.sqrt(rnd.random()); x, y = 100 + r * math.cos(a), 100 + r * math.sin(a)
            if math.hypot(x - dx, y - dy) > 22 and math.hypot(x - mx, y - my) > r0: return x, y, a
    flame = lambda x, y, a, s=1: f'<path d="M{r1(x)} {r1(y)}q{4 * s} {-2.6 * s} {15 * s} -1q{-6 * s} {3.6 * s} {-15 * s} 1Z" fill="#8e1512" transform="rotate({r1(math.degrees(a))} {r1(x)} {r1(y)})"/>'
    if k == "crvo":
        for _ in range(64): x, y, _a = away(); o += flame(x, y, math.atan2(y - dy, x - dx), rnd.uniform(.8, 1.5))
        for _ in range(16): x, y, _a = away(); o += circ(r1(x), r1(y), r1(rnd.uniform(1.6, 3.4)), "#8e1512")
    if k in ("background", "proliferative"):
        for _ in range(26): x, y, _a = away(); o += circ(r1(x), r1(y), r1(rnd.uniform(1, 2.8)), "#8e1512")
        for _ in range(4 if k == "background" else 2):
            x, y, _a = away(20)
            for _ in range(7): o += circ(r1(x + rnd.uniform(-9, 9)), r1(y + rnd.uniform(-7, 7)), r1(rnd.uniform(.9, 2)), "#f8e58a")
    if k == "proliferative":
        for a in range(0, 360, 24): r = math.radians(a); o += ves(f"M{r1(dx + 9 * math.cos(r))} {r1(dy + 9 * math.sin(r))}q{r1(9 * math.cos(r + .9))} {r1(9 * math.sin(r + .9))} {r1(13 * math.cos(r))} {r1(13 * math.sin(r))}t{r1(5 * math.cos(r - .8))} {r1(5 * math.sin(r - .8))}", 1.1, "#a3211c")
    if k == "hyper":
        for x, y in ((104, 58), (118, 142), (66, 62)): o += f'<ellipse cx="{x}" cy="{y}" rx="8" ry="5" fill="#fbf3dd" opacity=".95"/>'
        for x, y in ((96, 70), (124, 124), (164, 70), (110, 160), (60, 140), (170, 128)): o += flame(x, y, math.atan2(y - dy, x - dx), 1.2)
        for x, y in ((112, 49), (110, 153)): o += circ(x, y, 3.2, base)   # nipped where an artery crosses
    if k == "amd":
        for _ in range(34): a, r = rnd.random() * 2 * math.pi, 26 * math.sqrt(rnd.random()); o += circ(r1(mx + r * math.cos(a)), r1(my + r * math.sin(a)), r1(rnd.uniform(1.3, 3.1)), "#f6dd8c")
    if k == "crao": o += circ(mx, my, 7.5, "#c21f1b")
    # the disc
    if k == "papilloedema":
        o += circ(dx, dy, 25, "#f0b98a", ' opacity=".55"') + circ(dx, dy, 21, "#f2b48c", ' opacity=".8"') + "".join(ves(f"M{r1(dx + 9 * math.cos(math.radians(a)))} {r1(dy + 9 * math.sin(math.radians(a)))}L{r1(dx + 24 * math.cos(math.radians(a + 6)))} {r1(dy + 24 * math.sin(math.radians(a + 6)))}", .8, "#e79468") for a in range(0, 360, 15))
        for a in (20, 75, 160, 215, 300): r = math.radians(a); o += flame(dx + 19 * math.cos(r), dy + 19 * math.sin(r), r, .9)
    else:
        o += circ(dx, dy, 14.5, "#fbf7ee" if k == "atrophy" else "#f7d08a" if k != "crao" else "#f7e2bb", ' stroke="#e2a45c" stroke-width="1"') + (circ(dx, dy, 11.2, "#fffbe9") if k == "cup" else circ(dx, dy, 5, "#fff4d2") if k != "atrophy" else "")
        o += "".join(ves(d, w, c) for d, w, c in ((f"M{dx} {dy}Q{dx + 1} {dy - 8} {dx} {dy - 14}", 1.2 if thin else 3, "#7d1f1c"), (f"M{dx} {dy}Q{dx - 1} {dy + 8} {dx} {dy + 14}", 1.2 if thin else 3, "#7d1f1c"))) if k != "cup" else "".join(ves(d, 2.6, "#7d1f1c") for d in (f"M{dx + 6} {dy - 9}L{dx + 1} {dy - 14}", f"M{dx + 6} {dy + 9}L{dx + 1} {dy + 14}"))
    if k == "rp":
        for _ in range(40):
            a, r = rnd.random() * 2 * math.pi, rnd.uniform(58, 88); x, y = 100 + r * math.cos(a), 100 + r * math.sin(a)
            o += f'<path d="M{r1(x)} {r1(y)}l4 -3M{r1(x)} {r1(y)}l-3 -4M{r1(x)} {r1(y)}l-3 4M{r1(x)} {r1(y)}l4 3" stroke="#2c1a14" stroke-width="1.5" stroke-linecap="round"/>'
    return _svg(200, 200, o + "</g>" + circ(100, 100, 92, "none", ' class="mm"'))

# ---------- Eardrum: the patient's right ear (handle leans up and forwards, light at 5 o'clock) ----------
def drum(k):
    fill = {"aom": "#c93f35", "ome": "#cf9a4c"}.get(k, "#d9cfc3"); i = _uid()
    o = f'<circle cx="100" cy="100" r="92" fill="#5a3326"/><radialGradient id="{i}"><stop offset=".55" stop-color="{fill}"/><stop offset="1" stop-color="{"#8f1f1c" if k == "aom" else "#a9793c" if k == "ome" else "#b3a596"}"/></radialGradient><ellipse cx="100" cy="102" rx="68" ry="74" fill="url(#{i})" stroke="#8c6a55" stroke-width="4"/>'
    ham = '<path d="M112 38L104 60Q98 84 96 108" fill="none" stroke="#f3ead9" stroke-width="7" stroke-linecap="round"/><circle cx="113" cy="42" r="5" fill="#f3ead9"/>'
    if k == "aom": o += '<ellipse cx="100" cy="106" rx="50" ry="54" fill="#e2695c" opacity=".55"/><path d="M60 60Q74 82 66 110M140 62Q128 88 140 120M80 150Q100 138 124 150M100 34Q96 52 104 66" fill="none" stroke="#8f1f1c" stroke-width="2"/><path d="M72 84Q88 70 106 76" stroke="#f6b9ae" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'
    else:
        o += ham
        if k in ("normal", "perforation", "attic", "grommet"): o += '<path d="M98 112L128 156L108 166Z" fill="#fffdf4" opacity=".92"/>'
        if k == "ome": o += '<path d="M34 112Q100 124 166 110" fill="none" stroke="#7a4f1b" stroke-width="2"/><path d="M34 112Q100 124 166 110Q164 172 100 176Q38 172 34 112Z" fill="#a86a22" opacity=".55"/>' + "".join(circ(x, y, r, "#f3dcae", ' stroke="#7a4f1b" stroke-width="1.4" fill-opacity=".6"') for x, y, r in ((66, 102, 7), (82, 108, 5), (126, 102, 8), (144, 104, 4)))
        if k == "perforation": o += '<path d="M58 112Q50 138 72 150Q92 154 90 130Q86 106 70 104Q62 104 58 112Z" fill="#3a1c14" stroke="#b98d72" stroke-width="3"/><path d="M66 126Q74 120 80 130" stroke="#8a4a3a" stroke-width="3" fill="none"/>'
        if k == "attic": o += '<path d="M92 30Q74 34 72 52Q82 66 98 60Q110 50 104 36Z" fill="#3a1c14" stroke="#b98d72" stroke-width="2"/>' + "".join(circ(x, y, r, "#fbf6e6", ' stroke="#d8c79c"') for x, y, r in ((82, 46, 9), (93, 40, 7), (92, 53, 8)))
        if k == "grommet": o += '<circle cx="126" cy="128" r="13" fill="#2f7fc4" stroke="#1d5688" stroke-width="2"/><circle cx="126" cy="128" r="5" fill="#1b2a36"/>'
    return _svg(200, 200, o)

# ---------- Abdomen: scars and bruises ----------
def belly(k):
    i = _uid(); B = "M62 4Q58 40 52 70Q48 104 58 134Q46 158 44 196H256Q254 158 242 134Q252 104 248 70Q242 40 238 4Z"
    o = f'<clipPath id="{i}"><path d="{B}"/></clipPath><path d="{B}" fill="{SKIN}" stroke="{SKINL}" stroke-width="1.6"/><g clip-path="url(#{i})"><path d="M60 62Q110 30 146 26Q150 24 154 26Q190 30 240 62M58 140Q78 166 118 182M242 140Q222 166 182 182" fill="none" stroke="{SKIN2}" stroke-width="2"/>' + f'<ellipse cx="150" cy="112" rx="5" ry="6" fill="{SKINL}"/>'
    if k in ("cullen", "greyturner"):
        blob = lambda x, y, rx, ry: "".join(f'<ellipse cx="{x}" cy="{y}" rx="{r1(rx * s)}" ry="{r1(ry * s)}" fill="{c}" opacity=".38"/>' for s, c in ((1, "#7c6a3a"), (.8, "#5d4a80"), (.55, "#40305f")))
        o += (blob(150, 112, 34, 28) if k == "cullen" else blob(56, 116, 24, 42) + blob(244, 116, 24, 42)) + f'<ellipse cx="150" cy="112" rx="5" ry="6" fill="#3a2430"/>'
    d = {"midline": "M150 34V104Q140 112 150 122V178", "kocher": "M136 42Q104 54 80 76", "rooftop": "M80 78Q120 44 150 40Q180 44 220 78", "lanz": "M84 146Q98 152 112 150", "gridiron": "M82 134L104 156", "pfannenstiel": "M112 172Q150 184 188 172", "rutherford": "M72 112Q74 150 112 170", "inguinal": "M96 166L126 182", "loin": "M54 96Q80 92 104 104", "ports": "M145 122Q150 126 155 122M146 58H154M104 82H112M88 104H96"}.get(k)
    if d: o += f'<path d="{d}" fill="none" stroke="#f7d9d2" stroke-width="7" stroke-linecap="round"/><path d="{d}" fill="none" stroke="#a83a35" stroke-width="2.4" stroke-linecap="round"/>'
    if d and k != "ports":   # stitch marks across the scar
        pts = [tuple(map(float, m)) for m in re.findall(r"(-?[\d.]+)[ ,](-?[\d.]+)", d.replace("V104", " 150 104").replace("V178", " 150 178"))]
        for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
            n = max(1, int(math.hypot(x2 - x1, y2 - y1) // 13)); a = math.atan2(y2 - y1, x2 - x1) + math.pi / 2
            if "Q" in d and k != "midline": continue
            for j in range(n): u = (j + .5) / n; x, y = x1 + (x2 - x1) * u, y1 + (y2 - y1) * u; o += f'<path d="M{r1(x - 5 * math.cos(a))} {r1(y - 5 * math.sin(a))}L{r1(x + 5 * math.cos(a))} {r1(y + 5 * math.sin(a))}" stroke="#a83a35" stroke-width="1.3"/>'
    return _svg(300, 218, o + "</g>" + t(92, 212, "Patient's right", "", 10) + t(208, 212, "Patient's left", "", 10))

# ---------- Skin lesions, cut through ----------
def skin(k):
    y = 70; E = 16   # top of the skin; thickness of the outer layer
    top = {"papule": "M0 70H128Q132 70 136 62Q150 48 164 62Q168 70 172 70H300", "plaque": "M0 70H70Q74 58 84 57H216Q226 58 230 70H300", "nodule": "M0 70H104Q108 70 112 52Q124 24 150 24T188 52Q192 70 196 70H300",
           "wheal": "M0 70H66Q90 52 118 50Q150 47 182 50Q210 52 234 70H300", "vesicle": "M0 70H124Q128 52 150 50T176 70H300", "bulla": "M0 70H86Q92 32 150 30T214 70H300", "pustule": "M0 70H122Q128 50 150 48T178 70H300"}.get(k, "M0 70H300")
    o = f'<path d="{top}V150H0Z" fill="#eab79a"/>'
    under = {"papule": "M0 86H124Q134 86 140 76Q150 68 160 76Q166 86 176 86H300", "nodule": "M0 86H100Q112 86 120 64Q130 42 150 42T180 64Q188 86 200 86H300", "plaque": "M0 86H64L82 78H218L236 86H300", "wheal": "M0 86H62Q92 68 118 66Q150 63 182 66Q208 68 238 86H300"}.get(k, "M0 86H300")
    o += f'<path d="{top}L{under[1:].replace("M", "")}" fill="none"/>'
    o += f'<path d="{under}V150H0Z" fill="#dc8f7d"/><path d="M0 124H300V150H0Z" fill="#f2d487"/>'
    if k in ("macule", "patch"): x1, x2 = (122, 178) if k == "macule" else (62, 238); o += f'<path d="M{x1} 70H{x2}V86H{x1}Z" fill="#8a4a35"/>'
    if k == "vesicle": o += '<path d="M126 74Q130 56 150 54T174 74Q172 86 150 86T126 74Z" fill="#d6ecf4" stroke="#86b3c4" stroke-width="1.5"/>'
    if k == "bulla": o += '<path d="M89 74Q95 36 150 34T211 74Q206 88 150 88T89 74Z" fill="#d6ecf4" stroke="#86b3c4" stroke-width="1.5"/>'
    if k == "pustule": o += '<path d="M125 74Q130 54 150 52T175 74Q172 86 150 86T125 74Z" fill="#f0e38b" stroke="#b9a63f" stroke-width="1.5"/>'
    if k == "nodule": o += '<ellipse cx="150" cy="82" rx="36" ry="32" fill="#b96157" opacity=".9"/>'
    if k == "papule": o += '<ellipse cx="150" cy="78" rx="13" ry="8" fill="#b96157" opacity=".9"/>'
    if k == "wheal": o += "".join(circ(x, yy, 2.4, "#fbeae4") for x, yy in ((104, 78), (122, 86), (142, 76), (160, 88), (178, 78), (196, 84), (132, 98), (170, 100), (150, 92)))
    if k == "erosion": o += '<path d="M112 69H188V80Q150 86 112 80Z" class="fs"/><path d="M112 70V80Q150 86 188 80V70" fill="none" stroke="#b0453c" stroke-width="2.4"/>'
    if k == "ulcer": o += '<path d="M104 69H196L186 112Q150 122 114 112Z" class="fs"/><path d="M104 70L114 112Q150 122 186 112L196 70" fill="none" stroke="#b0453c" stroke-width="2.6"/>'
    if k == "fissure": o += '<path d="M143 69H157L150 108Z" class="fs"/><path d="M143 70L150 108L157 70" fill="none" stroke="#b0453c" stroke-width="2.4"/>'
    o += f'<path d="{under}" fill="none" stroke="#c9735f" stroke-width="1.4"/>'
    if k not in ("erosion", "ulcer", "fissure"): o += f'<path d="{top}" fill="none" stroke="#a9674f" stroke-width="2.6"/>'
    else: a, b = {"erosion": (112, 188), "ulcer": (104, 196), "fissure": (143, 157)}[k]; o += f'<path d="M0 70H{a}M{b} 70H300" stroke="#a9674f" stroke-width="2.6"/>'
    if k in ("erosion", "ulcer", "fissure"): o = o.replace(f'<path d="{under}" fill="none" stroke="#c9735f" stroke-width="1.4"/>', "")
    w = {"macule": (122, 178, "small"), "patch": (62, 238, "larger"), "papule": (128, 172, "under 0.5 cm"), "plaque": (70, 230, "over 0.5 cm"), "nodule": (104, 196, "over 0.5 cm, often deep"), "vesicle": (124, 176, "under 0.5 cm"), "bulla": (86, 214, "over 0.5 cm")}.get(k)
    if w: o += p(f"M{w[0]} 160V168M{w[0]} 164H{w[1]}M{w[1]} 160V168", "m") + t((w[0] + w[1]) / 2, 182, w[2])
    return _svg(300, 188 if w else 152, o)

def draw(spec):
    k, *a = spec.split(); g = globals()
    if k not in ("vf", "path", "eyes", "face", "tongue", "palate", "jvp", "murmur", "chest", "breath", "cord", "body", "fundus", "drum", "belly", "skin"): raise ValueError(f"no drawing called {k}")
    s = g[k](*a)
    if not s: raise ValueError(f"no drawing called {spec}")
    return s
