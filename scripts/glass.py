"""Glass edition of the profile cards, for the Liquid Glass button that works on the README itself.

Each card becomes a pane of glass over its own flowing light grid: frosted, with a lens edge that bends
and splits the light behind it, rims, a sheen and a glint that crosses now and then. A README cannot run
scripts, so the light behind the glass lives inside each picture. Standard library only.

  python scripts/glass.py --src assets --out assets/glass
"""
import argparse, os, re, zlib

CARDS = ["hero", "intro", "sigilrail", "motionary", "numbers", "blog", "template",
         "contributions", "rings", "streaks", "repos", "toolkit", "closing"]

THEME = {
    "dark": dict(base="#04040a", aura=0.34, line="rgba(255,255,255,.07)", tint0=0.13, tint1=0.03, rim0=0.85, rim1=0.16,
                 shadow="#000000", shop=0.75, empty='"rgba(255,255,255,.09)"', glint=0.22),
    "light": dict(base="#eceef6", aura=0.5, line="rgba(20,20,40,.075)", tint0=0.5, tint1=0.14, rim0=1.0, rim1=0.5,
                  shadow="#281e5a", shop=0.3, empty='"rgba(29,29,31,.08)"', glint=0.5),
}
FLOW = [("0", "#ff8a5b"), ("0.17", "#e0559e"), ("0.33", "#7b6cf6"), ("0.5", "#3ea8f5"), ("0.67", "#7b6cf6"), ("0.83", "#e0559e"), ("1", "#ff8a5b")]
AURA = ["#ff8a5b", "#7b6cf6", "#e0559e", "#3ea8f5"]


def glassify(inner, t):
    """The card's own background goes, and empty cells and tracks turn frosted."""
    inner = re.sub(r'(<g clip-path="url\(#tile\)">\s*<rect width="[\d.]+" height="[\d.]+" )fill="[^"]*"', r'\1fill="none"', inner, count=1)
    return inner.replace('"#e3e3e8"', THEME["light"]["empty"]).replace('"#1c1c1e"', THEME["dark"]["empty"]).replace('"#1f1f23"', THEME["dark"]["empty"])


