"""Merge los.json with the per-week note files and write the single-page app (lo-revision.html).

Note files live in notes/y1/<week>.md and notes/y2/<week>.md. Each LO's notes start with a line
"@<n>" (the LO number shown in the app). Inside a block:
  - bullet            "  - " nested bullet
  ! key point         (highlighted callout)
  ### Subheading
  | a | b |           table (first row is the header; |---| rows are ignored)
  plain line          paragraph
Inline: **bold**, *italic*.
"""
import datetime, base64, fcntl, hashlib, html, json, os, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).parent
# The Mac and Windows builds each run this, and may run side by side: take turns, and swap the finished page in whole.
(ROOT / "dist").mkdir(exist_ok=True); _turn = open(ROOT / "dist" / ".build.lock", "w"); fcntl.flock(_turn, fcntl.LOCK_EX)


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*\*(.+?)\*\*\*", r"<strong><em>\1</em></strong>", s)
    s = re.sub(r"\*\*(.+?)\*\*(?!\*)", r"<strong>\1</strong>", s)  # "**a *b***" closes after the italic
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", s)
    return s


# "**Term** (optional qualifier): detail" bullets become rows of a two-column table.
LABEL_RE = re.compile(r"^\*\*(?P<term>[^*]+?)\*\*(?P<paren>\s*\((?:[^()]|\([^()]*\))*\))?\s*(?::|=|→)\s*(?P<rest>.*)$")
ABBREV = {"e.g", "i.e", "vs", "approx", "cf", "dr", "st", "mr", "ms", "mrs", "no", "etc", "sp", "spp", "fig"}


def _top_level_split(text, sep):
    """Split on sep ("; ", ". ", ", " or " → ") only outside brackets, bold and quotes."""
    pieces, buf, depth, bold, quote, k = [], [], 0, False, False, 0
    while k < len(text):
        ch = text[k]
        if text.startswith("**", k):
            bold = not bold; buf.append("**"); k += 2; continue
        if ch in "([": depth += 1
        elif ch in ")]": depth = max(0, depth - 1)
        elif ch == '"': quote = not quote
        if depth == 0 and not bold and (not quote or sep == ". ") and text.startswith(sep, k):
            if sep == ". ":
                prev = re.search(r"([\w.]+)$", "".join(buf))
                nxt = text[k + 2:k + 3]
                if not re.match(r"[A-Z*(0-9]", nxt or "") or (prev and prev.group(1).lower().rstrip(".") in ABBREV):
                    buf.append(ch); k += 1; continue
                buf.append(".")
            pieces.append("".join(buf)); buf = []; k += len(sep); continue
        buf.append(ch); k += 1
    pieces.append("".join(buf))
    return [p.strip() for p in pieces if p.strip()]


def _words(s):
    return len(s.split())


def split_detail(text, limit=20):
    """Break a long run-on detail into short lines: semicolons and sentences first,
    then "A → B → C" chains (kept as a flow) and comma-separated lists."""
    if _words(text) <= limit:
        return [text]
    pieces = []
    for p in _top_level_split(text, "; "):
        pieces += _top_level_split(p, ". ")
    out = []
    for p in pieces:
        if _words(p) <= 22:
            out.append(p); continue
        chain = _top_level_split(p, " → ")
        if len(chain) >= 3:
            out += [chain[0]] + ["→ " + c for c in chain[1:]]; continue
        commas = _top_level_split(p, ", ")
        if len(commas) >= 4 and max(_words(c) for c in commas) <= 24:
            out += commas; continue
        out.append(p)
    return out if len(out) > 1 else [text]


KEEP_LOWER = {"e.g", "e.g.", "i.e", "i.e.", "vs", "mg", "mmol", "ml", "kg", "cm", "mm", "g", "via", "per", "and", "or", "with", "to", "in", "on", "of", "at", "by"}


def cap(p):
    """Capitalise a split-off line that starts with an ordinary lowercase word."""
    m = re.match(r"^(\**)([a-z][a-z]+)\b", p)
    if m and m.group(2) not in KEEP_LOWER:
        return p[:len(m.group(1))] + p[len(m.group(1))].upper() + p[len(m.group(1)) + 1:]
    return p


def cell(text, subs=()):
    parts = [cap(p) for p in split_detail(text)] if text else []
    items = parts + list(subs)
    if not items:
        return ""
    if len(items) == 1 and not subs:
        return inline(items[0])
    return '<ul class="cl">' + "".join(f"<li>{inline(p)}</li>" for p in items) + "</ul>"


def render_list(items):
    """items: [(text, [sub texts])]. Labelled lists become a key/detail table; others stay bullets."""
    matches = [LABEL_RE.match(t) for t, _ in items]
    n_lab = sum(1 for m in matches if m)
    if len(items) >= 2 and n_lab >= 2 and n_lab / len(items) >= 0.6:
        rows = []
        for (t, subs), m in zip(items, matches):
            if m:
                term = inline(m.group("term").strip())
                if m.group("paren"):
                    term += f'<span class="paren">{inline(m.group("paren").strip())}</span>'
                rows.append(f'<tr><th scope="row">{term}</th><td>{cell(m.group("rest").strip(), subs)}</td></tr>')
            else:
                rows.append(f'<tr><td colspan="2">{cell(t, subs)}</td></tr>')
        return '<div class="tbl kv"><table><tbody>' + "".join(rows) + "</tbody></table></div>"
    buf = ["<ul>"]
    for t, subs in items:
        parts = split_detail(t)
        buf.append("<li>" + inline(parts[0]))
        rest = parts[1:] + list(subs)
        if rest: buf.append("<ul>" + "".join(f"<li>{inline(s)}</li>" for s in rest) + "</ul>")
        buf.append("</li>")
    return "".join(buf) + "</ul>"


STEP_RE = re.compile(r"^(\d+)\.\s+(.*)$")


def render_steps(steps):
    """Numbered lines ("1. **Label**: detail") become a step table."""
    rows = []
    for num, txt in steps:
        m = LABEL_RE.match(txt)
        if m:
            term = f"{num}. " + inline(m.group("term").strip())
            if m.group("paren"):
                term += f'<span class="paren">{inline(m.group("paren").strip())}</span>'
            rows.append(f'<tr><th scope="row">{term}</th><td>{cell(m.group("rest").strip())}</td></tr>')
        else:
            rows.append(f'<tr><th scope="row">{num}</th><td>{cell(txt)}</td></tr>')
    return '<div class="tbl kv steps"><table><tbody>' + "".join(rows) + "</tbody></table></div>"


def render(lines):
    out, i = [], 0
    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            i += 1; continue
        if ln.startswith("- ") or ln.startswith("  - "):
            items = []  # [(text, [subs])]
            while i < len(lines) and (lines[i].startswith("- ") or lines[i].startswith("  - ")):
                txt = lines[i].strip()[2:]
                if lines[i].startswith("  - ") and items: items[-1][1].append(txt)
                else: items.append((txt, []))
                i += 1
            out.append(render_list(items)); continue
        if ln.startswith("|"):
            rows = []  # a header row followed by a |---| line mid-block starts a new table (back-to-back tables)
            while i < len(lines) and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if all(re.fullmatch(r":?-{2,}:?", c) for c in cells):
                    if len(rows) > 1: rows[-1] = ("new", rows[-1][1])
                else: rows.append(("row", cells))
                i += 1
            tables = []
            for kind, cells in rows:
                if kind == "new" or not tables: tables.append([cells])
                else: tables[-1].append(cells)
            for tb in tables:
                head, body = tb[0], tb[1:]
                t = "<div class=\"tbl\"><table><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
                t += "".join("<tr>" + "".join(f"<td>{cell(c)}</td>" for c in r) + "</tr>" for r in body)
                out.append(t + "</tbody></table></div>")
            continue
        if STEP_RE.match(ln.strip()):
            steps = []
            while i < len(lines) and STEP_RE.match(lines[i].strip()):
                m = STEP_RE.match(lines[i].strip()); steps.append((m.group(1), m.group(2))); i += 1
            out.append(render_steps(steps)); continue
        if ln.startswith("! "):
            parts = split_detail(ln[2:].strip(), limit=28)
            body = inline(parts[0]) if len(parts) == 1 else '<ul class="cl">' + "".join(f"<li>{inline(p)}</li>" for p in parts) + "</ul>"
            out.append(f'<div class="key">{body}</div>')
        elif ln.startswith("### "):
            out.append(f"<h4>{inline(ln[4:].strip())}</h4>")
        else:
            parts = split_detail(ln.strip())
            out.append(f"<p>{inline(parts[0])}</p>" if len(parts) == 1 else '<ul>' + "".join(f"<li>{inline(p)}</li>" for p in parts) + "</ul>")
        i += 1
    return "".join(out)


def parse_notes(path):
    blocks, cur = {}, None
    for ln in path.read_text().splitlines():
        m = re.match(r"^@(\d+)\s*$", ln)
        if m:
            cur = int(m.group(1)); blocks[cur] = []
        elif cur is not None:
            blocks[cur].append(ln.rstrip())
    return blocks


def note_lines(lines):
    """A note's lines in order, as (line, intro line it sits under or None): every bullet, sub-bullet, step, table row (without
    the header) and paragraph. quiz/cover-*.md numbers these from 1 to say which ones a question asks about."""
    out, tab, par = [], 0, None
    for line in lines:
        s = line.strip()
        if not s: tab = 0; continue
        if s.startswith("|"):
            if re.fullmatch(r"[|\-: ]+", s): tab = 2; continue
            if not tab: tab = 1; continue
            cells = [c.strip() for c in s.strip("|").split("|")]
            out.append((cells[0] + ": " + "; ".join(c for c in cells[1:] if c), None)); continue
        tab = 0
        under = line.startswith(("  ", "\t"))
        out.append((re.sub(r"^([-*] |\d+\. )", "", s), par if under else None))
        if not under: par = len(out) - 1
    return [(re.sub(r"\*\*|__|`", "", t), u) for t, u in out]


NOTE_LINES = {}  # LO key → its note's lines


