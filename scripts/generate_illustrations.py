#!/usr/bin/env python3
"""Generate the original flat SVG illustrations used by the demo templates.

All artwork is created from simple shapes by this script and is released
under the repository's MIT licence. Re-run after editing:

    python3 scripts/generate_illustrations.py

Business owners are expected to replace these illustrations with their own
photos (see docs/beginner-guide.md).
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "templates"


def svg(w, h, title, body, bg):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
        f'role="img" aria-labelledby="t"><title id="t">{title}</title>'
        f'<rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>\n'
    )


def rect(x, y, w, h, fill, rx=0, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{extra}/>'


def circle(cx, cy, r, fill, extra=""):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"{extra}/>'


def ellipse(cx, cy, rx, ry, fill, extra=""):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}"{extra}/>'


def path(d, fill, extra=""):
    return f'<path d="{d}" fill="{fill}"{extra}/>'


def line(x1, y1, x2, y2, stroke, w=4, extra=""):
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" '
            f'stroke-width="{w}" stroke-linecap="round"{extra}/>')


# ---------------------------------------------------------------- motifs

def skyline(p, w=1200, h=800):
    b = [rect(0, 560, w, 240, p["ground"]), circle(930, 190, 80, p["sun"])]
    towers = [(90, 300, 150), (260, 180, 170), (450, 250, 140), (610, 120, 190), (820, 280, 150), (990, 220, 140)]
    for i, (x, top, tw) in enumerate(towers):
        col = p["a"] if i % 2 else p["b"]
        b.append(rect(x, top, tw, 560 - top, col))
        for wy in range(top + 30, 540, 44):
            for wx in range(x + 20, x + tw - 20, 36):
                b.append(rect(wx, wy, 18, 24, p["win"], 2))
    b.append(rect(0, 556, w, 8, p["line"]))
    return b


def dashboard(p, w=1200, h=800):
    b = [rect(150, 110, 900, 580, "#ffffff", 14), rect(150, 110, 900, 60, p["a"], 14), rect(150, 150, 900, 20, p["a"])]
    for i, cx in enumerate((190, 222, 254)):
        b.append(circle(cx, 140, 9, "#ffffff", ' opacity=".7"'))
    b.append(rect(200, 210, 250, 130, p["soft"], 10))
    b.append(rect(475, 210, 250, 130, p["soft"], 10))
    b.append(rect(750, 210, 250, 130, p["soft"], 10))
    for i, hgt in enumerate((120, 180, 150, 230, 200, 260)):
        b.append(rect(230 + i * 70, 640 - hgt, 42, hgt, p["b"] if i % 2 else p["a"], 4))
    b.append(path("M680 600 L760 520 L840 560 L960 420", "none", f' stroke="{p["sun"]}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"'))
    return b


def meeting(p, w=1200, h=800):
    b = [rect(0, 520, w, 280, p["ground"]), rect(120, 120, 380, 250, "#ffffff", 8), rect(140, 140, 340, 210, p["soft"], 4)]
    for i, hgt in enumerate((80, 130, 100, 160)):
        b.append(rect(180 + i * 70, 320 - hgt, 40, hgt, p["a"], 3))
    b.append(ellipse(700, 560, 420, 70, p["b"]))
    b.append(rect(620, 470, 180, 100, p["line"], 6))
    b.append(rect(632, 480, 156, 80, p["win"], 3))
    for cx in (360, 1040):
        b.append(rect(cx - 50, 420, 100, 120, p["a"], 18))
    return b


def nasi_lemak(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), ellipse(600, 430, 380, 300, "#ffffff"), ellipse(600, 430, 340, 265, p["plate"])]
    b.append(path("M330 420 Q420 180 690 210 Q880 240 860 470 Q760 650 520 640 Q340 600 330 420Z", p["leaf"]))
    b.append(path("M360 430 Q560 400 840 450", "none", f' stroke="{p["leafline"]}" stroke-width="5"'))
    b.append(ellipse(560, 400, 150, 115, "#fbfaf4"))
    b.append(ellipse(540, 370, 90, 50, "#ffffff", ' opacity=".7"'))
    b.append(ellipse(760, 380, 75, 62, "#ffffff"))
    b.append(circle(760, 385, 34, "#f2b705"))
    b.append(path("M650 520 Q700 470 780 500 Q820 560 740 585 Q660 590 650 520Z", p["sambal"]))
    for cx, cy in ((450, 540), (505, 565)):
        b.append(circle(cx, cy, 34, "#8cbf63"))
        b.append(circle(cx, cy, 24, "#d9efc4"))
    for i in range(9):
        b.append(ellipse(390 + (i % 3) * 22, 300 + (i // 3) * 20, 11, 8, "#c98b45"))
    for i in range(6):
        b.append(rect(640 + i * 18, 270 + (i % 2) * 14, 26, 7, "#d9c7a0", 3, f' transform="rotate({(-20 + i * 9)} {650 + i * 18} 275)"'))
    return b


def noodles(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), ellipse(600, 470, 340, 80, p["plate"])]
    b.append(path("M290 430 Q600 470 910 430 Q880 640 600 650 Q320 640 290 430Z", p["sambal"]))
    b.append(ellipse(600, 430, 310, 60, "#f2d48f"))
    for i in range(7):
        y = 405 + i * 8
        b.append(path(f"M{350 + i * 10} {y} Q600 {y - 40} {850 - i * 10} {y}", "none", ' stroke="#e5b85c" stroke-width="7"'))
    b.append(circle(520, 410, 26, "#7bb661"))
    b.append(circle(690, 412, 22, "#e0573a"))
    b.append(line(760, 220, 880, 470, "#6b4b2b", 10))
    b.append(line(800, 210, 900, 470, "#6b4b2b", 10))
    return b


def teh_tarik(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), rect(0, 600, w, 200, p["plate"])]
    b.append(path("M470 230 L730 230 L700 620 L500 620Z", "#ffffff", ' opacity=".6"'))
    b.append(path("M480 330 L720 330 L700 610 L500 610Z", "#c58c55"))
    b.append(path("M475 280 L725 280 L720 335 L480 335Z", "#f3e3c9"))
    b.append(ellipse(820, 600, 80, 18, "#ffffff", ' opacity=".5"'))
    b.append(path("M360 180 Q420 120 380 60", "none", ' stroke="#ffffff" stroke-width="8" opacity=".5" stroke-linecap="round"'))
    return b


def shopfront(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), rect(160, 160, 880, 520, p["wall"]), rect(160, 680, 880, 30, p["plate"])]
    b.append(rect(260, 190, 680, 80, p["sambal"], 4))
    b.append(rect(300, 215, 600, 30, "#ffffff", 3, ' opacity=".85"'))
    for i in range(11):
        b.append(path(f"M{160 + i * 80} 290 l80 0 l-10 60 l-60 0Z", p["leaf"] if i % 2 else "#ffffff"))
    b.append(rect(230, 400, 220, 280, p["leafline"], 4))
    b.append(rect(510, 400, 180, 280, "#3b2a1e", 4))
    b.append(rect(750, 400, 220, 280, p["leafline"], 4))
    for x in (300, 860):
        b.append(ellipse(x, 640, 60, 12, "#ffffff", ' opacity=".6"'))
    return b


def kampung_house(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["sky"]), circle(980, 160, 70, p["sun"]), path("M0 560 Q300 470 600 540 T1200 520 L1200 800 L0 800Z", p["hill"])]
    b.append(rect(0, 640, w, 160, p["ground"]))
    for x in (360, 470, 600, 730, 840):
        b.append(rect(x, 520, 20, 140, p["wood_dark"]))
    b.append(rect(330, 330, 540, 200, p["wood"]))
    for x in range(350, 860, 30):
        b.append(rect(x, 330, 4, 200, p["wood_dark"], 0, ' opacity=".35"'))
    b.append(path("M290 340 L600 150 L910 340Z", p["roof"]))
    b.append(path("M540 220 L600 180 L660 220Z", p["wood"]))
    b.append(rect(410, 380, 90, 100, p["win"], 3))
    b.append(rect(700, 380, 90, 100, p["win"], 3))
    b.append(rect(560, 400, 80, 130, p["wood_dark"], 3))
    for i in range(5):
        b.append(rect(560 + i * 4, 540 + i * 22, 80, 10, p["wood_dark"]))
    b.append(path("M1010 660 Q1000 480 1040 330", "none", f' stroke="{p["wood_dark"]}" stroke-width="18" stroke-linecap="round"'))
    for a in ("M1040 330 Q960 300 900 360", "M1040 330 Q1120 290 1170 350", "M1040 330 Q1000 250 940 240", "M1040 330 Q1100 250 1150 250"):
        b.append(path(a, "none", f' stroke="{p["leaf"]}" stroke-width="22" stroke-linecap="round"'))
    return b


def room(p, variant=0, w=1200, h=800):
    wall = p["wall"] if variant != 2 else p["wall2"]
    b = [rect(0, 0, w, h, wall), rect(0, 600, w, 200, p["floor"])]
    b.append(rect(150, 140, 300, 240, p["win"], 4))
    b.append(rect(296, 140, 8, 240, "#ffffff"))
    b.append(rect(150, 256, 300, 8, "#ffffff"))
    if variant == 0:  # queen room
        b.append(rect(560, 380, 480, 60, p["wood"], 8))
        b.append(rect(540, 440, 520, 150, "#ffffff", 10))
        b.append(rect(540, 500, 520, 90, p["accent"], 10))
        b.append(rect(600, 400, 140, 60, "#f5f5f0", 14))
        b.append(rect(860, 400, 140, 60, "#f5f5f0", 14))
    elif variant == 1:  # family room: two beds
        for x in (500, 830):
            b.append(rect(x, 420, 280, 170, "#ffffff", 10))
            b.append(rect(x, 480, 280, 110, p["accent"], 10))
            b.append(rect(x + 70, 432, 140, 44, "#f5f5f0", 12))
    else:  # living room
        b.append(rect(520, 450, 520, 140, p["accent"], 16))
        b.append(rect(520, 400, 520, 70, p["accent"], 16, ' opacity=".8"'))
        b.append(rect(600, 620, 360, 30, p["wood"], 6))
        b.append(circle(1080, 330, 50, p["leaf"]))
        b.append(rect(1070, 360, 20, 240, p["wood"]))
    b.append(rect(160, 520, 60, 80, p["wood"], 4))
    b.append(path("M150 520 L230 520 L210 460 L170 460Z", p["lamp"]))
    return b


def kitchen(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["wall"]), rect(0, 600, w, 200, p["floor"])]
    b.append(rect(120, 140, 960, 150, p["wood"], 6))
    for x in range(140, 1060, 240):
        b.append(rect(x, 160, 220, 110, p["wood_light"], 4))
    b.append(rect(120, 420, 960, 190, p["wood"], 6))
    b.append(rect(110, 400, 980, 28, p["counter"], 4))
    for x in range(140, 1060, 240):
        b.append(rect(x, 445, 220, 145, p["wood_light"], 4))
        b.append(rect(x + 95, 470, 30, 8, p["counter"], 3))
    b.append(rect(520, 330, 160, 70, p["counter"], 6))
    return b


def garden(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["sky"]), rect(0, 480, w, 320, p["hill"])]
    b.append(path("M500 800 Q560 640 640 480 L700 480 Q660 640 720 800Z", p["ground"]))
    for x, r in ((200, 120), (980, 140), (360, 90)):
        b.append(rect(x - 12, 420, 24, 130, p["wood_dark"]))
        b.append(circle(x, 400, r, p["leaf"]))
    b.append(rect(820, 560, 200, 20, p["wood"], 6))
    b.append(rect(840, 580, 14, 60, p["wood"]))
    b.append(rect(986, 580, 14, 60, p["wood"]))
    return b


def cleaning(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), rect(0, 640, w, 160, p["floor"])]
    b.append(path("M250 640 L290 400 L490 400 L530 640Z", p["a"]))
    b.append(rect(270, 380, 240, 30, p["b"], 8))
    b.append(path("M290 400 Q390 300 490 400", "none", f' stroke="{p["b"]}" stroke-width="10"'))
    b.append(rect(640, 330, 150, 310, p["b"], 24))
    b.append(rect(660, 420, 110, 120, "#ffffff", 8, ' opacity=".85"'))
    b.append(rect(680, 250, 70, 90, p["a"], 8))
    b.append(path("M680 260 L600 270 L600 300 L680 300Z", p["a"]))
    b.append(rect(860, 560, 200, 80, p["c"], 16))
    b.append(line(980, 120, 980, 560, p["handle"], 14))
    b.append(rect(900, 540, 160, 30, p["handle"], 8))
    for cx, cy, r in ((560, 230, 14), (530, 190, 8), (585, 180, 10)):
        b.append(circle(cx, cy, r, "#ffffff", ' opacity=".9"'))
    return b


def mockup(p, variant=0, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), rect(140, 100, 920, 600, "#ffffff", 12, f' stroke="{p["ink"]}" stroke-width="4"')]
    b.append(rect(140, 100, 920, 50, p["ink"], 12))
    b.append(rect(140, 130, 920, 20, p["ink"]))
    for cx in (175, 205, 235):
        b.append(circle(cx, 125, 8, "#ffffff", ' opacity=".6"'))
    if variant == 0:
        b.append(rect(190, 190, 420, 40, p["ink"], 4))
        b.append(rect(190, 250, 340, 18, p["muted"], 4))
        b.append(rect(190, 280, 300, 18, p["muted"], 4))
        b.append(rect(190, 330, 160, 50, p["accent"], 4))
        b.append(rect(660, 190, 350, 290, p["accent"], 8, ' opacity=".85"'))
        for i in range(3):
            b.append(rect(190 + i * 280, 520, 250, 140, p["soft"], 6))
    elif variant == 1:
        for i in range(4):
            for j in range(2):
                b.append(rect(190 + i * 210, 190 + j * 250, 190, 220, p["soft"] if (i + j) % 2 else p["accent"], 6))
    else:
        b.append(rect(190, 190, 220, 470, p["soft"], 6))
        b.append(rect(440, 190, 570, 60, p["ink"], 4))
        for i in range(5):
            b.append(rect(440, 280 + i * 70, 570 - (i % 3) * 90, 40, p["muted"] if i % 2 else p["accent"], 4))
    return b


def portrait(p, w=800, h=1000):
    return [rect(0, 0, w, h, p["bg"]), circle(400, 380, 150, p["ink"]), path("M140 1000 Q160 640 400 610 Q640 640 660 1000Z", p["ink"]),
            rect(0, 860, w, 140, p["accent"], 0, ' opacity=".9"')]


def jar(p, variant=0, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), ellipse(600, 690, 300, 40, p["shadow"])]
    if variant == 2:  # three-jar set
        for i, x in enumerate((330, 600, 870)):
            b += jar_shape(p, x, 1 if i == 1 else 0.82)
        return b
    b += jar_shape(p, 600, 1.15 if variant == 0 else 1)
    if variant == 1:
        for i, (x, y) in enumerate(((250, 520), (300, 600), (900, 560), (960, 470), (860, 640))):
            b.append(path(f"M{x} {y} q40 -60 90 -10 q-30 40 -90 10Z", p["chili"]))
            b.append(path(f"M{x + 88} {y - 12} q12 -10 22 -24", "none", f' stroke="{p["leaf"]}" stroke-width="7" stroke-linecap="round"'))
    return b


def jar_shape(p, cx, s):
    def S(v):
        return round(v * s, 1)
    top = 690 - S(460)
    return [
        rect(cx - S(120), top + S(70), S(240), S(390), p["glass"], S(36)),
        rect(cx - S(110), top + S(150), S(220), S(300), p["sambal"], S(30)),
        rect(cx - S(130), top, S(260), S(80), p["lid"], S(12)),
        rect(cx - S(130), top + S(20), S(260), S(8), "#000000", 0, ' opacity=".12"'),
        rect(cx - S(100), top + S(210), S(200), S(150), p["label"], S(6)),
        rect(cx - S(70), top + S(240), S(140), S(22), p["lid"], S(3)),
        rect(cx - S(60), top + S(280), S(120), S(12), p["sambal"], S(3), ' opacity=".7"'),
        rect(cx - S(50), top + S(305), S(100), S(12), p["sambal"], S(3), ' opacity=".5"'),
    ]


def books(p, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), rect(160, 100, 880, 380, p["board"], 10), rect(150, 470, 900, 24, p["wood"], 4)]
    b.append(path("M240 260 Q300 180 360 260 T480 260", "none", ' stroke="#ffffff" stroke-width="6" opacity=".85"'))
    b.append(f'<text x="560" y="280" fill="#ffffff" opacity=".9" font-family="Georgia, serif" font-size="72">a² + b² = c²</text>')
    b.append(rect(240, 340, 160, 8, "#ffffff", 3, ' opacity=".6"'))
    b.append(rect(240, 370, 260, 8, "#ffffff", 3, ' opacity=".6"'))
    colors = (p["a"], p["b"], p["c"], p["a"])
    y = 700
    for i, c in enumerate(colors):
        wdt = 460 - i * 30
        b.append(rect(600 - wdt // 2 + (i % 2) * 20, y - 50, wdt, 50, c, 4))
        b.append(rect(600 - wdt // 2 + (i % 2) * 20 + 14, y - 40, wdt - 28, 6, "#ffffff", 2, ' opacity=".5"'))
        y -= 52
    b.append(rect(860, 640, 220, 26, p["b"], 4, ' transform="rotate(-18 970 653)"'))
    b.append(rect(0, 700, w, 100, p["wood"]))
    return b


def renovation(p, variant=0, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"])]
    if variant == 0:  # house frame + ladder
        b.append(rect(0, 640, w, 160, p["ground"]))
        b.append(path("M260 360 L600 140 L940 360Z", p["a"]))
        b.append(rect(300, 360, 600, 280, p["wall"]))
        for x in range(300, 901, 75):
            b.append(rect(x, 360, 10, 280, p["b"], 0, ' opacity=".35"'))
        b.append(rect(520, 470, 140, 170, p["b"]))
        b.append(line(980, 640, 1080, 220, p["c"], 14))
        b.append(line(1060, 640, 1160, 220, p["c"], 14))
        for i in range(6):
            yy = 600 - i * 70
            b.append(line(990 + i * 16, yy, 1070 + i * 16, yy, p["c"], 10))
    elif variant == 1:  # kitchen
        return kitchen({"wall": p["wall"], "floor": p["ground"], "wood": p["b"], "wood_light": p["a"], "counter": p["c"]})
    elif variant == 2:  # bathroom tiles
        for x in range(0, w, 100):
            for y in range(0, 600, 100):
                b.append(rect(x + 3, y + 3, 94, 94, p["wall"] if (x // 100 + y // 100) % 2 else p["tile"], 2))
        b.append(rect(0, 600, w, 200, p["ground"]))
        b.append(rect(240, 440, 420, 180, "#ffffff", 30))
        b.append(rect(820, 300, 160, 210, p["c"], 8))
        b.append(rect(840, 320, 120, 170, "#dfeef2", 6))
    else:  # facade with roller shutter (shoplot)
        b.append(rect(0, 660, w, 140, p["ground"]))
        b.append(rect(120, 140, 960, 520, p["wall"]))
        b.append(rect(120, 120, 960, 40, p["a"]))
        for x in (180, 640):
            b.append(rect(x, 380, 380, 280, p["b"], 4))
            for y in range(392, 660, 18):
                b.append(rect(x + 10, y, 360, 6, "#ffffff", 2, ' opacity=".2"'))
        for x in (200, 470, 740):
            b.append(rect(x, 200, 220, 120, p["tile"], 4))
    return b


def spa(p, variant=0, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"])]
    if variant == 0:  # stones and leaf
        b.append(rect(0, 600, w, 200, p["surface"]))
        for cx, cy, rx, ry, c in ((600, 570, 210, 60, p["a"]), (600, 470, 160, 50, p["b"]), (600, 385, 115, 40, p["a"]), (600, 318, 75, 30, p["b"])):
            b.append(ellipse(cx, cy, rx, ry, c))
        b.append(path("M820 560 Q900 300 1120 260 Q1060 480 820 560Z", p["leaf"]))
        b.append(path("M830 552 Q960 420 1100 280", "none", f' stroke="{p["bg"]}" stroke-width="5"'))
    elif variant == 1:  # towels + candle
        b.append(rect(0, 560, w, 240, p["surface"]))
        for i, c in enumerate((p["a"], p["b"], p["a"])):
            b.append(rect(300, 470 - i * 70, 360, 70, c, 35))
            b.append(circle(660, 505 - i * 70, 35, p["bg"], ' opacity=".35"'))
        b.append(rect(800, 400, 110, 160, "#fbf7f0", 8))
        b.append(path("M855 360 Q835 330 855 300 Q875 330 855 360Z", "#f2a541"))
    elif variant == 2:  # bowl
        b.append(rect(0, 580, w, 220, p["surface"]))
        b.append(path("M360 420 Q600 700 840 420Z", p["a"]))
        b.append(ellipse(600, 420, 240, 34, p["b"]))
        for x in (520, 600, 680):
            b.append(circle(x, 410, 20, p["leaf"], ' opacity=".8"'))
    else:  # treatment room
        b.append(rect(0, 560, w, 240, p["surface"]))
        b.append(rect(260, 430, 680, 70, "#ffffff", 20))
        b.append(rect(300, 500, 24, 110, p["b"]))
        b.append(rect(876, 500, 24, 110, p["b"]))
        b.append(rect(160, 140, 240, 220, p["a"], 120, ' opacity=".55"'))
        b.append(path("M980 560 Q960 400 1020 300", "none", f' stroke="{p["leaf"]}" stroke-width="10"'))
        b.append(ellipse(1030, 300, 40, 18, p["leaf"]))
    return b


def cake(p, variant=0, w=1200, h=800):
    b = [rect(0, 0, w, h, p["bg"]), ellipse(600, 650, 360, 50, p["plate"])]
    if variant == 0:  # kek lapis slices
        for k, x in enumerate((330, 620)):
            for i in range(10):
                b.append(rect(x, 300 + i * 32, 260, 32, p["a"] if i % 2 else p["b"], 0))
            b.append(rect(x, 300, 260, 320, "none", 6, f' stroke="{p["c"]}" stroke-width="6"'))
    elif variant == 1:  # cookie jar
        b.append(rect(420, 220, 360, 420, p["glass"], 40))
        b.append(rect(400, 190, 400, 60, p["c"], 12))
        for i in range(8):
            x = 480 + (i % 3) * 90 + (i // 3 % 2) * 40
            y = 560 - (i // 3) * 110
            b.append(circle(x, y, 46, p["a"]))
            for dx, dy in ((-12, -10), (14, 6), (-2, 18)):
                b.append(circle(x + dx, y + dy, 7, p["c"]))
    elif variant == 2:  # kuih lapis pieces
        for j, x in enumerate((300, 520, 740)):
            for i in range(8):
                b.append(rect(x, 380 + i * 26, 160, 26, p["b"] if i % 2 else "#f7f2e8"))
    else:  # brownies
        for j in range(3):
            for i in range(2):
                x, y = 340 + j * 180, 360 + i * 140
                b.append(rect(x, y, 160, 120, p["c"], 8))
                b.append(path(f"M{x} {y + 20} q40 -16 80 0 t80 0 v-20 h-160Z", p["a"]))
    return b


# ---------------------------------------------------------------- templates

def build():
    out = {}
    corp = {"ground": "#dfe6ec", "sun": "#e8a33d", "a": "#1d3f5e", "b": "#2c5d82", "win": "#9cc3dd", "line": "#12304a", "soft": "#e7eef4"}
    out["01-corporate-business"] = {
        "hero-city.svg": svg(1200, 800, "Ilustrasi bangunan pejabat di bandar", "".join(skyline(corp)), "#eef3f7"),
        "project-dashboard.svg": svg(1200, 800, "Ilustrasi papan pemuka laporan kewangan", "".join(dashboard(corp)), "#e7eef4"),
        "project-meeting.svg": svg(1200, 800, "Ilustrasi bilik mesyuarat pejabat", "".join(meeting(corp)), "#f3f6f9"),
        "project-skyline.svg": svg(1200, 800, "Ilustrasi pejabat cawangan baharu", "".join(skyline(dict(corp, sun="#2c5d82", a="#365f7d", b="#1d3f5e"))), "#dbe6ef"),
    }
    food = {"bg": "#efe3cf", "plate": "#e7d6b7", "leaf": "#3f7a3c", "leafline": "#2e5c2c", "sambal": "#a8321c", "wall": "#f4ead8"}
    out["02-restaurant-cafe"] = {
        "hero-nasi-lemak.svg": svg(1200, 800, "Ilustrasi sepinggan nasi lemak di atas daun pisang", "".join(nasi_lemak(food)), food["bg"]),
        "mee-goreng.svg": svg(1200, 800, "Ilustrasi semangkuk mi", "".join(noodles(dict(food, bg="#f4ead8", sambal="#7a2e1f"))), "#f4ead8"),
        "teh-tarik.svg": svg(1200, 800, "Ilustrasi segelas teh tarik", "".join(teh_tarik(dict(food, bg="#7a2e1f", plate="#5c2216"))), "#7a2e1f"),
        "kedai.svg": svg(1200, 800, "Ilustrasi hadapan kedai makan", "".join(shopfront(food)), food["bg"]),
    }
    home = {"sky": "#d8ece6", "sun": "#f4c26b", "hill": "#9cc5a1", "ground": "#6e9e6f", "wood": "#b9825a", "wood_dark": "#6b4630",
            "roof": "#8a3b2b", "win": "#f6e7c8", "leaf": "#3f7a4f", "wall": "#f3ece1", "wall2": "#e9efe7", "floor": "#c9a27c",
            "accent": "#2f5d50", "lamp": "#e9c46a", "wood_light": "#d9b38c", "counter": "#efe9df"}
    out["03-homestay"] = {
        "hero-rumah.svg": svg(1200, 800, "Ilustrasi rumah kampung bertiang di tepi pokok kelapa", "".join(kampung_house(home)), home["sky"]),
        "bilik-queen.svg": svg(1200, 800, "Ilustrasi bilik tidur dengan katil queen", "".join(room(home, 0)), home["wall"]),
        "bilik-keluarga.svg": svg(1200, 800, "Ilustrasi bilik keluarga dengan dua katil", "".join(room(home, 1)), home["wall"]),
        "ruang-tamu.svg": svg(1200, 800, "Ilustrasi ruang tamu dengan sofa", "".join(room(home, 2)), home["wall2"]),
        "dapur.svg": svg(1200, 800, "Ilustrasi dapur lengkap", "".join(kitchen(home)), home["wall"]),
        "laman.svg": svg(1200, 800, "Ilustrasi laman dan kawasan rehat", "".join(garden(home)), home["sky"]),
    }
    clean = {"bg": "#e6f2ef", "floor": "#c7ddd8", "a": "#0f766e", "b": "#facc15", "c": "#14b8a6", "handle": "#334155"}
    out["04-professional-services"] = {
        "hero-cleaning.svg": svg(1200, 800, "Ilustrasi peralatan pembersihan: baldi, botol semburan dan mop", "".join(cleaning(clean)), clean["bg"]),
    }
    folio = {"bg": "#f1efe9", "ink": "#16161a", "accent": "#e4572e", "soft": "#dedad0", "muted": "#b9b4a8"}
    out["05-personal-portfolio"] = {
        "potret.svg": svg(800, 1000, "Ruang foto potret — gantikan dengan foto anda", "".join(portrait(folio)), folio["bg"]),
        "projek-1.svg": svg(1200, 800, "Lakaran reka bentuk laman web kedai", "".join(mockup(folio, 0)), folio["bg"]),
        "projek-2.svg": svg(1200, 800, "Lakaran reka bentuk katalog produk", "".join(mockup(dict(folio, accent="#2a6f97"), 1)), "#e9eef1"),
        "projek-3.svg": svg(1200, 800, "Lakaran reka bentuk papan pemuka", "".join(mockup(dict(folio, accent="#3d7a4a"), 2)), "#ebefe8"),
    }
    prod = {"bg": "#f7e6cf", "shadow": "#e5cfae", "glass": "#f4ece0", "sambal": "#b3261e", "lid": "#14532d", "label": "#fff8ec",
            "chili": "#d62828", "leaf": "#2f7d32"}
    out["06-product-landing"] = {
        "produk-utama.svg": svg(1200, 800, "Ilustrasi balang sambal bilis dengan label", "".join(jar(prod, 0)), prod["bg"]),
        "produk-cili.svg": svg(1200, 800, "Ilustrasi balang sambal bersama cili merah", "".join(jar(dict(prod, bg="#fbeee0"), 1)), "#fbeee0"),
        "produk-set.svg": svg(1200, 800, "Ilustrasi set tiga balang sambal", "".join(jar(dict(prod, bg="#eef3e6", shadow="#d9e3cc"), 2)), "#eef3e6"),
    }
    edu = {"bg": "#f6f1e3", "board": "#1f3d2b", "wood": "#a0703f", "a": "#f2c14e", "b": "#d1495b", "c": "#2e86ab"}
    out["07-tuition-centre"] = {
        "hero-kelas.svg": svg(1200, 800, "Ilustrasi papan hitam dan timbunan buku", "".join(books(edu)), edu["bg"]),
    }
    reno = {"bg": "#e9e6e1", "ground": "#bdb6aa", "a": "#2b2b2b", "b": "#4a4a4a", "c": "#f97316", "wall": "#f2efe9", "tile": "#d8d2c6"}
    out["08-contractor-renovation"] = {
        "hero-rumah.svg": svg(1200, 800, "Ilustrasi rumah dalam pengubahsuaian dengan tangga", "".join(renovation(reno, 0)), reno["bg"]),
        "projek-dapur.svg": svg(1200, 800, "Ilustrasi kabinet dapur baharu", "".join(renovation(reno, 1)), reno["wall"]),
        "projek-bilik-air.svg": svg(1200, 800, "Ilustrasi bilik air berjubin baharu", "".join(renovation(reno, 2)), reno["bg"]),
        "projek-kedai.svg": svg(1200, 800, "Ilustrasi hadapan rumah kedai selepas kerja baik pulih", "".join(renovation(reno, 3)), reno["bg"]),
    }
    beauty = {"bg": "#f4ebe4", "surface": "#e5d3c5", "a": "#b88b7a", "b": "#6b3a3a", "leaf": "#7d9a7e"}
    out["09-beauty-salon-spa"] = {
        "hero-spa.svg": svg(1200, 800, "Ilustrasi batu tersusun dan daun", "".join(spa(beauty, 0)), beauty["bg"]),
        "galeri-tuala.svg": svg(1200, 800, "Ilustrasi tuala bergulung dan lilin", "".join(spa(beauty, 1)), beauty["bg"]),
        "galeri-mangkuk.svg": svg(1200, 800, "Ilustrasi mangkuk rawatan kaki", "".join(spa(dict(beauty, bg="#eef0e8"), 2)), "#eef0e8"),
        "galeri-bilik.svg": svg(1200, 800, "Ilustrasi bilik rawatan", "".join(spa(dict(beauty, bg="#f7efe9"), 3)), "#f7efe9"),
    }
    bake = {"bg": "#fdf1e2", "plate": "#f1dcc0", "a": "#e0a04f", "b": "#8a4b23", "c": "#5a2e14", "glass": "#f6efe4"}
    out["10-small-business"] = {
        "kek-lapis.svg": svg(1200, 800, "Ilustrasi dua potong kek lapis berlapis-lapis", "".join(cake(bake, 0)), bake["bg"]),
        "biskut.svg": svg(1200, 800, "Ilustrasi balang biskut coklat cip", "".join(cake(dict(bake, bg="#eaf3f0"), 1)), "#eaf3f0"),
        "kuih-lapis.svg": svg(1200, 800, "Ilustrasi kuih lapis berwarna", "".join(cake(dict(bake, bg="#fbe9e7", b="#d6455d"), 2)), "#fbe9e7"),
        "brownies.svg": svg(1200, 800, "Ilustrasi brownies dipotong segi empat", "".join(cake(dict(bake, bg="#f3ede6", a="#3b2416", c="#6b3d22"), 3)), "#f3ede6"),
    }
    return out


FAVICONS = {
    "01-corporate-business": ("TN", "#12304a", "#ffffff"),
    "02-restaurant-cafe": ("KB", "#7a2e1f", "#f6efe3"),
    "03-homestay": ("TD", "#2f5d50", "#f6f1e7"),
    "04-professional-services": ("KJ", "#0f766e", "#facc15"),
    "05-personal-portfolio": ("AK", "#16161a", "#e4572e"),
    "06-product-landing": ("SG", "#b3261e", "#fff8ec"),
    "07-tuition-centre": ("PI", "#1f3d2b", "#f2c14e"),
    "08-contractor-renovation": ("BK", "#1c1c1c", "#f97316"),
    "09-beauty-salon-spa": ("SA", "#6b3a3a", "#f4ebe4"),
    "10-small-business": ("DN", "#1f6f6b", "#fdf1e2"),
}


def favicon(text, bg, fg):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="{bg}"/>'
            f'<text x="32" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" '
            f'fill="{fg}">{text}</text></svg>\n')


def main():
    total = 0
    for folder, (text, bg, fg) in FAVICONS.items():
        target = ROOT / folder / "images"
        target.mkdir(parents=True, exist_ok=True)
        (target / "favicon.svg").write_text(favicon(text, bg, fg), encoding="utf-8")
    for folder, files in build().items():
        target = ROOT / folder / "images"
        target.mkdir(parents=True, exist_ok=True)
        for name, content in files.items():
            (target / name).write_text(content, encoding="utf-8")
            total += 1
    print(f"Wrote {total} illustrations")


if __name__ == "__main__":
    main()
