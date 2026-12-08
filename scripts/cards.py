#!/usr/bin/env python3
"""Build the data-driven profile cards (contributions, rings, streaks, repos).

Run by .github/workflows/cards.yml every day. Uses only the standard library.

  python scripts/cards.py --login HarrisonCN --out assets          # live, needs GITHUB_TOKEN
  python scripts/cards.py --data data.json --out assets            # from a saved snapshot
"""
import argparse, datetime as dt, json, math, os, re, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
W = 1280
DAWN = [("0", "#ff8a5b"), ("0.34", "#e0559e"), ("0.67", "#7b6cf6"), ("1", "#3ea8f5")]
THEMES = {
    "dark": dict(bg="#000000", tile="#111113", ink="#f5f5f7", sub="#a1a1a6", muted="#6e6e73",
                 hair="#2a2a2e", empty="#1c1c1e", track="#1f1f23"),
    "light": dict(bg="#f5f5f7", tile="#f5f5f7", ink="#1d1d1f", sub="#6e6e73", muted="#86868b",
                  hair="#d2d2d7", empty="#e3e3e8", track="#e3e3e8"),
}

# ---------------------------------------------------------------- type
_G = json.load(open(os.path.join(HERE, "glyphs.json"), encoding="utf-8"))
_NUM = re.compile(r"[A-Za-z]|-?\d+(?:\.\d+)?")