def plain(html_s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", html_s))).strip()


data = json.loads((ROOT / "los.json").read_text())
# Year 1 anatomy (Human Structure LOs) is its own tab; weeks "a-<num>", notes in notes/anat/<num>.md.
# LOs marked section "Practical" are spotting-only (models, prosections, scans) and have no notes.
# Year 2 anatomy weeks carry "link" (a Year 2 week id) and "pick" (its LO numbers) instead of LOs of their own: the page
# shows those same Year 2 LOs, so notes, ratings and questions are shared. A Year 2 notes file whose first line is
# "% anatomy only" holds just the anatomy LOs of that week, so only those are flagged when missing.
data["anat"] = json.loads((ROOT / "anatomy.json").read_text()) if (ROOT / "anatomy.json").exists() else []
# ICM tab: Year 1 ICM weeks from icm.json (extract_icm.py; weeks "i-<num>", notes in notes/icm/<num>.md), then one linked
# week per Year 2 week with ICM LOs ("i-<num>", link + pick). The page moves those Year 2 LOs out of their learning week
# into the ICM tab; their keys (y2-<week>-<n>), notes (notes/y2) and questions stay as they are.
data["icm"] = json.loads((ROOT / "icm.json").read_text()) if (ROOT / "icm.json").exists() else []
for w in data["y2"]:
    pick = [lo["n"] for lo in w["los"] if lo["section"] == "ICM"]
    if pick: data["icm"].append({"id": "i-" + w["num"], "num": w["num"], "title": w["title"], "system": w.get("system", ""), "link": w["id"], "pick": pick, "los": []})
problems, done, total = [], 0, 0
_y2 = {w["id"]: w for w in data["y2"]}
ANAT_PICK = {}
for w in data["anat"]:
    if "link" not in w: continue
    src = _y2.get(w["link"])
    if not src: problems.append(f"anatomy.json: {w['id']} links to unknown week {w['link']}"); continue
    missing = sorted(set(w["pick"]) - {lo["n"] for lo in src["los"]})
    if missing: problems.append(f"anatomy.json: {w['id']} picks unknown LOs {missing} of {w['link']}")
    ANAT_PICK[w["link"]] = set(w["pick"])

# ICM pages: icm_systems.txt puts every ICM LO (Year 1 weeks above, Year 2 ICM sections) into one system. The page shows
# one page per system for each year, LOs in the file's order, numbered from 1; the ICM weeks stay behind the scenes.
# In notes, {lo:KEY} or {lo:KEY,KEY} becomes a pointer such as "ICM Year 1 › Neurology & cognition › LO 2".
ICM_SYS, ICM_ORDER, icm_sys_ids = [], [], {}
_icm_year = {f"{w['id']}-{lo['n']}": 1 for w in data["icm"] if "link" not in w for lo in w["los"]}
_icm_year.update({f"{w['link']}-{n}": 2 for w in data["icm"] if "link" in w for n in w["pick"]})
_sf = ROOT / "icm_systems.txt"
for ln in (_sf.read_text().splitlines() if _sf.exists() else []):
    ln = ln.split("#", 1)[0].strip() if not ln.startswith("##") else ""
    if not ln: continue
    if ln.startswith("@sys "):
        parts = [p.strip() for p in ln[5:].split("|")]
        icm_sys_ids[parts[0]] = len(ICM_SYS); ICM_SYS.append([parts[0], parts[1], parts[2], len(parts) > 3 and parts[3] == "core"]); continue
    m = re.fullmatch(r"([\w-]+)\s+(\w+)", ln)
    if not m: problems.append(f"icm_systems.txt: can't read '{ln}'"); continue
    k, s = m.groups()
    if s not in icm_sys_ids: problems.append(f"icm_systems.txt: {k} has unknown system '{s}'")
    elif k not in _icm_year: problems.append(f"icm_systems.txt: {k} is not an ICM LO")
    elif any(k == x for x, _ in ICM_ORDER): problems.append(f"icm_systems.txt: {k} is listed twice")
    else: ICM_ORDER.append((k, s))
_placed = {k for k, _ in ICM_ORDER}
_unplaced = [k for k in _icm_year if k not in _placed]
if _unplaced: problems.append(f"icm_systems.txt: {len(_unplaced)} ICM LOs have no system, e.g. {', '.join(_unplaced[:5])}")
ICM_GROUPS, ICM_POS = [], {}  # pages; LO key → (year, system title, number on its page)
for yr in (1, 2):
    for sid, title, short, core in ICM_SYS:
        keys = [k for k, s in ICM_ORDER if s == sid and _icm_year[k] == yr]
        if not keys: continue
        ICM_GROUPS.append({"id": f"i{yr}-{sid}", "yr": yr, "sys": sid, "keys": keys})
        for i, k in enumerate(keys): ICM_POS[k] = (yr, title, i + 1)
_all_keys = {f"{w['id']}-{lo['n']}" for ws in data.values() for w in ws for lo in w["los"]}
_ref_issues = []


def _and(xs):
    xs = [str(x) for x in xs]
    return xs[0] if len(xs) == 1 else ", ".join(xs[:-1]) + " and " + xs[-1]


def lo_ref(m):
    """{lo:KEY,KEY} → "ICM Year 1 › Neurology & cognition › LOs 1 and 3" (or "Year 2 week 221 › LO 16" outside ICM)."""
    parts, cur = [], None
    for k in m.group(1).split(","):
        k = k.strip()
        if k in ICM_POS:
            yr, title, n = ICM_POS[k]; head = f"ICM Year {yr} › {title}"
        elif k in _all_keys:
            wk, _, n = k.rpartition("-"); yk, _, num = wk.partition("-")
            head = {"y1": "Year 1 week ", "y2": "Year 2 week ", "a": "Anatomy week "}.get(yk, wk + " ") + num
        else:
            _ref_issues.append(f"notes: {{lo:{k}}} is not an LO"); continue
        if cur and cur[0] == head: cur[1].append(n)
        else: cur = (head, [n]); parts.append(cur)
    return "; ".join(f"{h} › LO{'s' if len(ns) > 1 else ''} {_and(ns)}" for h, ns in parts)


LOREF_RE = re.compile(r"\{lo:([\w,\s-]+)\}")
for yk, weeks in data.items():
    for w in weeks:
        f = ROOT / "notes" / yk / f"{w['num']}.md"
        blocks = parse_notes(f) if f.exists() else {}
        only = f.exists() and f.read_text().startswith("% anatomy only") and ANAT_PICK.get(w["id"], set())
        nums = {lo["n"] for lo in w["los"]}
        extra = sorted(set(blocks) - nums)
        if extra: problems.append(f"{yk}/{w['num']}: notes for unknown LO numbers {extra}")
        for lo in w["los"]:
            total += 1
            if lo["n"] in blocks and any(l.strip() for l in blocks[lo["n"]]):
                lo["html"] = render([LOREF_RE.sub(lo_ref, l) for l in blocks[lo["n"]]]); done += 1
                NOTE_LINES[f"{w['id']}-{lo['n']}"] = note_lines([LOREF_RE.sub(lo_ref, l) for l in blocks[lo["n"]]])
            else:
                lo["html"] = ""
                if f.exists() and lo["section"] != "Practical" and (not only or lo["n"] in only): problems.append(f"{yk}/{w['num']}: LO {lo['n']} has no notes")
        w["hasNotes"] = any(lo["html"] for lo in w["los"])
        if only: w["partial"] = True  # only the anatomy LOs are written so far
problems += sorted(set(_ref_issues))

def parse_drugs(path, lo_keys):
    """drugs.md → [{id, title, items: [drug]}]. Each {alias} must point at an LO that exists."""
    aliases, cats, drug, issues = {}, [], None, []

    def wrongs(val, where):
        """"wrong ~ why it's wrong | wrong ~ why | wrong ~ why" → [[wrong, note]] (three hand-written multiple-choice distractors)."""
        out = [[t.strip() for t in part.partition(" ~ ")[::2]] for part in val.split(" | ") if part.strip()]
        if len(out) != 3 or not all(t and n for t, n in out): issues.append(f"{where}: needs 3 'wrong ~ note' options")
        return out

    def link(text, where):
        text = text.strip()
        m = re.search(r"\{([\w-]+)\}\s*$", text)
        if not m:
            return text, None
        alias = m.group(1); key = aliases.get(alias)
        if key is None: issues.append(f"{where}: unknown alias {{{alias}}}")
        elif key not in lo_keys: issues.append(f"{where}: alias {alias} → {key} is not an LO")
        return text[:m.start()].strip(), key if key in lo_keys else None

    for raw in path.read_text().splitlines():
        line = raw.rstrip()
        if m := re.match(r"^@alias ([\w-]+) ([\w-]+)$", line):
            aliases[m.group(1)] = m.group(2); continue
        if m := re.match(r"^# ([a-z]+) \| (.+)$", line):
            cats.append({"id": m.group(1), "title": m.group(2).strip(), "items": []}); continue
        if m := re.match(r"^## (.+?)(?: \| (.+))?$", line):
            name = m.group(1).strip()
            drug = {"id": re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"), "name": name,
                    "ex": (m.group(2) or "").strip(), "uses": [], "how": "", "hx": [], "se": [], "sewhy": "", "ci": []}
            cats[-1]["items"].append(drug); continue
        if not drug or not (m := re.match(r"^(use|how|howx|se|sewhy|ci|cau): (.*)$", line)):
            continue
        field, val = m.groups()
        where = f"{drug['name']} {field}"
        if field == "use":
            for part in _top_level_split(val, "; "):  # semicolons inside brackets stay with their use
                t, k = link(part, where); drug["uses"].append({"t": t, "k": k})
        elif field in ("how", "sewhy"):
            drug[field] = val.strip()
        elif field == "howx":
            drug["hx"] = wrongs(val, where)
        elif field == "se":
            drug["se"] = [p.strip() for p in val.split("; ") if p.strip()]
            # Each side effect is written out: "same as X" lists drift apart from X's own list.
            for item in drug["se"]:
                if re.match(r"(same as|as for|as with|as in|like)\b", item, re.I): issues.append(f"{where}: list the side effects instead of '{item[:40]}'")
        else:
            cond, _, why = val.partition(" :: ")
            why, _, wrong = why.partition(" || ")
            c, k = link(cond, where)
            if not why: issues.append(f"{where}: missing ' :: why'")
            drug["ci"].append({"c": c, "k": k, "why": why.strip(), "cau": field == "cau", "x": wrongs(wrong, f"{where} {c}") if wrong else []})
    for cat in cats:
        for d in cat["items"]:
            d["search"] = " ".join([d["name"], d["ex"], d["how"], *d["se"], *(u["t"] for u in d["uses"]),
                                    *(c["c"] + " " + c["why"] for c in d["ci"])]).lower()
    return cats, issues


lo_keys = {f"{w['id']}-{lo['n']}" for ws in data.values() for w in ws for lo in w["los"]}
drug_file = ROOT / "drugs.md"
if drug_file.exists():
    data["drugs"], drug_issues = parse_drugs(drug_file, lo_keys)
    n_drugs = sum(len(c["items"]) for c in data["drugs"])
    n_links = sum(1 for c in data["drugs"] for d in c["items"] for x in d["ci"] + d["uses"] if x["k"])
    print(f"drugs: {n_drugs} entries in {len(data['drugs'])} groups · {n_links} LO links")
    problems += [f"drugs: {i}" for i in drug_issues]


def qid(prefix, text):
    """Stable id from the question text, so SRS history survives answer edits."""
    return prefix + hashlib.sha1(text.encode()).hexdigest()[:8]


def line_id(t): return hashlib.sha1(t.encode()).hexdigest()[:3]


def parse_cover(qdir, lo_keys, quiz, seen):
    """quiz/cover-*.md: the questions that make sure every line of every note is asked about. Under "## <lo key>":
      3a1f 5b2c | Question? | marking | Answer     the lines it asks about, each as its number and a check of its wording ("3.a1f")
      3.a1f | Question? | Answer                   marking left out: the answer itself is what's accepted
      - 4.c0d                                      a line that isn't asked about (a pointer, or it repeats another line)
    The explanation is those note lines, and the hint is how the answer starts. Returns (LO key → lines dealt with, issues)."""
    issues, claimed = [], {}
    for f in sorted(qdir.glob("cover-*.md")):
        key = None
        for i, line in enumerate(f.read_text().splitlines(), 1):
            where = f"{f.name}:{i}"
            if m := re.match(r"^## ([\w-]+)$", line):
                key = m.group(1)
                if key not in lo_keys: issues.append(f"{where}: {key} is not an LO")
                continue
            if not line.strip() or line.startswith("#"): continue
            skip = line.startswith("- "); parts = [x.strip() for x in (line[2:] if skip else line).split(" | ")]
            own = NOTE_LINES.get(key, []); at = []
            for ref in parts[0].split():
                n, _, h = ref.partition(".")
                if not n.isdigit() or not 1 <= int(n) <= len(own): issues.append(f"{where}: {key} has no note line {n}"); continue
                if h and h != line_id(own[int(n) - 1][0]): issues.append(f"{where}: note line {n} of {key} has changed: check the question, then run build.py pin")
                at.append(int(n) - 1)
            claimed.setdefault(key, set()).update(at)
            if skip: continue
            lvl = int(parts.pop()[1]) if re.fullmatch(r"L[123]", parts[-1]) else (1 if key.startswith(("y1-", "a-", "i-")) else 2)
            if len(parts) == 3: parts.insert(2, re.sub(r"\s*\([^)]*\)", "", parts[2]).strip().rstrip(".").lower())
            if len(parts) != 4 or not all(parts) or not at: issues.append(f"{where}: needs lines | question | marking | answer"); continue
            q, acc, model = parts[1:]; ident = qid("s", q)
            if ident in seen: issues.append(f"{where}: duplicate question: {q}")
            seen.add(ident)
            why = []
            for n in at:
                t, u = own[n]
                if u is not None and u not in at and re.search(r":$", own[u][0]) and len(own[u][0]) < 60: t = own[u][0] + " " + t
                why.append(t if re.search(r"[.!?:]$", t) else t + ".")
            w = re.findall(r"[A-Za-z0-9µ≥≤<>~]\S*", re.sub(r"\([^)]*\)", "", model))
            hint = f"It starts with “{w[0][0].upper()}”" + (f" and is {len(w)} words." if 1 < len(w) < 5 else "." if len(w) == 1 else f": “{w[0]}…”.") if w else ""
            quiz["sa"].append([ident, key, q, acc, model, lvl, hint, " ".join(why)])
    return claimed, issues


def pin_cover(qdir):
    """Adds or refreshes the wording check after each line number in quiz/cover-*.md (python3 build.py pin)."""
    for f in qdir.glob("cover-*.md"):
        key, out = None, []
        for line in f.read_text().splitlines():
            if m := re.match(r"^## ([\w-]+)$", line): key = m.group(1)
            elif m := re.match(r"^((?:- )?)((?:\d+(?:\.\w+)? ?)+)(.*)$", line):
                own = NOTE_LINES.get(key, [])
                refs = [f"{n}.{line_id(own[int(n) - 1][0])}" if int(n) <= len(own) else n for n in re.findall(r"(\d+)(?:\.\w+)?(?: |$)", m.group(2))]
                line = m.group(1) + " ".join(refs) + (" " + m.group(3) if m.group(3) else "")
            out.append(line)
        f.write_text("\n".join(out) + "\n")


# Which note lines does a question ask about? Those named in cover-*.md, and any that share enough words, including the
# answer's, with a question on the same LO.
_COMMON = set("the a an and or of in on to is are be by for with from at as it its this that which what who when how why not no if than then into over under may can has have most more less very usually often such eg ie etc also only both each other name give two three one first main common pinned structure after before during between due any all but does do per vs up out your you they their there these those was were will".split())
def _stems(s):
    s = s.lower().replace("æ", "ae").replace("oe", "e").replace("ae", "e")
    return {t[:6] for t in re.findall(r"[a-z0-9]+", s) if t not in _COMMON and (len(t) > 2 or t.isdigit())}
def _flat(x): return x if isinstance(x, str) else " ".join(_flat(y) for y in x) if isinstance(x, (list, tuple)) else ""

def uncovered(claimed):
    """LO key → numbers (from 1) of the note lines no question asks about."""
    by = {}
    def add(key, text, ans): by.setdefault(key, []).append((_stems(_flat(text)), _stems(_flat(ans))))
    q = data["quiz"]
    for r in q["sa"]: add(r[1], [r[2], r[4], r[7]], r[4])
    for r in q["num"]: add(r[1], [r[2], r[3], r[7]], r[3])
    for r in q["lad"]: add(r[1], r[2:], r[3])
    for r in q["list"]: add(r[1], r[2:], r[3])
    sp = data.get("spot") or {"qs": [], "pins": [], "ord": []}
    for r in sp["qs"]:
        x = r[7] if len(r) > 7 else {}
        if not x.get("nm"): n = x.get("n") or (sp["pins"][r[1]][1] if r[1] >= 0 else ""); add(r[2], [n, r[3], r[5], r[6]], [r[5], n])
    for r in sp["ord"]: add(r[2], r[5:], r[6])
    for r in (data.get("quick") or {"qs": []})["qs"]: add(r[3], [r[4], r[6:]], r[6])
    left = {}
    for key, own in NOTE_LINES.items():
        for n, (t, _) in enumerate(own):
            s = _stems(t)
            intro = t.endswith(":") and len(s) <= 5 and any(u == n for _, u in own)
            if n in claimed.get(key, ()) or len(s) < 2 or intro: continue
            if not any(a & s and len(w & s) >= .3 * max(3, min(len(w), len(s))) for w, a in by.get(key, [])): left.setdefault(key, []).append(n + 1)
    return left


def parse_quiz(qdir, lo_keys):
    """quiz/*.md → {sa: [[id, lo, q, accepted, model, level]], num: [[id, lo, q, shown, nums, wrong, level]], lad: [[id, lo, title, steps, level]]}.
    Level is the year of knowledge expected: an optional trailing "L1"/"L2"/"L3" field, else the LO's year (L3 = stretch)."""
    quiz, issues, seen = {"sa": [], "num": [], "lad": []}, [], set()

    def field(parts, name):
        """Pop an optional "<name>: ..." field."""
        for p in parts:
            if p.startswith(name + ": "): parts.remove(p); return p[len(name) + 2:].strip()
        return ""

    def hint(parts): return field(parts, "hint")

    def leaks(h, accepted):
        """Accepted alternatives a hint would give away (same matching idea as the page: short ones as whole words)."""
        n = lambda s: " ".join(re.sub(r"[^a-z0-9]+", " ", s.lower().replace("ae", "e").replace("oe", "e")).split())
        hh = " " + n(h) + " "
        alts = [n(a) for g in accepted.split(" + ") for a in g.split(" / ")]
        return [a for a in alts if a and ((len(a) <= 3 or a.isdigit()) and f" {a} " in hh or len(a) > 3 and not a.isdigit() and a in hh)]

    def level(parts, key, where):
        if parts and re.fullmatch(r"L[123]", parts[-1]): return int(parts.pop()[1])
        if parts and re.fullmatch(r"[Ll]\d", parts[-1]): issues.append(f"{where}: bad level {parts[-1]}")
        return 1 if key.startswith(("y1-", "a-", "i-")) else 2

    def check(key, where, ident):
        if key not in lo_keys: issues.append(f"{where}: {key} is not an LO")
        if ident in seen: issues.append(f"{where}: duplicate question")
        seen.add(ident)

    for f in sorted(qdir.glob("sa-*.md")):
        week = None
        for i, line in enumerate(f.read_text().splitlines(), 1):
            where = f"{f.name}:{i}"
            if m := re.match(r"^## ([\w-]+)$", line):
                week = m.group(1); continue
            if not re.match(r"^\d+ \|", line): continue
            parts = [p.strip() for p in line.split(" | ")]
            h = hint(parts); why = field(parts, "why")
            lvl = level(parts, f"{week}-", where)
            if len(parts) != 4 or not all(parts): issues.append(f"{where}: needs 4 fields"); continue
            n, q, acc, model = parts
            ident = qid("s", q); check(f"{week}-{n}", where, ident)
            if not h: issues.append(f"{where}: no hint")
            elif bad := leaks(h, acc): issues.append(f"{where}: hint gives away {bad}: {h}")
            if not why: issues.append(f"{where}: no explanation")
            quiz["sa"].append([ident, f"{week}-{n}", q, acc, model, lvl, h, why])

    if (f := qdir / "numbers.md").exists():
        for i, line in enumerate(f.read_text().splitlines(), 1):
            if not line.strip() or line.startswith("#"): continue
            where = f"{f.name}:{i}"
            parts = [p.strip() for p in line.split(" | ")]
            why = field(parts, "why")
            lvl = level(parts, parts[0], where)
            if len(parts) != 5: issues.append(f"{where}: needs 5 fields"); continue
            if not why: issues.append(f"{where}: no explanation")
            key, q, shown, nums, wrong = parts
            wrong = [w.strip() for w in wrong.split("; ") if w.strip()]
            if len(wrong) != 3: issues.append(f"{where}: needs 3 wrong options")
            if not re.fullmatch(r"[\d.]+( [\d.]+)*", nums): issues.append(f"{where}: bad numbers '{nums}'")
            ident = qid("n", q); check(key, where, ident)
            quiz["num"].append([ident, key, q, shown, nums.split(), wrong, lvl, why])

    if (f := qdir / "ladders.md").exists():
        cur = None
        for i, line in enumerate(f.read_text().splitlines(), 1):
            if m := re.match(r"^## (.+?) \| ([\w-]+)(?: \| (L[123]))?$", line):
                ident = qid("l", m.group(1)); check(m.group(2), f"{f.name}:{i}", ident)
                lvl = int(m.group(3)[1]) if m.group(3) else (1 if m.group(2).startswith(("y1-", "a-", "i-")) else 2)
                cur = [ident, m.group(2), m.group(1).strip(), [], lvl, [], []]; quiz["lad"].append(cur); continue
            if cur and (m := re.match(r"^x\. (.*)$", line)):  # decoy: plausible but not a step of this process
                step, _, why = m.group(1).partition(" :: ")
                cur[6].append([step.strip(), why.strip()])
                if not why.strip(): issues.append(f"ladders.md:{i}: decoy has no reason")
                continue
            if cur and (m := STEP_RE.match(line)):
                step, _, why = m.group(2).partition(" :: ")
                cur[3].append(step.strip()); cur[5].append(why.strip())
                if not why.strip(): issues.append(f"ladders.md:{i}: step has no reason")
        for lad in quiz["lad"]:
            if len(lad[3]) < 3: issues.append(f"ladders.md: {lad[2]} has fewer than 3 steps")
            if len(lad[3]) + len(lad[6]) < 5: issues.append(f"ladders.md: {lad[2]} needs {5 - len(lad[3]) - len(lad[6])} more decoy step(s) for 4-option questions")

    # Full-list questions (lists.md): "## Question | lo-key [| ordered] [| L1/L2/L3]", then "- Item | accepted [:: note]"
    # lines (accepted uses the short-answer syntax), then "why:" and "hint:". Typed one item at a time; every item is needed,
    # and an "ordered" list (a routine) must also be in order. The hint can't give away any item. "also:" lists answers
    # that are fair but aren't among the items (same syntax): they're acknowledged rather than flagged as not on the list.
    quiz["list"] = []
    if (f := qdir / "lists.md").exists():
        cur = None
        for i, line in enumerate(f.read_text().splitlines(), 1):
            where = f"lists.md:{i}"
            if m := re.match(r"^## (.+?) \| ([\w-]+)((?: \| (?:ordered|letters|L[123]))*)$", line):
                flags = m.group(3).split(" | ")
                lv = next((int(x[1]) for x in flags if re.fullmatch(r"L[123]", x)), 1 if m.group(2).startswith(("y1-", "a-", "i-")) else 2)
                ident = qid("f", m.group(1)); check(m.group(2), where, ident)
                # "letters": an acronym; each item starts with its letter(s) ("- S: Site | …"), shown in the item's own slot,
                # so the slots spell the acronym and order isn't marked separately.
                cur = [ident, m.group(2), m.group(1).strip(), [], "ordered" in flags and "letters" not in flags, lv, "", "", "", [] if "letters" in flags else None]; quiz["list"].append(cur); continue
            if line.startswith("## "): issues.append(f"{where}: can't read the heading"); cur = None; continue
            if not cur or not line.strip() or line.startswith("#"): continue
            if m := re.match(r"^- (.+?) \| (.+?)(?: :: (.+))?$", line):
                acc = " + ".join(" / ".join(dict.fromkeys(v for alt in g.split(" / ") for v in ([alt.strip(), re.sub(r"\bthe\s+", "", alt.strip())] if re.search(r"\bthe\s+\S", alt) else [alt.strip()]))) for g in m.group(2).strip().split(" + "))
                shown = m.group(1).strip()
                if cur[9] is not None:
                    lab, sep, rest = shown.partition(": ")
                    if not sep or len(lab) > 4: issues.append(f"{where}: a letters item needs its letter first, e.g. 'S: Site'"); lab, rest = "?", shown
                    cur[9].append(lab); shown = rest
                cur[3].append([shown, acc, (m.group(3) or "").strip()]); continue
            if line.startswith("why: "): cur[7] = line[5:].strip(); continue
            if line.startswith("hint: "): cur[6] = line[6:].strip(); continue
            if line.startswith("also: "): cur[8] = line[6:].strip(); continue
            issues.append(f"{where}: can't read '{line[:50]}'")
        # Every piece of an item's own wording ("Disability: GCS, pupils, glucose" → "gcs", "pupils", "glucose") is accepted for
        # that item too, unless the same words appear in another item of the list (then it would be ambiguous).
        nz = lambda x: " ".join(re.sub(r"[^a-z0-9]+", " ", x.lower().replace("ae", "e").replace("oe", "e")).split())
        def lev(x, y):
            prev = list(range(len(y) + 1))
            for i, cx in enumerate(x, 1):
                cur = [i]
                for j, cy in enumerate(y, 1): cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (cx != cy)))
                prev = cur
            return prev[-1]
        for li in quiz["list"]:
            texts = [" " + nz(it[0] + " " + it[1].replace(" / ", " ").replace(" + ", " ")) + " " for it in li[3]]
            hint = " " + nz(li[6]) + " "
            others = lambda k: [nz(x) for j, it in enumerate(li[3]) if j != k for x in re.split(r"[,;:()/]| / ", it[0] + " / " + it[1]) if nz(x)]
            for k, it in enumerate(li[3]):
                have = {nz(a) for g in it[1].split(" + ") for a in g.split(" / ")}
                pieces = re.split(r"\s*(?:[,;:()/]|\band\b|\bor\b)\s*", it[0])
                add = []
                for pc in pieces:
                    pc = re.sub(r"^(the|a|an|your|their)\s+", "", nz(pc))
                    if len(pc) < 3 or pc in have or pc in add or pc.isdigit(): continue
                    if any(f" {pc} " in t for j, t in enumerate(texts) if j != k): continue
                    if f" {pc} " in hint: continue  # the hint names it as a category; don't make it an answer
                    if len(pc) >= 5 and any(abs(len(o) - len(pc)) <= 2 and lev(o, pc) <= 2 for o in others(k)): continue  # one slip from another item
                    add.append(pc)
                if add and " + " not in it[1]: it[1] = it[1] + " / " + " / ".join(add)
        for li in quiz["list"]:
            if len(li[3]) < 2: issues.append(f"lists.md: {li[2]} has fewer than 2 items")
            if not li[7]: issues.append(f"lists.md: {li[2]} has no explanation")
            if not li[6]: issues.append(f"lists.md: {li[2]} has no hint")
            else:
                bad = [a for it in li[3] for a in leaks(li[6], it[1])]
                if bad: issues.append(f"lists.md: hint for {li[2]} gives away {bad}")
            shown = [it[0].lower() for it in li[3]]
            if len(set(shown)) != len(shown): issues.append(f"lists.md: {li[2]} repeats an item")
    claimed, more = parse_cover(qdir, lo_keys, quiz, seen)
    return quiz, issues + more, claimed