def wrap(svg, name, t):
    T = THEME[t]
    m = re.search(r'<svg[^>]*viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>', svg)
    w, h = float(m.group(1)), float(m.group(2))
    label = re.search(r'aria-label="([^"]*)"', m.group(0))
    label = label.group(1) if label else name
    inner = svg[m.end():svg.rindex("</svg>")]
    inner = re.sub(r"<title>.*?</title>", "", inner, count=1, flags=re.S)
    inner = glassify(inner, t)

    M = round(w * 0.028)                    # the light around the pane
    W, H = w + 2 * M, h + 2 * M
    R, B = 28, max(14, round(min(w, h) * 0.035))   # pane radius, lens band
    cx, cy = M + w / 2, M + h / 2
    G = 24
    seed = zlib.crc32(f"{name}{t}".encode())
    rnd = lambda k, lo, hi: lo + (hi - lo) * (((seed >> (k * 5)) & 31) / 31)
    p = "lgw-"
    aura = "".join(
        f'<circle cx="{rnd(k, 0.05, 0.95) * W:.0f}" cy="{rnd(k + 1, 0, 1) * H:.0f}" r="{min(W, H) * rnd(k + 2, .35, .55):.0f}" fill="{c}" class="{p}drift {p}d{k}"/>'
        for k, c in enumerate(AURA))
    flow = f'<rect x="{-W:.0f}" y="0" width="{W * 3:.0f}" height="{H:.0f}" fill="url(#{p}flow)" class="{p}slide"/>'
    pane = f'<rect x="{M}" y="{M}" width="{w}" height="{h}" rx="{R}"/>'
    inset = f'<rect x="{M + B}" y="{M + B}" width="{w - 2 * B}" height="{h - 2 * B}" rx="{max(R - B, 6)}"/>'
    cab = 2.4 if w > 900 else 1.8
    defs = f'''<clipPath id="{p}tile"><rect width="{W:.0f}" height="{H:.0f}" rx="32"/></clipPath>
<clipPath id="{p}pane">{pane}</clipPath>
<pattern id="{p}grid" width="{G}" height="{G}" patternUnits="userSpaceOnUse"><path d="M{G} 0H0V{G}" fill="none" stroke="#fff" stroke-width="1"/></pattern>
<pattern id="{p}gridFat" width="{G}" height="{G}" patternUnits="userSpaceOnUse"><path d="M{G} 0H0V{G}" fill="none" stroke="#fff" stroke-width="2.4"/></pattern>
<pattern id="{p}gridInk" width="{G}" height="{G}" patternUnits="userSpaceOnUse"><path d="M{G} 0H0V{G}" fill="none" stroke="{T['line']}" stroke-width="1"/></pattern>
<radialGradient id="{p}spot"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="{p}flow" gradientUnits="userSpaceOnUse" x1="{-W:.0f}" y1="0" x2="{W * 2:.0f}" y2="{H * 1.4:.0f}" spreadMethod="repeat">{"".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in FLOW)}</linearGradient>
<mask id="{p}lit" maskUnits="userSpaceOnUse" x="0" y="0" width="{W:.0f}" height="{H:.0f}"><rect width="{W:.0f}" height="{H:.0f}" fill="#000"/>
<g class="{p}wa"><circle r="{min(W, H) * .42:.0f}" fill="url(#{p}spot)"/></g><g class="{p}wb"><circle r="{min(W, H) * .32:.0f}" fill="url(#{p}spot)" opacity=".8"/></g></mask>
<mask id="{p}lines" maskUnits="userSpaceOnUse" x="0" y="0" width="{W:.0f}" height="{H:.0f}"><rect width="{W:.0f}" height="{H:.0f}" fill="url(#{p}grid)"/></mask>
<mask id="{p}linesFat" maskUnits="userSpaceOnUse" x="0" y="0" width="{W:.0f}" height="{H:.0f}"><rect width="{W:.0f}" height="{H:.0f}" fill="url(#{p}gridFat)"/></mask>
<mask id="{p}band" maskUnits="userSpaceOnUse" x="0" y="0" width="{W:.0f}" height="{H:.0f}"><g fill="#fff">{pane}</g><g fill="#000" filter="url(#{p}softEdge)">{inset}</g></mask>
<filter id="{p}softEdge" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="{B * .35:.1f}"/></filter>
<filter id="{p}haze" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="{min(W, H) * .09:.0f}"/></filter>
<filter id="{p}bloom" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="{p}frost" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="13"/><feColorMatrix type="saturate" values="2.1"/></filter>
<filter id="{p}lens" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.4" result="b"/>
<feOffset in="b" dx="{-cab}" dy="{-cab * .5:.1f}" result="ro"/><feColorMatrix in="ro" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/>
<feColorMatrix in="b" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>
<feOffset in="b" dx="{cab}" dy="{cab * .5:.1f}" result="bo"/><feColorMatrix in="bo" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="bl"/>
<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="bl" mode="screen" result="all"/><feColorMatrix in="all" type="saturate" values="1.6"/></filter>
<filter id="{p}lift" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="{M * .55:.0f}" stdDeviation="{M * .6:.0f}" flood-color="{T['shadow']}" flood-opacity="{T['shop']}"/></filter>
<linearGradient id="{p}tint" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="{T['tint0']}"/><stop offset=".55" stop-color="#fff" stop-opacity="{T['tint1']}"/><stop offset="1" stop-color="#fff" stop-opacity="{T['tint0'] * .7:.2f}"/></linearGradient>
<radialGradient id="{p}sheen" cx=".18" cy="-.12" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="{p}rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="{T['rim0']}"/><stop offset=".45" stop-color="#fff" stop-opacity="{T['rim1'] * .5:.2f}"/><stop offset="1" stop-color="#fff" stop-opacity="{T['rim1']}"/></linearGradient>
<linearGradient id="{p}prism" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a5b"/><stop offset=".35" stop-color="#e0559e"/><stop offset=".65" stop-color="#7b6cf6"/><stop offset="1" stop-color="#3ea8f5"/></linearGradient>
<linearGradient id="{p}glint" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="{T['glint']}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<g id="{p}scene"><rect width="{W:.0f}" height="{H:.0f}" fill="{T['base']}"/>
<g opacity="{T['aura']}" filter="url(#{p}haze)">{aura}</g>
<rect width="{W:.0f}" height="{H:.0f}" fill="url(#{p}gridInk)"/>
<g mask="url(#{p}lit)"><g mask="url(#{p}linesFat)" filter="url(#{p}bloom)" opacity=".8">{flow}</g><g mask="url(#{p}lines)">{flow}</g></g></g>'''
    gw = max(w, h) * 0.22
    body = f'''<use href="#{p}scene"/>
<g filter="url(#{p}lift)"><rect x="{M}" y="{M}" width="{w}" height="{h}" rx="{R}" fill="{T['base']}" opacity=".01"/></g>
<g clip-path="url(#{p}pane)"><g filter="url(#{p}frost)"><use href="#{p}scene"/></g></g>
<g mask="url(#{p}band)"><g filter="url(#{p}lens)"><g transform="translate({cx:.1f} {cy:.1f}) scale(1.08) translate({-cx:.1f} {-cy:.1f})"><use href="#{p}scene"/></g></g></g>
<rect x="{M}" y="{M}" width="{w}" height="{h}" rx="{R}" fill="url(#{p}tint)"/>
<rect x="{M}" y="{M}" width="{w}" height="{h}" rx="{R}" fill="url(#{p}sheen)"/>
<svg x="{M}" y="{M}" width="{w:.0f}" height="{h:.0f}" viewBox="0 0 {w:.0f} {h:.0f}" overflow="hidden">{inner}</svg>
<g clip-path="url(#{p}pane)"><rect x="{-gw:.0f}" y="{M - h * .3:.0f}" width="{gw:.0f}" height="{h * 1.6:.0f}" fill="url(#{p}glint)" transform="rotate(16 {cx:.0f} {cy:.0f})" class="{p}glint"/></g>
<rect x="{M + .75}" y="{M + .75}" width="{w - 1.5}" height="{h - 1.5}" rx="{R - .75}" fill="none" stroke="url(#{p}rim)" stroke-width="1.6"/>
<rect x="{M + 3.5}" y="{M + 3.5}" width="{w - 7}" height="{h - 7}" rx="{R - 3.5}" fill="none" stroke="url(#{p}prism)" stroke-width="1.1" opacity=".55"/>'''
    css = f'''@media (prefers-reduced-motion: no-preference) {{
.{p}slide {{ animation: {p}slide 10s linear infinite; }}
@keyframes {p}slide {{ to {{ transform: translateX({W:.0f}px); }} }}
.{p}wa {{ animation: {p}wa {rnd(3, 10, 14):.1f}s ease-in-out infinite alternate; }}
@keyframes {p}wa {{ 0% {{ transform: translate({W * .15:.0f}px,{H * .2:.0f}px); }} 50% {{ transform: translate({W * .7:.0f}px,{H * .8:.0f}px); }} 100% {{ transform: translate({W * .9:.0f}px,{H * .15:.0f}px); }} }}
.{p}wb {{ animation: {p}wb {rnd(4, 13, 18):.1f}s ease-in-out infinite alternate; }}
@keyframes {p}wb {{ 0% {{ transform: translate({W * .85:.0f}px,{H * .85:.0f}px); }} 50% {{ transform: translate({W * .2:.0f}px,{H * .6:.0f}px); }} 100% {{ transform: translate({W * .5:.0f}px,{H * .05:.0f}px); }} }}
.{p}drift {{ transform-box: fill-box; transform-origin: center; animation: {p}drift 14s ease-in-out infinite alternate; }}
.{p}d1 {{ animation-duration: 17s; animation-delay: -5s; }} .{p}d2 {{ animation-duration: 12s; animation-delay: -8s; }} .{p}d3 {{ animation-duration: 19s; animation-delay: -2s; }}
@keyframes {p}drift {{ to {{ transform: translate({W * .04:.0f}px,{H * .06:.0f}px) scale(1.15); }} }}
.{p}glint {{ animation: {p}glint 9s cubic-bezier(.5,0,.3,1) infinite; animation-delay: -{rnd(5, 0, 8):.1f}s; }}
@keyframes {p}glint {{ 0%,62% {{ transform: rotate(16deg) translateX(0); }} 86%,100% {{ transform: rotate(16deg) translateX({W + gw * 2:.0f}px); }} }}
}}
@media (prefers-reduced-motion: reduce) {{
.{p}wa {{ transform: translate({W * .3:.0f}px,{H * .4:.0f}px); }} .{p}wb {{ transform: translate({W * .75:.0f}px,{H * .6:.0f}px); }} .{p}glint {{ display: none; }}
}}'''
    title = "Liquid Glass. " + label
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W:.0f}" height="{H:.0f}" viewBox="0 0 {W:.0f} {H:.0f}" role="img" aria-label="{title}">
<title>{title}</title>
<defs>
{defs}
</defs>
<style>
{css}
</style>
<g clip-path="url(#{p}tile)">
{body}
</g>
</svg>
'''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default="assets")
    ap.add_argument("--out", default="assets/glass")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for name in CARDS:
        for t in ("dark", "light"):
            src = os.path.join(a.src, f"{name}-{t}.svg")
            if not os.path.exists(src):
                continue
            with open(src, encoding="utf-8") as fh:
                svg = fh.read()
            with open(os.path.join(a.out, f"{name}-{t}.svg"), "w", encoding="utf-8") as fh:
                fh.write(wrap(svg, name, t))
    print("glass edition written to", a.out)


if __name__ == "__main__":
    main()