def _fmt(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s


def measure(weight, text, size, tracking=0.0):
    f = _G[weight]; sc = size / f["upem"]; w = 0.0
    for i, ch in enumerate(text):
        g = f["glyphs"].get(ch) or f["glyphs"]["?"]
        w += g[0] * sc + tracking * size
        if i + 1 < len(text):
            w += f["kern"].get(ch + text[i + 1], 0) * sc
    return w - (tracking * size if text else 0)


def text(weight, s, size, x, y, fill, tracking=0.0, anchor="start", extra=""):
    f = _G[weight]; sc = size / f["upem"]
    w = measure(weight, s, size, tracking)
    if anchor == "middle": x -= w / 2
    elif anchor == "end": x -= w
    parts = []
    for i, ch in enumerate(s):
        g = f["glyphs"].get(ch) or f["glyphs"]["?"]
        if g[1]:
            toks = _NUM.findall(g[1]); out = []; j = 0; cmd = "M"
            while j < len(toks):
                t = toks[j]
                if t.isalpha():
                    cmd = t; out.append(t); j += 1
                elif cmd == "H":
                    out.append(_fmt(x + float(t) * sc)); j += 1
                elif cmd == "V":
                    out.append(_fmt(y - float(t) * sc)); j += 1
                else:
                    out.append(_fmt(x + float(t) * sc)); out.append(_fmt(y - float(toks[j + 1]) * sc)); j += 2
            parts.append(" ".join(out))
        x += g[0] * sc + tracking * size
        if i + 1 < len(s):
            x += f["kern"].get(ch + s[i + 1], 0) * sc
    return f'<path d="{"".join(parts)}" fill="{fill}"{extra}/>'


# ---------------------------------------------------------------- svg frame
def grad(id_, x1, x2, y1=0, y2=0, units="userSpaceOnUse"):
    st = "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in DAWN)
    return f'<linearGradient id="{id_}" gradientUnits="{units}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{st}</linearGradient>'


def frame(w, h, bg, defs, body, css, title):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}">
<title>{title}</title>
<defs><clipPath id="tile"><rect width="{w}" height="{h}" rx="28"/></clipPath>
{defs}</defs>
<style>
@media (prefers-reduced-motion: no-preference) {{
{css}
}}
</style>
<g clip-path="url(#tile)"><rect width="{w}" height="{h}" fill="{bg}"/>
{body}
</g></svg>
'''


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace('"', "&quot;")


# ---------------------------------------------------------------- data
QUERY = """query($login:String!){ user(login:$login){
  contributionsCollection{
    totalCommitContributions totalPullRequestContributions totalIssueContributions totalPullRequestReviewContributions
    contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount } } }
    commitContributionsByRepository(maxRepositories:25){ repository{ name } contributions{ totalCount } }
    pullRequestContributionsByRepository(maxRepositories:25){ repository{ name } contributions{ totalCount } }
  } } }"""


def fetch(login, token):
    req = urllib.request.Request("https://api.github.com/graphql",
                                 data=json.dumps({"query": QUERY, "variables": {"login": login}}).encode(),
                                 headers={"Authorization": f"bearer {token}", "Content-Type": "application/json",
                                          "User-Agent": "profile-cards"})
    with urllib.request.urlopen(req, timeout=60) as r:
        res = json.load(r)
    if res.get("errors"):
        sys.exit(f"GraphQL error: {res['errors']}")
    c = res["data"]["user"]["contributionsCollection"]
    days = [(d["date"], d["contributionCount"]) for wk in c["contributionCalendar"]["weeks"] for d in wk["contributionDays"]]
    repos = {}
    for key in ("commitContributionsByRepository", "pullRequestContributionsByRepository"):
        for item in c[key]:
            n = item["repository"]["name"]
            repos[n] = repos.get(n, 0) + item["contributions"]["totalCount"]
    return {"total": c["contributionCalendar"]["totalContributions"], "days": days,
            "commits": c["totalCommitContributions"], "prs": c["totalPullRequestContributions"],
            "issues": c["totalIssueContributions"], "reviews": c["totalPullRequestReviewContributions"],
            "repos": sorted(repos.items(), key=lambda kv: -kv[1]), "login": login, "updated": dt.date.today().isoformat()}


def stats(data):
    days = data["days"]
    counts = [c for _, c in days]
    longest = run = 0
    for c in counts:
        run = run + 1 if c else 0
        longest = max(longest, run)
    cur = 0
    seq = counts[:-1] if counts and counts[-1] == 0 else counts
    for c in reversed(seq):
        if not c: break
        cur += 1
    bi = max(range(len(days)), key=lambda i: days[i][1]) if days else 0
    active = sum(1 for c in counts if c)
    return {"longest": longest, "current": cur, "busiest": days[bi] if days else ("", 0), "active": active, "span": len(days)}


def levels(counts):
    nz = sorted(c for c in counts if c)
    if not nz: return lambda c: 0
    q = [nz[int(len(nz) * p)] for p in (0.25, 0.5, 0.75)]
    return lambda c: 0 if c == 0 else 1 + sum(c > t for t in q)


MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


def nice_date(iso):
    d = dt.date.fromisoformat(iso)
    return f"{MONTHS[d.month - 1]} {d.day}, {d.year}"


# ---------------------------------------------------------------- cards
def contributions(data, t):
    T = THEMES[t]; H = 560
    days = data["days"]
    first = dt.date.fromisoformat(days[0][0])
    lead = (first.weekday() + 1) % 7          # GitHub weeks start on Sunday
    cells = [None] * lead + days
    weeks = [cells[i:i + 7] for i in range(0, len(cells), 7)]
    lv = levels([c for _, c in days])
    x0, x1, y0 = 100, 1180, 290
    step = (x1 - x0) / len(weeks); size = step * 0.74; r = size * 0.3
    op = {1: 0.32, 2: 0.55, 3: 0.8, 4: 1.0}
    body, css = [], []
    cols = []
    for wi, wk in enumerate(weeks):
        cs = []
        for di, cell in enumerate(wk):
            if cell is None: continue
            x = x0 + wi * step; y = y0 + di * step; L = lv(cell[1])
            fill = f'fill="{T["empty"]}"' if L == 0 else f'fill="url(#heat)" fill-opacity="{op[L]}"'
            cs.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{size:.1f}" height="{size:.1f}" rx="{r:.1f}" {fill}/>')
        cols.append(f'<g class="w" style="animation-delay:{wi * 0.035:.2f}s">{"".join(cs)}</g>')
    body.append("".join(cols))
    last = None
    for wi, wk in enumerate(weeks):
        for cell in wk:
            if cell and cell[0].endswith("-01") or (wi == 0 and cell and last is None):
                m = int(cell[0][5:7])
                if last is None or wi - last >= 3:
                    body.append(text("med", MONTHS[m - 1], 15, x0 + wi * step, y0 + 7 * step + 26, T["muted"]))
                    last = wi
                break
    total = f'{data["total"]:,}'
    body.append(text("semi", "Contributions in the last year", 24, 100, 112, T["sub"]))
    body.append(text("bold", total, 104, 96, 222, "url(#num)", -0.03))
    s = stats(data)
    cols3 = [(f'{s["active"]}', "Active days"), (f'{s["longest"]}', "Longest streak"), (f'{s["busiest"][1]}', "Busiest day")]
    for k, (v, lab) in enumerate(cols3):
        x = 1180 - (2 - k) * 170
        body.append(text("semi", v, 40, x, 188, T["ink"], -0.01, "end"))
        body.append(text("med", lab, 16, x, 216, T["muted"], 0, "end"))
    body.append(text("med", f'Updated {nice_date(data["updated"])}', 15, 100, 520, T["muted"]))
    more_w = measure("med", "More", 15)
    body.append(text("med", "More", 15, 1180, 520, T["muted"], 0, "end"))
    lx = 1180 - more_w - 10
    leg_end = lx
    for L in (4, 3, 2, 1, 0):
        lx -= 14
        fill = f'fill="{T["empty"]}"' if L == 0 else f'fill="url(#leg)" fill-opacity="{op[L]}"'
        body.append(f'<rect x="{lx:.1f}" y="508" width="14" height="14" rx="4" {fill}/>')
        lx -= 5
    body.append(text("med", "Less", 15, lx - 5, 520, T["muted"], 0, "end"))
    defs = grad("heat", x0, x1) + grad("num", 96, 96 + measure("bold", total, 104, -0.03)) + grad("leg", lx, leg_end)
    css.append(".w { animation: sweep 9s ease-in-out infinite; }")
    css.append("@keyframes sweep { 0%, 100% { opacity: .82 } 5% { opacity: 1 } 14% { opacity: .82 } }")
    return frame(W, H, T["bg"], defs, "\n".join(body), "\n".join(css),
                 esc(f'{total} contributions in the last year. {s["active"]} active days, longest streak {s["longest"]} days.'))


def rings(data, t):
    T = THEMES[t]; w, H = 620, 640; cx, cy = 310, 300
    s = stats(data); tot = max(1, data["commits"] + data["prs"] + data["issues"] + data["reviews"])
    items = [("Active days", s["active"] / max(1, s["span"]), f'{s["active"]} of {s["span"]}', ("#ff8a5b", "#e0559e")),
             ("Commits", data["commits"] / tot, f'{data["commits"]:,}', ("#e0559e", "#7b6cf6")),
             ("Pull requests", data["prs"] / tot, f'{data["prs"]:,}', ("#7b6cf6", "#3ea8f5"))]
    defs, body, css = [], [], []
    body.append(text("semi", "The year, in rings.", 40, cx, 92, T["ink"], -0.02, "middle"))
    for k, (lab, frac, val, (c1, c2)) in enumerate(items):
        rr = 150 - k * 44; sw = 34
        circ = 2 * math.pi * rr; frac = max(0.02, min(frac, 1.0))
        defs.append(f'<linearGradient id="r{k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>')
        body.append(f'<circle cx="{cx}" cy="{cy}" r="{rr}" fill="none" stroke="{T["track"]}" stroke-width="{sw}"/>')
        body.append(f'<circle cx="{cx}" cy="{cy}" r="{rr}" fill="none" stroke="url(#r{k})" stroke-width="{sw}" stroke-linecap="round" '
                    f'stroke-dasharray="{circ * frac:.1f} {circ:.1f}" transform="rotate(-90 {cx} {cy})" class="ring" style="--len:{circ * frac:.1f}px;animation-delay:{k * 0.25:.2f}s"/>')
        y = 520 + k * 34
        body.append(f'<circle cx="122" cy="{y - 6}" r="7" fill="{c1}"/>')
        body.append(text("med", lab, 19, 140, y, T["sub"]))
        body.append(text("semi", val, 19, 498, y, T["ink"], 0, "end"))
    css.append(".ring { animation: draw 2.4s cubic-bezier(.2,.8,.2,1) both; }")
    css.append("@keyframes draw { from { stroke-dashoffset: var(--len) } to { stroke-dashoffset: 0 } }")
    return frame(w, H, T["tile"] if t == "dark" else T["bg"], "".join(defs), "\n".join(body), "\n".join(css),
                 esc(f'Rings: {s["active"]} active days, {data["commits"]} commits, {data["prs"]} pull requests.'))


def streaks(data, t):
    T = THEMES[t]; w, H = 620, 640; cx = 310
    s = stats(data)
    defs = [grad("st", 200, 420)]
    body = [text("semi", "Streaks.", 40, cx, 92, T["ink"], -0.02, "middle")]
    big = str(s["longest"])
    body.append(text("bold", big, 150, cx, 286, "url(#st)", -0.04, "middle"))
    body.append(text("med", "days in a row, my longest this year", 21, cx, 328, T["sub"], 0, "middle"))
    last = data["days"][-28:]
    gx0 = cx - (28 * 16 - 6) / 2
    dots = []
    for i, (_, c) in enumerate(last):
        fill = f'fill="url(#dots)"' if c else f'fill="{T["empty"]}"'
        dots.append(f'<rect x="{gx0 + i * 16:.1f}" y="392" width="10" height="34" rx="5" {fill} class="d" style="animation-delay:{i * 0.05:.2f}s"/>')
    defs.append(grad("dots", gx0, gx0 + 28 * 16))
    body.append("".join(dots))
    body.append(text("med", "Last 28 days", 15, gx0, 452, T["muted"]))
    body.append(text("med", "Today", 15, gx0 + 28 * 16 - 6, 452, T["muted"], 0, "end"))
    body.append(f'<line x1="100" y1="488" x2="520" y2="488" stroke="{T["hair"]}"/>')
    bd = s["busiest"]
    for k, (v, lab) in enumerate([(f'{s["current"]} days', "Current streak"),
                                   (f'{bd[1]}', f'Busiest day, {MONTHS[int(bd[0][5:7]) - 1]} {int(bd[0][8:10])}' if bd[0] else "Busiest day")]):
        x = 100 + k * 220
        body.append(text("semi", v, 34, x, 552, T["ink"], -0.01))
        body.append(text("med", lab, 16, x, 580, T["muted"]))
    css = ".d { animation: rise 1.2s cubic-bezier(.2,.8,.2,1) both; transform-box: fill-box; transform-origin: 50% 100%; }\n@keyframes rise { from { transform: scaleY(.1); opacity: 0 } to { transform: scaleY(1); opacity: 1 } }"
    return frame(w, H, T["tile"] if t == "dark" else T["bg"], "".join(defs), "\n".join(body), css,
                 esc(f'Longest streak {s["longest"]} days, current streak {s["current"]} days.'))


def repos(data, t):
    T = THEMES[t]
    top = [kv for kv in data["repos"] if kv[0] != data.get("login", "HarrisonCN") and kv[1] >= 10][:5]
    H = 220 + 64 * len(top) + 40
    body = [text("bold", "Where the year went.", 56, 100, 136, T["ink"], -0.025),
            text("med", "Commits and pull requests, by project", 22, 100, 178, T["sub"])]
    mx = max([v for _, v in top] or [1])
    bx0, bx1 = 420, 1060
    for k, (name, v) in enumerate(top):
        y = 236 + k * 64
        body.append(text("semi", name, 24, 100, y + 22, T["ink"], -0.005))
        body.append(f'<rect x="{bx0}" y="{y}" width="{bx1 - bx0}" height="28" rx="14" fill="{T["empty"]}"/>')
        wv = max(28, (bx1 - bx0) * v / mx)
        body.append(f'<rect x="{bx0}" y="{y}" width="{wv:.1f}" height="28" rx="14" fill="url(#bar)" class="b" style="animation-delay:{k * 0.12:.2f}s"/>')
        body.append(text("semi", f"{v:,}", 24, 1180, y + 22, T["ink"], 0, "end"))
    defs = grad("bar", bx0, bx1)
    css = ".b { animation: grow 1.6s cubic-bezier(.2,.8,.2,1) both; transform-box: fill-box; transform-origin: 0 50%; }\n@keyframes grow { from { transform: scaleX(0) } to { transform: scaleX(1) } }"
    return frame(W, H, T["bg"], defs, "\n".join(body), css,
                 esc("Where the year went: " + ", ".join(f"{n} {v}" for n, v in top)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--login"); ap.add_argument("--data"); ap.add_argument("--out", default="assets")
    ap.add_argument("--save", help="also write the fetched data to this JSON file")
    a = ap.parse_args()
    if a.data:
        data = json.load(open(a.data, encoding="utf-8"))
    else:
        token = os.environ.get("GITHUB_TOKEN")
        if not (a.login and token):
            sys.exit("need --login and GITHUB_TOKEN, or --data")
        data = fetch(a.login, token)
        if a.save:
            json.dump(data, open(a.save, "w"), indent=1)
    os.makedirs(a.out, exist_ok=True)
    for name, fn in (("contributions", contributions), ("rings", rings), ("streaks", streaks), ("repos", repos)):
        for t in ("dark", "light"):
            with open(os.path.join(a.out, f"{name}-{t}.svg"), "w", encoding="utf-8") as fh:
                fh.write(fn(data, t))
    print(f'cards written: {data["total"]} contributions')


if __name__ == "__main__":
    main()