qdir = ROOT / "quiz"
if qdir.exists():
    if "pin" in sys.argv: pin_cover(qdir)
    data["quiz"], quiz_issues, cover_claims = parse_quiz(qdir, lo_keys)
    q = data["quiz"]
    lv = [r[5] for r in q["sa"]] + [r[6] for r in q["num"]] + [r[4] for r in q["lad"]] + [r[5] for r in q["list"]]
    print(f"quiz: {len(q['sa'])} short answer · {len(q['num'])} numbers · {len(q['list'])} full lists · {len(q['lad'])} ladders · levels Y1 {lv.count(1)} / Y2 {lv.count(2)} / stretch {lv.count(3)}")
    problems += [f"quiz: {i}" for i in quiz_issues]

# Multiple-choice distractors: every drug needs them; none may repeat any question's answer (so it can't be ruled out as
# "the answer to that other question"); and the right answer shouldn't stand out by length.
_SYM = {"β": " beta", "α": " alpha", "γ": " gamma", "↑": " raised ", "↓": " lowered ", "→": " leads ", "⁺": "", "²": "2", "⁻": ""}
def _norm(t):
    t = t.lower()
    for a, b in _SYM.items(): t = t.replace(a, b)
    return " ".join(re.sub(r"[^a-z0-9]+", " ", t).split())
def _toks(t): return {w for w in _norm(t).split() if len(w) >= 2}
if "drugs" in data and "quiz" in data:
    q = data["quiz"]
    answers = {}
    for c in data["drugs"]:
        for d in c["items"]:
            answers.setdefault(_norm(d["how"]), f"how {d['name']}")
            for x in d["ci"]: answers.setdefault(_norm(x["why"]), f"why {d['name']} / {x['c']}")
    for r in q["sa"]: answers.setdefault(_norm(r[4]), "short answer " + r[1])
    for r in q["num"]: answers.setdefault(_norm(r[3]), "number " + r[1])
    for l in q["lad"]:
        for st in l[3]: answers.setdefault(_norm(st), "ladder " + l[2])
    ans_toks = [(_toks(a), w) for a, w in answers.items() if len(_toks(a)) >= 3]
    long_right = []
    def check_set(right, opts, where):
        texts = [t for t, _ in opts]
        if len({_norm(t) for t in texts} | {_norm(right)}) < len(texts) + 1: problems.append(f"distractors: {where}: duplicate option")
        for t in texts:
            hit = answers.get(_norm(t))
            if hit: problems.append(f"distractors: {where}: '{t}' is the answer to {hit}"); continue
            tt = _toks(t)
            if len(tt) >= 3:  # near-copies of this question's own answer are allowed (spot-the-difference); of other answers, not
                for at, w in ans_toks:
                    if at != _toks(right) and len(tt & at) / len(tt | at) >= 0.8: problems.append(f"distractors: {where}: '{t}' is nearly the answer to {w}"); break
        lens = [len(t) for t in texts]
        if len(right) > 1.7 * max(lens) or len(right) < 0.45 * min(lens): long_right.append(where)
    for c in data["drugs"]:
        for d in c["items"]:
            if len(d["hx"]) != 3: problems.append(f"distractors: {d['name']}: no 'howx:' line (3 wrong mechanisms)")
            else: check_set(d["how"], d["hx"], f"{d['name']} how")
            for x in d["ci"]:
                if len(x["x"]) != 3: problems.append(f"distractors: {d['name']} / {x['c']}: no wrong reasons ('|| wrong ~ note | …')")
                else: check_set(x["why"], x["x"], f"{d['name']} / {x['c']}")
    def _nn(t): return re.sub(r"\s+", "", t.lower().replace("≥", ">=").replace("≤", "<=").replace("~", "").replace("μ", "u"))
    def _shape(t): return re.sub(r"(\w)s\b", r"\1", re.sub(r"\d+(?:[.,]\d+)*", "9", t.lower()))
    # A wrong value that answers another question from the same week is an error (it can be ruled out by recognition);
    # coincidences across unrelated topics (a BMI of 30, a respiratory rate of 30) are only listed with --lengths.
    num_answers = {}
    for r in q["num"]: num_answers.setdefault(_nn(r[3]), []).append((r[1].rsplit("-", 1)[0], "number: " + r[2]))
    for r in q["sa"]: num_answers.setdefault(_nn(r[4]), []).append((r[1].rsplit("-", 1)[0], "short answer " + r[1]))
    odd_format, cross = [], []
    for r in q["num"]:
        week = r[1].rsplit("-", 1)[0]
        for w in r[5]:
            if _nn(w) == _nn(r[3]): problems.append(f"distractors: number {r[2]}: wrong option equals the answer"); continue
            for wk, what in num_answers.get(_nn(w), []):
                if what == "number: " + r[2]: continue
                if wk == week: problems.append(f"distractors: number '{r[2]}': '{w}' is the answer to {what} (same week)")
                else: cross.append(f"{r[2]}: '{w}' also answers {what}")
        if all(_shape(w) != _shape(r[3]) for w in r[5]): odd_format.append(f"{r[2]}  [{r[3]}] vs [{'; '.join(r[5])}]")
    print(f"distractors: {len(odd_format)} number questions whose answer is written differently from every wrong option")
    if "--lengths" in sys.argv: print("\n".join(["  format: " + w for w in odd_format] + ["  other topic: " + c for c in cross]))
    print(f"distractors: {len(long_right)} option sets where the right answer stands out by length")
    if "--lengths" in sys.argv: print("\n".join("  length: " + w for w in long_right))

# Two top-level functions with one name silently override each other in the page script; refuse to build.
_tpl = (ROOT / "template.html").read_text()
_fn = re.findall(r"^  (?:async )?function (\w+)\(", _tpl, re.M)
_dup = sorted({n for n in _fn if _fn.count(n) > 1})
if _dup: sys.exit(f"template.html: duplicate function names {_dup}")

# My notes: the headings quick notes are filed under (conditions.md, the MLA content map's conditions by body system).
# Each is [id, name, group, synonyms, keywords]. A synonym is linked wherever a note mentions it, so two headings
# can't share one, or a name.
def parse_conditions(path):
    conds, issues, group, owner = [], [], "", {}
    fold = lambda t: unicodedata.normalize("NFD", t.lower().replace("\u2019", "'")).encode("ascii", "ignore").decode()
    for n, line in enumerate(path.read_text().split("\n"), 1):
        if line.startswith("## "): group = line[3:].strip(); continue
        if not line.strip() or line.startswith("#"): continue
        parts = [p.strip() for p in line.split("|")]
        if len(parts) == 2: parts.append("")
        if len(parts) != 3 or not parts[0]: issues.append(f"conditions.md:{n}: needs 'Name | synonyms | keywords'"); continue
        name = parts[0]
        syn = [s.strip() for s in parts[1].split(",") if s.strip()]
        keys = [k.strip().lower() for k in parts[2].split(",") if k.strip()]
        cid = re.sub(r"[^a-z0-9]+", "-", fold(name)).strip("-")
        for t in [name] + syn:
            if fold(t) in owner and owner[fold(t)] != cid: issues.append(f"conditions.md:{n}: '{t}' is also a name or synonym of {owner[fold(t)]}")
            owner[fold(t)] = cid
        if not group: issues.append(f"conditions.md:{n}: no body system heading above {name}")
        conds.append([cid, name, group, syn, keys])
    ids = [c[0] for c in conds]
    issues += [f"conditions.md: duplicate heading {i}" for i in sorted({i for i in ids if ids.count(i) > 1})]
    return conds, issues

if (ROOT / "conditions.md").exists():
    data["conds"], cond_issues = parse_conditions(ROOT / "conditions.md")
    problems += cond_issues
    print(f"my notes: {len(data['conds'])} headings in {len({c[2] for c in data['conds']})} groups")

# Muscles, nerves and arteries (anatomy/*.md): reference cards in the Anatomy tab, and the drills built from them.
# Muscle nerve and blood-supply text links to the nerve and artery cards it names; each nerve's muscle list must
# agree with those muscles' own nerve lines.
AREF_FIELDS = {"m": ("o", "i", "n", "a", "x"), "n": ("r", "m", "s", "c", "j"), "a": ("f", "b", "bo", "s", "c")}
AREF_NEED = {"m": ("o", "i", "n", "a", "x"), "n": ("r", "s"), "a": ("f", "s")}
AREF_GENERIC = set("nerve nerves artery arteries branch branches division trunk arch of the and to lateral medial deep superficial common anterior posterior superior inferior upper lower left right cutaneous thigh greater lesser long short dorsal minor major".split())

def _slug(t): return re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode()).strip("-")
def _fold(t): return " ".join(re.sub(r"[^a-z0-9]+", " ", unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode()).split())

def parse_aref(folder):
    secs, ents, issues, sec, ent = [], {}, [], None, None
    for path in sorted(folder.glob("*.md")):
        for n, raw in enumerate(path.read_text().split("\n"), 1):
            line = raw.rstrip(); where = f"{path.name}:{n}"
            if not line.strip() or (line.startswith("# ") and not line.startswith("## ")): continue
            if m := re.match(r"^= ([mna]) ([a-z]+) \| (.+)$", line):
                sec = {"id": f"{m.group(1)}-{m.group(2)}", "k": m.group(1), "title": m.group(3).strip(), "groups": []}; secs.append(sec); ent = None; continue
            if m := re.match(r"^== (.+)$", line):
                sec["groups"].append({"t": m.group(1).strip(), "items": []}); continue
            if m := re.match(r"^## (.+?)(?: \| (.+))?$", line):
                if not sec: issues.append(f"{where}: entry before any '= ' section"); continue
                if not sec["groups"]: sec["groups"].append({"t": "", "items": []})
                name = m.group(1).strip(); eid = sec["k"] + "-" + _slug(name)
                if eid in ents: issues.append(f"{where}: duplicate entry {name}")
                ent = {"id": eid, "k": sec["k"], "sec": sec["id"], "g": len(sec["groups"]) - 1, "name": name,
                       "al": [a.strip() for a in (m.group(2) or "").split(",") if a.strip()], "f": {}}
                ents[eid] = ent; sec["groups"][-1]["items"].append(eid); continue
            if m := re.match(r"^([a-z]+): (.+)$", line):
                if not ent: issues.append(f"{where}: field outside an entry"); continue
                k, v = m.groups()
                if k not in AREF_FIELDS[ent["k"]]: issues.append(f"{where}: unknown field '{k}:' for a {ent['k']} entry"); continue
                if k in ent["f"]: issues.append(f"{where}: {ent['name']} has two '{k}:' lines")
                ent["f"][k] = v.strip(); continue
            issues.append(f"{where}: can't read '{line[:50]}'")
    for e in ents.values():
        miss = [k for k in AREF_NEED[e["k"]] if k not in e["f"]]
        if miss: issues.append(f"{e['name']}: missing {', '.join(m + ':' for m in miss)}")
        if e["k"] == "a" and "b" in e["f"] and "bo" in e["f"]: issues.append(f"{e['name']}: has both b: and bo:")

    # Name patterns: "X nerve(s)" / "X artery/arteries" anywhere in a muscle's text; other names and aliases as written.
    def pats(e):
        out = []
        for t in [e["name"]] + e["al"]:
            t = re.sub(r"\s*\([^)]*\)", "", t).strip(); f = _fold(t)
            if len(f) <= 3 and not f.startswith("cn "): continue
            if e["k"] == "n" and (mm := re.match(r"^(.*) nerves?$", f)) and mm.group(1): out.append(r"\b" + re.escape(mm.group(1)) + r" nerves?\b")
            elif e["k"] == "a" and (mm := re.match(r"^(.*) arter(?:y|ies)$", f)) and mm.group(1): out.append(r"\b" + re.escape(mm.group(1)) + r" arter(?:y|ies)\b")
            else: out.append(r"\b" + re.escape(f) + r"\b")
        return [re.compile(p) for p in out]
    PAT = {k: [(e["id"], p) for e in ents.values() if e["k"] == k for p in pats(e)] for k in "na"}

    def spans(text, kind):
        """[[start, end, id]] in the original text: longest names win, so "lateral circumflex femoral artery" isn't also "femoral artery"."""
        low = text.lower(); found = []
        # _fold changes punctuation; match on a lower-cased copy with punctuation turned into spaces, same length
        flat = re.sub(r"[^a-z0-9]", " ", unicodedata.normalize("NFD", low).encode("ascii", "replace").decode().replace("?", " "))
        if len(flat) != len(text): flat = re.sub(r"[^a-z0-9]", " ", low)
        for eid, p in PAT[kind]:
            for m in p.finditer(flat): found.append((m.end() - m.start(), m.start(), m.end(), eid))
        found.sort(key=lambda x: (-x[0], x[1])); taken = []
        for _, s, t, eid in found:
            if all(t <= a or s >= b for a, b, _ in taken):
                # "lateral and medial pectoral nerves", "superior and inferior gluteal arteries": link the whole phrase
                # unless the first word makes a name of its own: "inferior and superior gluteal arteries" links both
                if (pre := re.search(r"\b(lateral|medial|upper|lower|superior|inferior|anterior|posterior|left|right|deep|superficial) and $", flat[:s])) and all(pre.start() >= b or s <= a for a, b, _ in taken):
                    w = pre.group(1); other = w + flat[s:t][flat[s:t].index(" "):]
                    hit = next((oid for oid, op in PAT[kind] if oid != eid and op.fullmatch(other)), None)
                    if hit: taken.append((pre.start(), pre.start() + len(w), hit))
                    # only when the card covers both ("Pectoral nerves"), not when it's just the second ("Inferior epigastric artery")
                    elif not _fold(ents[eid]["name"]).startswith(flat[s:t].split(" ")[0] + " "): s = pre.start()
                taken.append((s, t, eid))
        return [list(x) for x in sorted(taken)]

    names = sorted(((_fold(re.sub(r"\s*\((hand|foot)\)", "", t)), e["id"]) for e in ents.values() if e["k"] == "m" for t in [e["name"]] + e["al"]), key=lambda x: -len(x[0]))
    names_exact = {_fold(t): e["id"] for e in ents.values() if e["k"] == "m" for t in [e["name"]] + e["al"]}
    def muscle_of(item):
        f = _fold(item)
        for nm, eid in sorted(names_exact.items(), key=lambda x: -len(x[0])):
            if f == nm or f.startswith(nm + " "): return eid
        for nm, eid in names:
            if f == nm or f.startswith(nm + " "): return eid
        return None
    art_names = {}
    for e in ents.values():
        if e["k"] == "a":
            for t in [e["name"]] + e["al"]:
                art_names[_fold(re.sub(r"\s*\([^)]*\)", "", t)).replace("arteries", "artery")] = e["id"]
    def artery_of(item):
        f = _fold(re.sub(r"\s*\([^)]*\)", "", item)).replace("arteries", "artery")
        f2 = re.sub(r"^(left|right) ", "", f)
        return art_names.get(f) or art_names.get(f2)
    GEN_ACC = {"artery", "arteries", "branch", "branches", "trunk", "the", "a", "an"}
    def acc_of(item, eid):
        alts = []
        base = re.sub(r"\s*\([^)]*\)", "", item).strip()
        if eid and ents[eid]["k"] == "m":
            e = ents[eid]
            for t in [e["name"]] + e["al"]: alts.append(re.sub(r"\s*\([^)]*\)", "", t).strip())
        else:
            words = [w for w in _fold(base).split() if w not in GEN_ACC]
            core = " ".join(words)
            core = re.sub(r"^(to|of) ", "", core)
            alts.append(core)
            if re.match(r"^(left|right) ", core): alts.append(re.sub(r"^(left|right) ", "", core))
            if " of " in core: alts.append(core.split(" of ")[0])
            alts += [b.strip() for b in re.findall(r"\(([^)]*)\)", item) if len(b.strip()) > 3]
            if eid: alts += [re.sub(r"\s*\([^)]*\)", "", t).strip() for t in ents[eid]["al"]]
        seen, out = set(), []
        for a in alts:
            if a and _fold(a) not in seen: seen.add(_fold(a)); out.append(a)
        return " / ".join(out)

    links = 0
    for e in ents.values():
        e["sp"] = {}
        if e["k"] == "m":
            for k, kind in (("n", "n"), ("a", "a")):
                if k in e["f"]:
                    e["sp"][k] = spans(e["f"][k], kind); links += len(e["sp"][k])
        if e["k"] == "n" and "m" in e["f"]:
            e["list"] = []
            for item in [x.strip() for x in e["f"]["m"].split("; ") if x.strip()]:
                mid = muscle_of(item)
                if not mid: issues.append(f"{e['name']}: '{item}' isn't a muscle in anatomy/")
                elif e["id"] not in [s[2] for s in ents[mid]["sp"].get("n", [])]: issues.append(f"{e['name']} lists {item}, but {ents[mid]['name']}'s nerve line doesn't name it: '{ents[mid]['f']['n']}'")
                e["list"].append([item, acc_of(item, mid), mid])
        if e["k"] == "a" and ("b" in e["f"] or "bo" in e["f"]):
            e["ord"] = "bo" in e["f"]
            e["list"] = []
            for item in [x.strip() for x in (e["f"].get("bo") or e["f"]["b"]).split("; ") if x.strip()]:
                aid = artery_of(item)
                e["list"].append([item, acc_of(item, aid), aid if aid != e["id"] else None])
    # Every muscle a nerve card names should list that nerve back (the "m:" line of the nerve).
    listed = {(mid, e["id"]) for e in ents.values() if e["k"] == "n" for _, _, mid in e.get("list", []) if mid}
    # (a muscle can mention other nerves too: "deep branch of the radial nerve" is listed under the posterior interosseous nerve)
    for e in ents.values():
        if e["k"] != "m": continue
        named = [nid for s, _, nid in e["sp"].get("n", []) if ents[nid].get("list") is not None and not e["f"]["n"][max(0, s - 14):s].endswith("with the ")]
        if named and not any((e["id"], nid) in listed for nid in named): issues.append(f"{e['name']}'s nerve line names {', '.join(ents[n]['name'] for n in named)}, but none of them lists it under m:")
    # Injury lines are asked as "which nerve?", so they can't give the nerve's own name away.
    for e in ents.values():
        if e["k"] == "n" and "j" in e["f"]:
            own = {w for t in [e["name"]] + e["al"] for w in _fold(re.sub(r"\s*\([^)]*\)", "", t)).split() if len(w) >= 4 and w not in AREF_GENERIC}
            said = set(_fold(e["f"]["j"]).split())
            hit = [w for w in own if any(x == w or (len(w) >= 6 and x[:6] == w[:6]) for x in said)]
            if hit: issues.append(f"{e['name']}: j: gives the name away ({', '.join(hit)})")
    for e in ents.values():
        e["search"] = " ".join([e["name"], *e["al"], *e["f"].values()]).lower()
        if not e["sp"]: del e["sp"]
    return {"secs": secs, "ents": ents}, issues, links

if (ROOT / "anatomy").is_dir():
    data["aref"], aref_issues, aref_links = parse_aref(ROOT / "anatomy")
    E = data["aref"]["ents"].values()
    print(f"anatomy reference: {sum(e['k'] == 'm' for e in E)} muscles · {sum(e['k'] == 'n' for e in E)} nerves · {sum(e['k'] == 'a' for e in E)} arteries · {aref_links} links")
    problems += [f"anatomy: {i}" for i in aref_issues]

# Anatomy spotter (spotter/stations.md, with pins.json and img/*.avif made by spotter/all.js from 3D models): each view is
# one picture, each pin on it has questions. "~latrot" and "~medrot" in the marking stand for the ways to say it.
SPOT_REGIONS = [["upper", "Upper limb"], ["lower", "Lower limb"], ["thorax", "Thorax"], ["abdomen", "Abdomen"], ["pelvis", "Pelvis"], ["head", "Head and neck"], ["neuro", "Brain and spinal cord"]]
SPOT_SYS = {"sk": "bone", "mu": "muscle", "ne": "nerve", "va": "vessel", "vi": "organ", "jo": "structure"}
SPOT_ASK = {"N": "Which nerve supplies the pinned muscle?", "X": "What is the main action of the pinned muscle?", "A": "Which artery supplies the pinned muscle?"}
def _rot(a, b):
    return " / ".join([f"{a} rotat", f"{a}ly rotat", f"{b} rotat", f"{b}ly rotat", f"rotates {a}ly", f"rotates {b}ly", f"rotate {a}ly", f"rotate {b}ly", f"rotation {a}ly", f"rotates the arm {a}ly", f"rotates the hip {a}ly", f"rotates the thigh {a}ly"])
SPOT_MARK = {"~latrot": _rot("lateral", "external"), "~medrot": _rot("medial", "internal") + " / inward rotat"}

def parse_spotter(folder, los, ents):
    """{"regs": [...], "views": {id: [title, region, w, h, image, whole-model image, its place [x, y, w, h] in the close-up's units]}, "pins": [[view, name, aref id, x, y, dx, dy, outline, kind]], "qs": [[id, pin, LO, question, marking, answer, why, extra]]}"""
    pins_at = json.loads((folder / "pins.json").read_text())
    views, pins, qs, issues, seen, whole = {}, [], [], [], set(), set()
    regs = {r for r, _ in SPOT_REGIONS}
    def read(fname):
      view, on = None, None   # the picture and the pin that the next lines are about
      for n, raw in enumerate((folder / fname).read_text().split("\n"), 1):
        line = raw.rstrip(); where = f"{fname}:{n}"
        if line.startswith("whole:"): whole.add(view)
        if not line.strip() or line.startswith("#") or re.match(r"^(frame|show|ghost|cut|whole):", line): continue
        if line.startswith("& "):   # more pins, or questions, for a picture that is already there
            view, on = line[2:].strip(), None
            if view not in views: issues.append(f"{where}: no picture called {view}")
            continue
        if line.startswith("@ "):
            on = next((i for i, p in enumerate(pins) if p[:2] == [view, line[2:].strip()]), None)
            if on is None: issues.append(f"{where}: no pin on {view} for {line[2:]}")
            continue
        if line.startswith("= "):
            f = [x.strip() for x in line[2:].split(" | ")]; view, on = f[0], None
            o = dict(re.findall(r"\b(w|h) (\d+)", f[4] if len(f) > 4 else ""))
            if view in views: issues.append(f"{where}: two views called {view}")
            if f[2] not in regs: issues.append(f"{where}: unknown region {f[2]}")
            img = folder / "img" / f"{view}.avif"
            if not img.exists(): issues.append(f"{where}: no picture for {view}"); data64 = ""
            else: data64 = base64.b64encode(img.read_bytes()).decode()
            views[view] = [f[1], f[2], int(o.get("w", 800)), int(o.get("h", 640)), data64]
            far, at = folder / "img" / f"{view}.whole.avif", pins_at.get(view, {}).get("@whole")
            if at and far.exists(): views[view] += [base64.b64encode(far.read_bytes()).decode(), at]
            continue
        if line.startswith("+ "):
            if (view, "w") not in seen and view in whole and len(views[view]) < 7: issues.append(f"{where}: no whole-model picture for {view}")
            seen.add((view, "w")); f = [x.strip() for x in re.split(r" \|(?= |$)", line[2:])]
            ref = f[2] if len(f) > 2 else ""
            if ref and ref not in ents: issues.append(f"{where}: no reference card {ref}"); ref = ""
            at = pins_at.get(view, {}).get(f[1])
            if not at: issues.append(f"{where}: {f[1]} has no pin on {view}"); at = {"x": 0, "y": 0, "d": [0, 0], "o": ""}
            W, H = views[view][2:4]
            if not (0 < at["x"] < W and 0 < at["y"] < H): issues.append(f"{where}: the pin for {f[1]} is off the picture")
            if any(p[:2] == [view, f[1]] for p in pins): issues.append(f"{where}: {f[1]} is on {view} twice")
            on = len(pins)
            pins.append([view, f[1], ref, round(at["x"]), round(at["y"]), at["d"][0], at["d"][1], at["o"], SPOT_SYS.get(f[0][:2], "structure")]); continue
        f = [x.strip() for x in line.split(" | ")]
        was = f.pop()[5:] if len(f) == 6 and f[5].startswith("was: ") else None   # the wording a reworded question had before, so its progress stays
        if len(f) != 5: issues.append(f"{where}: needs 5 parts: '{line[:60]}'"); continue
        lo, q, acc, model, why = f
        if lo not in los: issues.append(f"{where}: no LO {lo}")
        q = SPOT_ASK.get(q, q)
        for k, v in SPOT_MARK.items(): acc = acc.replace(k, v)
        if "~" in acc: issues.append(f"{where}: unknown marking word in '{acc}'")
        if on is None: issues.append(f"{where}: a question with no pin"); continue
        i = qid("sp", f"{view}|{pins[on][1]}|{was or q}")
        if i in seen: issues.append(f"{where}: the same question twice on one pin")
        seen.add(i); qs.append([i, on, lo, q, acc, model, why])
    read("stations.md")
    models = add_rhodri(folder, los, ents, pins_at, views, pins, qs, seen, issues, read) if (folder / "rhodri" / "data.json").exists() else []
    cut = add_cuts(folder, pins, qs, issues)
    asked = {q[1] for q in qs}
    issues += [f"spotter: {p[1]} on {p[0]} has no question" for i, p in enumerate(pins) if i not in asked]
    if (folder / "names.md").exists(): add_names(folder, pins, qs, issues)
    if (folder / "nouns.txt").exists(): add_nouns(folder, pins, qs, issues)
    share_names(pins, qs)
    okinds, order = add_orders(folder, los, views, pins, issues)
    guides, lv = add_guides(folder, views, pins, qs, models, cut, issues)
    areas, places, same = add_areas(folder, views, pins, qs, order, issues)
    return {"regs": SPOT_REGIONS, "areas": areas, "at": places, "same": same, "views": views, "pins": pins, "qs": qs, "okinds": okinds, "ord": order, "models": models, "guides": guides, "lv": lv}, issues

def add_rhodri(folder, los, ents, pins_at, views, pins, qs, seen, issues, read):
    """The questions ported from Rhodri Davies's anatomy app (rhodri/data.json), with his lab photos and the extra pins and
    pictures in rhodri.md. A question's eighth part says {"s": 1 his or 2 in both sets, "nm": asks for the name, "r": region,
    "n"/"c": name and reference card when there is no picture (its pin is -1)}."""
    R = json.loads((folder / "rhodri" / "data.json").read_text())
    shapes = json.loads((folder / "rhodri" / "shapes.json").read_text())   # width / height of each original photo: they are kept whole
    want = {q[1] for q in R["qs"] if q[1]}
    at = {f"{p[0]}|{p[1]}": i for i, p in enumerate(pins)}
    view = None
    for n, raw in enumerate((folder / "rhodri.md").read_text().split("\n"), 1):
        line, where = raw.rstrip(), f"rhodri.md:{n}"
        if line.startswith("& "): view, head = line[2:].strip(), None; continue
        if line.startswith("= "): head = [x.strip() for x in line[2:].split(" | ")]; view = head[0]; continue
        if not line.startswith("+ "): continue
        f = [x.strip() for x in re.split(r" \|(?= |$)", line[2:])]; key = f"{view}|{f[1]}"
        if key not in want: continue   # drawn, but no question uses it
        if key in at: issues.append(f"{where}: {key} is already in stations.md"); continue
        if view not in views:
            o = dict(re.findall(r"\b(w|h) (\d+)", head[4] if len(head) > 4 else "")); img, far = folder / "img" / f"{view}.avif", folder / "img" / f"{view}.whole.avif"
            if not img.exists(): issues.append(f"{where}: no picture for {view}"); continue
            views[view] = [head[1], head[2], int(o.get("w", 800)), int(o.get("h", 640)), base64.b64encode(img.read_bytes()).decode()]
            if "@whole" in pins_at.get(view, {}): views[view] += [base64.b64encode(far.read_bytes()).decode(), pins_at[view]["@whole"]]
        p = pins_at.get(view, {}).get(f[1])
        if not p: issues.append(f"{where}: {f[1]} has no pin on {view}"); continue
        if len(f) > 2 and f[2] and f[2] not in ents: issues.append(f"{where}: no reference card {f[2]}"); f[2] = ""
        at[key] = len(pins); pins.append([view, f[1], f[2] if len(f) > 2 else "", round(p["x"]), round(p["y"]), p["d"][0], p["d"][1], p["o"], SPOT_SYS.get(f[0][:2], "structure")])
    for k in R["photos"]:   # the Mac saves big AVIFs as tiles, and Chrome shows those as blank if a side is an odd number of pixels
        b = (folder / "photos" / f"{k[2:]}.avif").read_bytes(); W, H = max((int.from_bytes(b[m.end() + 4:m.end() + 8], "big"), int.from_bytes(b[m.end() + 8:m.end() + 12], "big")) for m in re.finditer(b"ispe", b))
        if W % 2 or H % 2: issues.append(f"rhodri: photo {k[2:]} is {W}x{H}: Chrome needs even sides")
        if abs(W / H / shapes[k] - 1) > .01 or abs(R["photos"][k][2] / R["photos"][k][3] / shapes[k] - 1) > .01: issues.append(f"rhodri: photo {k[2:]} is cropped: its shape isn't the original's")
    for k, (title, reg, w, h) in R["photos"].items(): views[k] = [title, reg, w, h, base64.b64encode((folder / "photos" / f"{k[2:]}.avif").read_bytes()).decode()]
    for k, p in R["pins"].items():
        v = views[p[0]]
        if not (0 < p[2] < v[2] and 0 < p[3] < v[3]): issues.append(f"rhodri: the pin for {k} is off the photo")
        at[k] = len(pins); pins.append([p[0], p[1], p[7] if p[7] in ents else "", round(p[2]), round(p[3]), p[4], p[5], "", p[6]])
    if (folder / "standins.md").exists():   # 3D pictures for what the lab photos don't show
        n0 = len(pins); read("standins.md")
        for i in range(n0, len(pins)): at[f"{pins[i][0]}|{pins[i][1]}"] = i
    both = set(R["both"])
    for q in qs: q.append({"s": 2} if q[0] in both else {})
    for slug, pin, lo, q, acc, model, why, reg, name, ref, nm, _ in R["qs"]:
        if lo not in los: issues.append(f"rhodri: no LO {lo} for {name}")
        if pin and pin not in at: issues.append(f"rhodri: no pin {pin}"); continue
        i = qid("sr", f"{slug}|{R['was'].get(f'{slug}|{q}', q)}")   # "was": the wording a reworded question had before, so its progress stays
        if i in seen: issues.append(f"rhodri: the same question twice: {slug} {q}")
        seen.add(i); x = {"s": 1}
        if nm: x["nm"] = 1
        if not pin: x |= {"n": name, "c": ref if ref in ents else ""}
        elif pins[at[pin]][1] != name: x["n"] = name
        if not pin or views[pins[at[pin]][0]][1] != reg: x["r"] = reg
        qs.append([i, at[pin] if pin else -1, lo, q, acc, model, why, x])
    # The lab's models: [id, name, model number, region, its photos, the photo on its card]. Every photo belongs to one.
    ofm = [p for m in R["models"] for p in m[4]]
    if sorted(ofm) != sorted(R["photos"]): issues.append(f"rhodri: models and photos don't match: {sorted(set(ofm) ^ set(R['photos'])) or 'one is listed twice'}")
    return R["models"]


def add_cuts(folder, pins, qs, issues):
    """cut.txt: structures that no learning outcome covers. Their questions and pins are dropped here, and their guide numbers in add_guides."""
    cut = {l.split(" | ")[0].strip() for l in (folder / "cut.txt").read_text().split("\n") if l.strip() and not l.startswith("#")}
    name = lambda q: pins[q[1]][1] if q[1] >= 0 else q[7]["n"]
    issues += [f"cut.txt: the spotter has no {n}" for n in sorted(cut - {name(q) for q in qs})]
    n0 = len(qs); qs[:] = [q for q in qs if name(q) not in cut]; at = {-1: -1}
    for i, p in enumerate(pins):
        if p[1] not in cut: at[i] = len(at) - 1
    for q in qs: q[1] = at[q[1]]
    pins[:] = [p for p in pins if p[1] not in cut]
    print(f"spotter: {n0 - len(qs)} questions left out, on {len(cut)} structures that no LO covers")
    return cut


def add_names(folder, pins, qs, issues):
    """A naming question (names.md) for each pin that has none, so that every pin on a model can be named."""
    N = {}
    for n, raw in enumerate((folder / "names.md").read_text().split("\n"), 1):
        if not raw.strip() or raw.startswith("#"): continue
        f = raw.split(" | ")
        if len(f) != 3 or f[0] in N: issues.append(f"names.md:{n}: {'needs three parts' if len(f) != 3 else f[0] + ' is there twice'}"); continue
        N[f[0]] = f[1:]
    has, lo, used = {q[1] for q in qs if q[7].get("nm")}, {}, set()
    for q in qs: lo.setdefault(q[1], q[2])
    for i, p in enumerate(pins):
        if i in has or i not in lo: continue
        if p[1] not in N: issues.append(f"names.md: nothing for {p[1]} ({p[0]})"); continue
        what, acc = N[p[1]]; used.add(p[1])
        qs.append([qid("sn", f"{p[0]}|{p[1]}"), i, lo[i], what if what.endswith("?") else f"Name the pinned {what}.", acc, p[1] + ".", "", {"nm": 1}])
    if set(N) - used: issues.append(f"names.md: not needed: {', '.join(sorted(set(N) - used))}")


def share_names(pins, qs):
    """Marks naming questions for what they ask. A word the question already says isn't asked for again ("the pinned part of the uterus":
    "cervix" will do), the same question about the same structure takes the same answers on every picture ("ACL", "bladder",
    "collarbone"), and a question that wants the side says so."""
    side, by = re.compile(r"\b(left|right)\b", re.I), {}
    def said(g, q): return not side.search(g) and any(re.search(r"\b" + re.escape(x), q, re.I) for x in g.split(" / "))
    for q in qs:
        if len(q) < 8 or not q[7].get("nm") or ", and " in q[3]: continue
        q[4] = " || ".join(" + ".join([g for g in w.split(" + ") if not said(g, q[3])] or [w]) for w in q[4].split(" || "))
        by.setdefault((re.sub(r" muscle$", "", pins[q[1]][1] if q[1] >= 0 else q[7]["n"]), q[3]), []).append(q)
    for L in by.values():
        ways = list(dict.fromkeys(w for q in L for w in q[4].split(" || ")))
        for q in L:
            q[4] = " || ".join(sorted(ways, key=lambda w: w not in q[4].split(" || ")))   # its own first
            if not side.search(q[3]) and all(any(all(side.search(x) for x in g.split(" / ")) for g in w.split(" + ")) for w in ways): q[3] = q[3].rstrip(".") + ", including left or right."


def add_nouns(folder, pins, qs, issues):
    """nouns.txt: "the pinned structure" becomes "the pinned valve", "the pinned opening" and so on. Runs after the ids are made."""
    N = {}
    for n, raw in enumerate((folder / "nouns.txt").read_text().split("\n"), 1):
        if not raw.strip() or raw.startswith("#"): continue
        what, _, names = raw.partition(" | ")
        for x in names.split("; "):
            if not x or x in N: issues.append(f"nouns.txt:{n}: {x + ' is there twice' if x else 'needs two parts'}")
            N[x] = what
    def many(w):   # "lobe of the brain" -> "lobes of the brain"
        head, of, rest = w.partition(" of "); return head + ("es" if re.search(r"(x|s|sh|ch)$", head) else "s") + of + rest
    used = set()
    for q in qs:
        w = N.get(pins[q[1]][1]) if q[1] >= 0 else None
        if not w or "pinned structure" not in q[3]: continue
        used.add(pins[q[1]][1])
        q[3] = re.sub(r"\bpinned structure(s?)\b", lambda m: "pinned " + (w[1:] if w[0] == "!" else many(w) if m[1] else w), q[3])
    if set(N) - used: issues.append(f"nouns.txt: not needed: {', '.join(sorted(set(N) - used))}")


def _sp_norm(s):
    """A structure's name without the words that differ from list to list: "Pectoralis minor muscle" and "Pectoralis minor"."""
    s = re.sub(r"[^a-z0-9 ]", " ", re.sub(r"\(.*?\)", "", s.lower()))
    for a, b in [(r"\bcn [ivx]+\b", ""), (r"\bv[123]\b", ""), (r"\b(left|right|muscles?|bone|the|of|to|and|in|part|cartilage|gland|body)\b", ""), ("peroneal", "fibular"), ("profunda femoris", "deep femoral"), ("profunda brachii", "deep brachial"), ("scalenus", "scalene"), (r"s\b", "")]: s = re.sub(a, b, s)
    return " ".join(sorted(s.split()))

def add_guides(folder, views, pins, qs, models, cut, issues):
    """The numbers in the lab models' guides (guides.md) → [[id, model, model number, region, lab model id or "", [[number, pin or -1, name]]]],
    and how close each pin is to the real spotter, one digit a pin: 2 = numbered in a guide, 1 = on another lab model, 0 = neither.
    A question with no picture gets "l": 1 if its structure is on a lab model but has no number in a guide."""
    at = {f"{p[0]}|{p[1]}": i for i, p in enumerate(pins)}; out, named, also, labs, sec = [], set(), set(), {m[0]: m for m in models}, ""
    for n, raw in enumerate((folder / "guides.md").read_text().split("\n"), 1):
        line, where = raw.strip(), f"guides.md:{n}"
        if not line or line.startswith("#"): continue
        if line.startswith("@ "): sec = line[2:].strip(); continue
        f = [x.strip() for x in line[2:].split(" | ")] if line.startswith("= ") else [x.strip() for x in line.replace("also: ", "").split(" | ")]
        if line.startswith("= "):
            if len(f) != 5 or f[3] not in dict(SPOT_REGIONS) or f[4] != "-" and f[4] not in labs: issues.append(f"{where}: needs guide | model | number | region | lab model or -"); continue
            if f[4] != "-" and labs[f[4]][2] != f[2]: issues.append(f"{where}: {f[4]} is model {labs[f[4]][2]}, not {f[2]}")
            out.append([f[0], f[1], f[2], f[3], "" if f[4] == "-" else f[4], []]); sec = ""; continue
        if line.startswith("also: "):
            if "|".join(f) not in at: issues.append(f"{where}: no pin {f}")
            else: also.add(at["|".join(f)])
            continue
        if len(f) != 3 or not out: issues.append(f"{where}: needs number | picture | name"); continue
        if f[2] in cut: continue
        no = f"{sec} {f[0]}".strip(); i = -1 if f[1] == "-" else at.get(f"{f[1]}|{f[2]}")
        if i is None: issues.append(f"{where}: no pin for {f[2]} on {f[1]}"); continue
        if any(r[0] == no for r in out[-1][5]): issues.append(f"{where}: number {no} is there twice")
        out[-1][5].append([no, i, f[2]] if i < 0 else [no, i]); named.add(_sp_norm(f[2]))
        if i >= 0: also.add(i)
    lab = {q[1] for q in qs if q[7].get("s")}; photo = {_sp_norm(p[1]) for p in pins if re.match(r"ph\d", p[0])}
    lv = "".join("2" if i in also or _sp_norm(p[1]) in named else "1" if i in lab or _sp_norm(p[1]) in photo else "0" for i, p in enumerate(pins))
    for q in qs:
        if q[1] < 0 and _sp_norm(q[7]["n"]) not in named: q[7]["l"] = 1
    return out, lv


SPOT_ORGANS = set("heart lung liver stomach spleen pancreas kidney gallbladder rectum uterus ovary testis duodenum jejunum ileum caecum oesophagus thymus tongue".split()) | {"urinary bladder", "small intestine", "ascending colon"}
def add_orders(folder, los, views, pins, issues):
    """spotter/order.md → [[id, pin or -1, LO, region, kind, title, steps, a note for each step, why]], and the kinds.
    A question takes the first structure named for it that has a pin, on a lab photo if there is one. The title then says
    "the pinned artery" instead of its name; if it's neither there nor one of the steps, the title has to say so itself."""
    kinds, out, kind, head, steps, seen = [], [], None, None, None, set()
    bare = lambda s: re.sub(r"[^a-z0-9 ]", "", re.sub(r"\(.*?\)", "", s.lower()).replace("-", " ")).strip()
    for n, raw in enumerate((folder / "order.md").read_text().split("\n"), 1):
        line, where = raw.strip(), f"order.md:{n}"
        if not line or line.startswith("#"): continue
        if line.startswith("@ "): kind, name = [x.strip() for x in line[2:].split(" | ")]; kinds.append([kind, name]); continue
        if line.startswith("= "): head, steps = [x.strip() for x in line[2:].split(" | ")], None; was = head.pop()[5:] if len(head) == 5 and head[4].startswith("was: ") else None; continue
        if not line.startswith("why: "):
            steps = [re.match(r"(.*?)(?: \{(.*)\})?$", x.strip()).groups() for x in line.split(" > ")]; continue
        if not head or not steps or len(head) != 4: issues.append(f"{where}: needs a title line with 4 parts, then the steps"); continue
        title, reg, lo, want = head; names = [a for a, _ in steps]
        if lo not in los: issues.append(f"{where}: no LO {lo}")
        if reg not in dict(SPOT_REGIONS): issues.append(f"{where}: unknown region {reg}")
        if not 3 <= len(steps) <= 9 or len({bare(a) for a in names}) != len(steps): issues.append(f"{where}: needs 3 to 9 different steps")
        pin = -1
        for near, w in [(near, w) for near in (True, False) for w in want.split("; ")]:   # this region first, then any other
            hit = [i for i, p in enumerate(pins) if bare(p[1].split(" ·")[0]) == bare(w) and (views[p[0]][1] == reg or not near)]
            if hit: pin = min(hit, key=lambda i: (not re.match(r"ph\d", pins[i][0]), i)); break
        i = qid("so", f"{reg}|{was or title}")
        if i in seen: issues.append(f"{where}: the same question twice")
        seen.add(i); shown = title
        if pin >= 0:
            nm = re.sub(r" \(.*?\)|^(Left|Right) ", "", pins[pin][1].split(" ·")[0]); nm = nm[0].upper() + nm[1:]; k = pins[pin][8]
            k = next((x for x in ("artery", "vein", "sinus", "duct", "nerve", "gland", "ligament", "bone", "muscle") if x in nm.lower().split()), k)
            if k == "nerve" and "nerve" not in nm.lower() and nm != "Brachial plexus": k = "structure"
            if nm.lower() in SPOT_ORGANS: k = "organ"
            elif k == "organ": k = "structure"
            shown = re.sub(r"\b(the |a )?(left |right )?" + re.escape(nm) + r"\b", f"the pinned {k}", title, count=1, flags=re.I)
            if shown.startswith("the pinned"): shown = "T" + shown[1:]
            one = lambda x: re.sub(r"s\b", "", bare(x))
            instep = any(re.search(r"\b" + re.escape(one(nm)) + r"\b", one(a)) or one(nm).startswith(one(a)) for a in names)
            if "pinned" not in shown and not instep: issues.append(f"{where}: the pin ({nm}) is neither a step nor in the title '{title}'")
        elif "pinned" in title: issues.append(f"{where}: '{title}' has no pin")
        else: print(f"  no picture for: {title} ({want})")
        out.append([i, pin, lo, reg, kind, shown, names, [b or "" for _, b in steps], line[5:]])
        head = None
    return kinds, out


def add_areas(folder, views, pins, qs, order, issues):
    """areas.md → [[id, name, region]], {structure: "<type letter><area numbers, split by commas>"} and {structure: the name it is
    listed under, if another}. A structure is keyed by its name without a final " muscle", with "|<region>" after it where the
    name means two things. An order question that has areas of its own gets them as its tenth part."""
    regs, areas, at, own, reg, num, same = dict(SPOT_REGIONS), [], {}, {}, None, {}, {}
    bare = lambda s: re.sub(r" muscle$", "", s)
    def key_of(name):
        only = re.search(r" \[(\w+)\]$", name); return bare(name[:only.start()]) + "|" + only[1] if only else bare(name)
    for n, raw in enumerate((folder / "areas.md").read_text().split("\n"), 1):
        line, where = raw.strip(), f"areas.md:{n}"
        if line.startswith("## "): reg = line[3:].split(" | ")[0]; continue
        if not reg or not line: continue
        if reg == "same":
            main, others = line.split(" = ")
            for k in map(key_of, others.split(" | ")):
                if k not in at or k in same: issues.append(f"{where}: {k} is {'there twice' if k in same else 'in no area'}")
                same[k] = main
            continue
        if reg != "order" and reg not in regs: issues.append(f"{where}: unknown region {reg}"); continue
        if line.startswith("= "): a, name = line[2:].split(" | "); num[a] = len(areas); areas.append([a, name, reg]); continue
        if line.startswith("+ "):
            title, ids = line[2:].rsplit(" | ", 1); ids = ids.split(", ")
            if title in own: issues.append(f"{where}: '{title}' is there twice")
            if any(i not in num for i in ids): issues.append(f"{where}: unknown area in '{ids}'"); continue
            own[title] = [num[i] for i in ids]; continue
        m = re.match(r"([mnavbjo]): (.+)$", line)
        if not m: issues.append(f"{where}: can't read '{line[:60]}'"); continue
        for name in m[2].split(" | "):
            key = key_of(name); kind, its = at.setdefault(key, (m[1], []))
            if kind != m[1]: issues.append(f"{where}: {name} has two types")
            if len(areas) - 1 in its: issues.append(f"{where}: {name} is in this area twice")
            its.append(len(areas) - 1)
    used = set()
    def place(name, r):
        key = next((k for k in (f"{bare(name)}|{r}", bare(name)) if k in at), None); used.add(key); return key
    for q in qs:
        x = q[7] if len(q) > 7 else {}; name, r = (x.get("n") or pins[q[1]][1]), x.get("r") or views[pins[q[1]][0]][1]
        if not place(name, r): issues.append(f"areas.md: {name} ({r}) has no area")
    for o in order:
        if o[5] in own: o.append(own.pop(o[5]))
        elif o[1] < 0 or not place(pins[o[1]][1], o[3]): issues.append(f"areas.md: the order question '{o[5]}' has no area")
    issues += [f"areas.md: no question is on {k}" for k in at if k not in used] + [f"areas.md: no order question is called '{t}'" for t in own]
    for k in at:  # a muscle's attachment or tendon is the muscle
        m = re.match(r"(?:Attachment|Tendons?) of (?:the )?(.+)$", k)
        if m and k not in same: name = m[1][0].upper() + m[1][1:]; same[k] = same.get(name, name)
    chain = [k for k in same if same[k] in same]
    if chain: issues.append(f"areas.md: listed under a name that is itself listed under another: {chain}")
    return areas, {k: kind + ",".join(map(str, its)) for k, (kind, its) in at.items()}, same

if (ROOT / "spotter").is_dir():
    los = {f"{w['id']}-{l['n']}" for y in ("y1", "y2", "anat", "icm") for w in data[y] for l in w["los"]}
    data["spot"], spot_issues = parse_spotter(ROOT / "spotter", los, data["aref"]["ents"])
    print(f"spotter: {len(data['spot']['views'])} pictures · {len(data['spot']['pins'])} pins · {len(data['spot']['qs'])} questions, {sum(q[1] < 0 for q in data['spot']['qs'])} without a picture · {len(data['spot']['ord'])} order questions")
    problems += spot_issues

# Labelled pictures (diagrams/): textbook diagrams, scans and photos with a label covered up. pictures.jsonl has a line for each
# file in diagrams/pictures: [name, title, width, height, region, areas (spotter/areas.md), flags (1 = a photo of a lab model, 2 = only
# the label asked about is covered), covers that always stay on]. labels.jsonl has a line for each covered label: [picture, covers,
# label, structure, type (SP_KINDS in template.html), how close to the real spotter (as SP.lv), 1 if the title gives the label away,
# pictures for the answer, questions], and a question is [id, LO, question, marking, answer, why, 1 if it asks for the name, yield].
# A cover is [x, y, width, height], then [degrees, centre x, centre y] if it's tilted. quiz/pictures.txt adds pictures to written questions.
def parse_diagrams(folder, los, areas, known):
    issues, pics, at, pins, qs, seen, used = [], [], {}, [], [], set(), set()
    rows = lambda f: [(f"{f}:{i}", json.loads(l)) for i, l in enumerate((folder / f).read_text().splitlines(), 1) if l.strip()]
    area = {a[0]: i for i, a in enumerate(areas)}; regs = {a[2] for a in areas}
    for where, (name, title, w, h, reg, ars, flags, keep) in rows("pictures.jsonl"):
        if name in at: issues.append(f"{where}: {name} is listed twice")
        if not (folder / "pictures" / f"{name}.avif").exists(): issues.append(f"{where}: there's no pictures/{name}.avif")
        if ars and reg not in regs or any(a not in area for a in ars): issues.append(f"{where}: unknown region or area in {reg} {ars}")
        at[name] = len(pics); pics.append([0, title, w, h, reg, [area[a] for a in ars if a in area], flags, keep])
    def pic(name, where):
        if name not in at: issues.append(f"{where}: {name} isn't in pictures.jsonl"); return 0
        used.add(name); return at[name]
    for where, (name, covers, label, st, kind, on, gives, ans, asks) in rows("labels.jsonl"):
        i = pic(name, where); w, h = pics[i][2:4]
        if any(not (0 <= c[0] + c[2] / 2 <= w and 0 <= c[1] + c[3] / 2 <= h) for c in covers if len(c) == 4): issues.append(f"{where}: a cover is off the picture")
        if not asks: issues.append(f"{where}: {label} has no question")
        for ident, lo, q, acc, model, why, nm, yl in asks:
            if ident in seen or ident in known: issues.append(f"{where}: {ident} is used twice")
            if lo not in los: issues.append(f"{where}: {lo} is not an LO")
            if not (q and acc and model) or yl not in ("h", "m", "l"): issues.append(f"{where}: {ident} needs a question, marking, answer and yield")
            seen.add(ident); qs.append([ident, len(pins), lo, q, acc, model, why, nm, {"h": 3, "m": 2, "l": 1}[yl]])
        pins.append([i, covers, label, st, kind, on, gives, [pic(a, where) for a in ans]])
    extra, need = {}, []
    for n, line in enumerate((folder.parent / "quiz" / "pictures.txt").read_text().splitlines(), 1):
        if not line.strip() or line.startswith("#"): continue
        ident, *ps = line.split(); where = f"pictures.txt:{n}"
        if ident not in known or ident in extra: issues.append(f"{where}: {ident} is {'listed twice' if ident in extra else 'not a question'}")
        extra[ident] = [[pic(p.lstrip("?"), where) for p in ps if (p[0] == "?") == ask] for ask in (True, False)]
        if extra[ident][0]: need.append(ident)
    if len(used) < len(at): issues.append(f"pictures.jsonl: nothing uses {', '.join(sorted(set(at) - used)[:8])}")
    stray = {f.stem for f in (folder / "pictures").iterdir()} - set(at)
    if stray: issues.append(f"diagrams/pictures: not in pictures.jsonl: {', '.join(sorted(stray)[:8])}")
    # The pictures travel in packs of about a third of a megabyte, in the order they're listed, so one lot covers a run of questions.
    packs, size = [{}], 0
    for name, i in at.items():
        b = base64.b64encode((folder / "pictures" / f"{name}.avif").read_bytes()).decode() if (folder / "pictures" / f"{name}.avif").exists() else ""
        if packs[-1] and size + len(b) > 340_000: packs.append({}); size = 0
        packs[-1][i] = b; size += len(b); pics[i][0] = len(packs) - 1
    print(f"diagrams: {len(pics)} pictures in {len(packs)} packs · {len(pins)} labels · {len(qs)} questions · pictures with {len(extra)} written questions, {len(need)} asked from one")
    return {"pics": pics, "pins": pins, "qs": qs, "with": extra}, need, packs, issues

QF_CN = {1: "olfactory", 2: "optic", 3: "oculomotor", 4: "trochlear", 5: "trigeminal", 6: "abducens / abducent", 7: "facial", 8: "vestibulocochlear / vestibulo cochlear / auditory", 9: "glossopharyngeal", 10: "vagus", 11: "accessory", 12: "hypoglossal"}
QF_ROM = "i ii iii iv v vi vii viii ix x xi xii".split()
QF_ORD = "first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth".split()
def _qf_mark(acc, where, issues):
    """The marking of a quick-fire answer: {3} is every way to write CN III, {V1} the ophthalmic division, and =C5-C7 a set of roots."""
    div = {"V1": "v1 / cnv1 / ophthalmic", "V2": "v2 / cnv2 / maxillary", "V3": "v3 / cnv3 / mandibular"}
    def one(m):
        k = m.group(1)
        if k in div: return div[k]
        n = int(k); return f"{QF_CN[n]} / {n} / {QF_ROM[n - 1]} / cn{QF_ROM[n - 1]} / {QF_ORD[n - 1]}"
    if acc.startswith("="):
        for r in acc[1:].split(" || "):
            if not re.fullmatch(r"[CTLS]\d+(-[CTLS]\d+)?", r): issues.append(f"{where}: bad roots {r}")
        return acc
    return re.sub(r"\{(\w+)\}", one, acc)

def parse_quickfire(folder, los):
    """quickfire/*.md → {"secs": [[id, title, [topic, ...]]], "qs": [[id, section, topic number, LO, question, marking, answer, why]]}"""
    secs, qs, issues, seen, texts = [], [], [], set(), set()
    LO = re.compile(r"(a|i|y1|y2)-\d+-\d+")
    for f in sorted(folder.glob("[0-9]*.md")):
        topic = None
        for n, raw in enumerate(f.read_text().split("\n"), 1):
            line, where = raw.strip(), f"{f.name}:{n}"
            if not line or line.startswith("#"): continue
            if line.startswith("@ "): i, t = [x.strip() for x in line[2:].split(" | ")]; secs.append([i, t, []]); continue
            if line.startswith("= "): topic, lo0 = [x.strip() for x in line[2:].split(" | ")]; secs[-1][2].append(topic); why0 = ""; continue
            if line.startswith("why: "): why0 = line[5:]; continue
            p = [x.strip() for x in line.split(" | ")]; lo = p.pop() if LO.fullmatch(p[-1]) else lo0
            if not 3 <= len(p) <= 4: issues.append(f"{where}: needs question | accepted | answer | why"); continue
            q, acc, model, why = p + [why0] * (4 - len(p))
            if lo not in los: issues.append(f"{where}: no LO {lo}")
            if not why: issues.append(f"{where}: no explanation")
            if q in texts: issues.append(f"{where}: the same question twice")
            texts.add(q); i = qid("qf", q)
            if i in seen: issues.append(f"{where}: the same id twice")
            seen.add(i)
            if not re.search(r" or |which side", q):
                low = " " + re.sub(r"[^a-z0-9]+", " ", q.lower()) + " "
                for a in re.split(r" / | \+ | \|\| ", re.sub(r"\{\w+\}", "", acc)):
                    if len(a) > 4 and f" {a.lower()} " in low: issues.append(f"{where}: the question gives away '{a}'")
            qs.append([i, secs[-1][0], len(secs[-1][2]) - 1, lo, q, _qf_mark(acc, where, issues), model, why])
    return {"secs": secs, "qs": qs}, issues

if (ROOT / "quickfire").is_dir():
    data["quick"], quick_issues = parse_quickfire(ROOT / "quickfire", {f"{w['id']}-{l['n']}" for y in ("y1", "y2", "anat", "icm") for w in data[y] for l in w["los"]})
    print(f"quick fire: {len(data['quick']['qs'])} questions, " + ", ".join(f"{sum(q[3].startswith('y2') == yr for q in data['quick']['qs'])} on {t}" for t, yr in (("Year 1", False), ("Year 2", True))))
    problems += quick_issues

def _sign_pic(spec, folder, figs, imgs, where, issues):
    """The picture line of a sign: "-", a drawing from figs.py, or "image7 crop x y w h cover x y w h #colour mark x y r" (pixels of the photo)."""
    if spec == "-": return ""
    if not spec.startswith("image"):
        try: return figs.draw(spec)
        except Exception as e: issues.append(f"{where}: {e}"); return ""
    name, *a = spec.split(); f = folder / "img" / f"{name}.jpeg"
    if not f.exists(): issues.append(f"{where}: no picture {name}"); return ""
    if name not in imgs:
        b, i = f.read_bytes(), 2
        while not 0xC0 <= b[i + 1] <= 0xC2: i += 2 + int.from_bytes(b[i + 2:i + 4], "big")
        imgs[name] = [int.from_bytes(b[i + 7:i + 9], "big"), int.from_bytes(b[i + 5:i + 7], "big"), "data:image/jpeg;base64," + base64.b64encode(b).decode()]
    W, H, _ = imgs[name]; box, over = [0, 0, W, H], ""
    while a:
        k = a.pop(0)
        if k == "crop": box = [float(a.pop(0)) for _ in range(4)]
        elif k == "cover": x, y, w, h, c = (a.pop(0) for _ in range(5)); over += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'
        elif k == "mark": x, y, r = (a.pop(0) for _ in range(3)); over += f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#fff" stroke-width="3.4"/><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#c2281c" stroke-width="1.8"/>'
        else: issues.append(f"{where}: don't know '{k}'"); break
    if box[0] < 0 or box[1] < 0 or box[0] + box[2] > W or box[1] + box[3] > H: issues.append(f"{where}: the crop goes outside {name} ({W}x{H})")
    return f'<svg class="sgp" viewBox="{" ".join(f"{v:g}" for v in box)}" style="--r:{box[2] / box[3]:.3f}"><image href="@{name}" width="{W}" height="{H}"/>{over}</svg>'

def parse_signs(folder, los):
    """signs/signs.md -> {"secs": [[id, title]], "imgs": {name: [w, h, picture]}, "items": [[id, section, name, LO, picture, what you see, tip, [[cause, accepted]], [[id, "n" name / "c" cause / "q" other, question, accepted, answer, why, LO]]]]}. A "cq" line replaces the wording of the cause question"""
    import importlib.util
    sp = importlib.util.spec_from_file_location("figs", folder / "figs.py"); figs = importlib.util.module_from_spec(sp); sys.dont_write_bytecode = True; sp.loader.exec_module(figs)
    secs, items, imgs, issues, seen = [], [], {}, [], set()
    LO = re.compile(r"(a|i|y1|y2)-\d+-\d+")
    low = lambda t: " " + re.sub(r"[^a-z0-9]+", " ", _fold(t)) + " "
    def close():
        if not cur: return
        w = cur["where"]
        if not cur["sig"]: issues.append(f"{w}: no sig line")
        if not cur["acc"]: issues.append(f"{w}: no acc line")
        first = re.split(r" / | \+ | \|\| ", cur["acc"])
        ask = cur["ask"] or "What sign is this?"
        if not re.search(r" or |Which ", ask) and any(len(x) > 3 and f" {x} " in low(ask) for x in first): issues.append(f"{w}: the question gives away the answer")
        qs = [["n", ask, cur["acc"], cur["ans"] or cur["name"], cur["sig"], cur["lo"]]]
        n = cur["name"]; mid = n if re.match(r"[A-Z]{2}|[A-Z]\w+('s|s')? |[A-Z][\w-]+-[A-Z]", n) and re.match(r"JVP|Raised|Thomas|Trendel|Dupuytren|Kayser|Osler|Janeway|Murphy|Cullen|Grey|Lachman|Heberden|Bouchard|Horner|Argyll|Brown|Kussmaul|Cheyne|Biot", n) else n[0].lower() + n[1:]
        mid = "a raised JVP" if n == "Raised JVP" else mid
        mid = re.sub(r" \((flapping tremor|knock knees|bow legs|glue ear|drawing)\)", "", mid)
        cs = cur["cause"]   # marked against each cause in turn, so the app can show which one was given
        if cs: qs.append(["c", cur["cq"] or (f"What usually causes {mid}?" if len(cs) == 1 else f"Name a cause of {mid}"), "", "; ".join(c for c, _ in cs), cur["tip"] or cur["sig"], cur["lo"]])
        for q in cur["qs"]: qs.append(["q"] + q)
        out = []
        for k, q, acc, ans, why, lo in qs:
            if lo not in los: issues.append(f"{w}: no LO {lo}")
            i = qid("sg", f"{cur['id']}|{k}|{q if k == 'q' else ''}")
            if i in seen: issues.append(f"{w}: the same id twice")
            seen.add(i); out.append([i, k, q, acc, ans, why, lo])
        items.append([cur["id"], secs[-1][0], n, cur["lo"], cur["pic"], cur["sig"], cur["tip"], cs, out])
    cur = None
    for n, raw in enumerate((folder / "signs.md").read_text().split("\n"), 1):
        line, where = raw.strip(), f"signs.md:{n}"
        if not line or line.startswith("#"): continue
        if line.startswith("@ "): close(); cur = None; secs.append([x.strip() for x in line[2:].split(" | ")]); continue
        if line.startswith("= "):
            close(); i, name, lo, pic = [x.strip() for x in line[2:].split(" | ")]
            if any(x[0] == i for x in items): issues.append(f"{where}: {i} twice")
            cur = dict(id=i, name=name, lo=lo, where=where, sig="", acc="", ask="", ans="", tip="", cq="", cause=[], qs=[], pic=_sign_pic(pic, folder, figs, imgs, where, issues)); continue
        k, _, v = line.partition(": ")
        if k in ("sig", "acc", "ask", "ans", "tip", "cq"): cur[k] = v
        elif k == "cause":
            for c in v.split("; "):
                m = re.fullmatch(r"(.+?) \{(.+)\}", c)
                if not m: issues.append(f"{where}: needs cause {{accepted}}: {c}"); continue
                cur["cause"].append([m[1], m[2]])
        elif k == "q":
            p = [x.strip() for x in v.split(" | ")]; lo = p.pop() if LO.fullmatch(p[-1]) else cur["lo"]
            if not 3 <= len(p) <= 4: issues.append(f"{where}: needs question | accepted | answer | why"); continue
            q, acc, ans = p[:3]; why = p[3] if len(p) > 3 else ""
            if not re.search(r" or |Which side|Which eye", q):
                for a in re.split(r" / | \+ | \|\| ", acc):
                    if len(a) > 4 and f" {a} " in low(q): issues.append(f"{where}: the question gives away '{a}'")
            cur["qs"].append([q, acc, ans, why, lo])
        else: issues.append(f"{where}: don't know '{k}'")
    close()
    for f in (folder / "img").glob("*.jpeg"):
        if f.stem not in imgs: issues.append(f"signs/img/{f.name} is not used")
    return {"secs": secs, "imgs": imgs, "items": items}, issues

if (ROOT / "signs").is_dir():
    data["signs"], sign_issues = parse_signs(ROOT / "signs", {f"{w['id']}-{l['n']}" for y in ("y1", "y2", "anat", "icm") for w in data[y] for l in w["los"]})
    print(f"signs: {len(data['signs']['items'])} signs, {sum(len(x[8]) for x in data['signs']['items'])} questions, {len(data['signs']['imgs'])} photos, {sum(bool(x[4]) and 'sgf' in x[4] for x in data['signs']['items'])} drawings ({len(json.dumps([x[4] for x in data['signs']['items']])) // 1024} KB)")
    problems += sign_issues

# calendar.md → the dates the home page counts down to: [kind, first day, last day or deadline time, name, detail]. Dates
# start at the first "## " heading; from there every line that isn't blank or a heading must be a date.
def parse_calendar(path):
    rows, issues, prev, started = [], [], None, False
    def day(t):
        try: return datetime.date.fromisoformat(t) if re.fullmatch(r"\d{4}-\d\d-\d\d", t) else None
        except ValueError: return None
    for i, line in enumerate(path.read_text().splitlines(), 1):
        where, line = f"{path.name} line {i}", line.strip()
        if line.startswith("## "): started = True
        if not line or line.startswith("#"): continue
        if not started:
            if re.search(r"\|\s*\d{4}-", line): issues.append(f"{where}: a date above the first ## heading is ignored")
            continue
        parts = [x.strip() for x in line.split("|")]
        if len(parts) != 5: issues.append(f"{where}: needs kind | first day | last day or time | name | detail"); continue
        kind, first, last, name, detail = parts
        if kind not in ("exam", "placement", "deadline", "teaching", "reading", "holiday", "results", "resit"): issues.append(f"{where}: unknown kind '{kind}'"); continue
        a = day(first)
        if not a: issues.append(f"{where}: bad date '{first}'"); continue
        if not name: issues.append(f"{where}: no name"); continue
        if last and kind in ("deadline", "resit"):
            if not re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", last): issues.append(f"{where}: bad time '{last}'"); continue
        elif last:
            if kind in ("exam", "results"): issues.append(f"{where}: {kind} takes one day, so leave the third field empty"); continue
            b = day(last)
            if not b: issues.append(f"{where}: bad last day '{last}'"); continue
            if b < a: issues.append(f"{where}: last day is before the first day"); continue
        if prev and a < prev: issues.append(f"{where}: not in date order"); continue
        prev = a
        rows.append(parts)
    if not rows: issues.append(f"{path.name}: no dates found")
    return rows, issues

if (ROOT / "calendar.md").exists():
    data["cal"], cal_issues = parse_calendar(ROOT / "calendar.md")
    problems += cal_issues

# quiz/yield.txt: "<question id> h|m|l". Only the high and low ids go in the page; anything else counts as mid. Ids of drug
# and anatomy drill questions are made in the page, so here only the drug or card is checked (tests/check-quiz.js does the rest).
def parse_yield(path):
    q = data.get("quiz", {})
    known = {r[0] for k in ("sa", "num", "list") for r in q.get(k, [])} | {r[0] + e for r in q.get("lad", []) for e in (":o", ":x")}
    known |= {r[0] for k in ("qs", "ord") for r in data.get("spot", {}).get(k, [])} | {r[0] for r in data.get("quick", {}).get("qs", [])}
    known |= {x[0] for it in data.get("signs", {}).get("items", []) for x in it[8]}
    drugs = {d["id"] for c in data.get("drugs", []) for d in c["items"]}
    cards = data.get("aref", {}).get("ents", {})
    def exists(i):
        p = i.split(":")
        if p[0] == "d": return len(p) == 3 and p[1] in drugs and p[2] in ("u", "h", "s", "c", "w")
        if p[0] == "ar": return len(p) == 3 and p[1] in cards
        return i in known
    tags, bad, twice, gone = {}, [], [], []
    for n, line in enumerate(path.read_text().splitlines(), 1):
        if not line.strip(): continue
        parts = line.split()
        if len(parts) != 2 or parts[1] not in ("h", "m", "l"): bad.append(str(n)); continue
        if parts[0] in tags: twice.append(parts[0]); continue
        tags[parts[0]] = parts[1]
        if not exists(parts[0]): gone.append(parts[0])
    issues = [f"yield.txt: {len(x)} {what}, e.g. {', '.join(x[:5])}" for x, what in ((bad, "lines are not '<id> h|m|l' (line numbers)"), (twice, "ids are listed twice"), (gone, "ids no longer exist")) if x]
    for i in gone: del tags[i]
    print(f"yield: {sum(v == 'h' for v in tags.values()):,} high · {sum(v == 'l' for v in tags.values()):,} low · {sum(v == 'm' for v in tags.values()):,} listed as mid")
    return {k: " ".join(i for i, v in tags.items() if v == k) for k in "hl"}, issues

if (ROOT / "quiz" / "yield.txt").exists():
    data["yield"], yield_issues = parse_yield(ROOT / "quiz" / "yield.txt")
    problems += yield_issues

data["icmSys"] = {"systems": ICM_SYS, "groups": ICM_GROUPS}
if "quiz" in data:
    left = uncovered(cover_claims)
    print(f"cover: {sum(map(len, NOTE_LINES.values())):,} note lines, " + (f"!! {sum(map(len, left.values())):,} in {len(left)} LOs not asked about yet: python3 build.py left <file> lists them" if left else "every one asked about"))
    if "left" in sys.argv: Path(sys.argv[sys.argv.index("left") + 1]).write_text(json.dumps({"left": left, "lines": NOTE_LINES}, ensure_ascii=False))  # for writing questions

dg, packs = None, []
if (ROOT / "diagrams").is_dir():
    known = {r[0] for k in ("sa", "num", "list") for r in data["quiz"].get(k, [])} | {r[0] for r in data["spot"]["qs"] + data["spot"]["ord"] + data["quick"]["qs"]}
    dg, data["quiz"]["need"], packs, dg_issues = parse_diagrams(ROOT / "diagrams", los, data["spot"]["areas"], known)
    problems += dg_issues
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
DG_FILES = {"diagrams.js": f"window.DIAGRAMS={js(dg)};", **{f"{k}.js": f"dgPics({js(p)});" for k, p in enumerate(packs)}} if dg else {}
# The labelled pictures sit beside the page, in diagrams/, or inside it when it has to be one file. There they're plain text, read when needed.
def make_page(inside=False):
    html = (ROOT / "template.html").read_text().replace("/*DATA*/", js(data))
    html = html.replace("<!--DIAGRAMS-->", "" if not dg else f"<script>{DG_FILES['diagrams.js']}</script>" if inside else '<script src="diagrams/diagrams.js"></script>')
    return html.replace("<!--PACKS-->", "\n".join(f'<script type="text/plain" data-dgpack="{k}">{js(p)}</script>' for k, p in enumerate(packs)) if inside else "")
# claude.ai adds these two lines to the web version itself. Without them a phone shows the single file as a shrunken desktop page.
HEAD = '<!doctype html>\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
page = HEAD + make_page(True); offline = HEAD + make_page()
(ROOT / "lo-revision.html.new").write_text(page); os.replace(ROOT / "lo-revision.html.new", ROOT / "lo-revision.html")   # one file with everything in it
# The web version (dist/web): claude.ai takes pages up to 16 MiB, so the lab photos and the pictures drawn for them are files beside it.
if data.get("spot"):
    web = ROOT / "dist" / "web"
    kept = {"photos": set(), "diagrams": set()}
    def put(folder, name, b):   # only write what changed: Documents is synced, and rewriting every file leaves "name 2.avif" copies behind
        f = web / folder / name; f.parent.mkdir(parents=True, exist_ok=True)
        if folder: kept[folder].add(name)
        if not f.exists() or f.read_bytes() != b: f.write_bytes(b)
    mine = {l[2:].split(" | ")[0].strip() for l in (ROOT / "spotter" / "stations.md").read_text().split("\n") if l.startswith("= ")}
    for k, v in data["spot"]["views"].items():
        if k in mine: continue
        for i, name in ((4, k), (5, k + "-whole")):
            if len(v) > i: put("photos", f"{name}.avif", base64.b64decode(v[i])); v[i] = f"photos/{name}.avif"
    for k, v in data.get("signs", {}).get("imgs", {}).items(): put("photos", f"sign-{k}.jpeg", base64.b64decode(v[2].split(",")[1])); v[2] = f"photos/sign-{k}.jpeg"
    for name, text in DG_FILES.items(): put("diagrams", name, text.encode())
    for folder, names in kept.items():
        for f in (web / folder).iterdir() if (web / folder).is_dir() else []:
            if f.name not in names: f.unlink()
    small = make_page(); put("", "index.html", small.encode())
    print(f"web version: page {len(small.encode()) / 2**20:.1f} MiB of 16 + {len(kept['photos'])} picture files + {len(DG_FILES)} files of labelled pictures")
    if len(small.encode()) > 16 * 2**20: problems.append("the web page is over claude.ai's 16 MiB limit")
# The Mac and Windows apps carry their own copy of the fonts and the labelled pictures, so their page works offline: python3 build.py --offline <file>
if "--offline" in sys.argv:
    offline, n = re.subn(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^"]*">', '<link rel="stylesheet" href="fonts/fonts.css">', re.sub(r'<link rel="preconnect"[^>]*>\n', "", offline))
    if n != 1: problems.append("offline page: the link to Google Fonts wasn't found")
    out = Path(sys.argv[sys.argv.index("--offline") + 1]); out.write_text(offline)
    (out.parent / "diagrams").mkdir(exist_ok=True)
    for name, text in DG_FILES.items(): (out.parent / "diagrams" / name).write_text(text)
print(f"{done}/{total} LOs have notes · page {len(page.encode()) / 1e6:.1f} MB")
for p in problems: print("  !", p)
if "--strict" in sys.argv and problems: sys.exit(1)   # as the app builds do, so a broken question never ships
