"""Render soft, high-resolution section illustrations for the public site."""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parents[1] / "public" / "sections"


def palette(dark: bool) -> dict[str, tuple[int, ...]]:
    if dark:
        return {
            "bg": (22, 18, 16),
            "bg2": (36, 28, 24),
            "card": (42, 36, 32, 255),
            "card2": (54, 46, 40, 255),
            "ink": (244, 232, 222, 255),
            "mute": (168, 148, 134, 255),
            "line": (255, 176, 132, 70),
            "peach": (255, 154, 98, 255),
            "coral": (255, 122, 74, 255),
            "soft": (255, 176, 132, 255),
            "cream": (255, 214, 184, 255),
            "wave": (255, 138, 84, 38),
            "wave2": (255, 176, 132, 28),
            "shadow": (0, 0, 0, 110),
            "dot": (255, 154, 98, 90),
        }
    return {
        "bg": (248, 239, 230),
        "bg2": (255, 246, 238),
        "card": (255, 252, 249, 255),
        "card2": (255, 241, 230, 255),
        "ink": (62, 46, 38, 255),
        "mute": (196, 168, 148, 255),
        "line": (232, 206, 186, 255),
        "peach": (255, 154, 112, 255),
        "coral": (255, 112, 64, 255),
        "soft": (255, 196, 164, 255),
        "cream": (255, 228, 208, 255),
        "wave": (255, 214, 190, 150),
        "wave2": (255, 232, 216, 170),
        "shadow": (120, 72, 42, 48),
        "dot": (255, 154, 112, 110),
    }


def canvas(w: int, h: int, dark: bool) -> Image.Image:
    pal = palette(dark)
    yy, xx = np.mgrid[0:h, 0:w]
    t = (xx / w) * 0.55 + (yy / h) * 0.45
    base = np.zeros((h, w, 4), dtype=np.uint8)
    for i in range(3):
        base[..., i] = (pal["bg"][i] * (1 - t) + pal["bg2"][i] * t).astype(np.uint8)
    base[..., 3] = 255
    img = Image.fromarray(base, "RGBA")

    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    g.ellipse((int(w * 0.55), int(-h * 0.28), int(w * 1.15), int(h * 0.55)), fill=(*pal["peach"][:3], 38))
    g.ellipse((int(-w * 0.18), int(h * 0.42), int(w * 0.38), int(h * 1.15)), fill=(*pal["soft"][:3], 46))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(48)))
    return img


def shadow(img: Image.Image, box: tuple[int, int, int, int], radius: int, pal: dict, blur: int = 36, dy: int = 22) -> None:
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x, y, w, h = box
    d.rounded_rectangle((x + 6, y + dy, x + w - 6, y + h + dy), radius, fill=pal["shadow"])
    img.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))
    contact = Image.new("RGBA", img.size, (0, 0, 0, 0))
    c = ImageDraw.Draw(contact)
    c.rounded_rectangle((x + 16, y + h - 8, x + w - 16, y + h + 10), radius, fill=(*pal["shadow"][:3], min(70, pal["shadow"][3] + 10)))
    img.alpha_composite(contact.filter(ImageFilter.GaussianBlur(10)))


def card(img: Image.Image, box: tuple[int, int, int, int], pal: dict, radius: int = 36, fill=None) -> None:
    shadow(img, box, radius, pal)
    d = ImageDraw.Draw(img)
    x, y, w, h = box
    d.rounded_rectangle((x, y, x + w, y + h), radius, fill=fill or pal["card"])


def pill(d: ImageDraw.ImageDraw, box, fill, radius=18) -> None:
    d.rounded_rectangle(box, radius, fill=fill)


def dots(d: ImageDraw.ImageDraw, x: int, y: int, pal: dict, cols=4, rows=4, gap=16, r=3) -> None:
    for row in range(rows):
        for col in range(cols):
            cx = x + col * gap
            cy = y + row * gap
            d.ellipse((cx, cy, cx + r * 2, cy + r * 2), fill=pal["dot"])


def waves(img: Image.Image, pal: dict) -> None:
    w, h = img.size
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for amp, base, fill, phase in (
        (28, int(h * 0.78), pal["wave2"], 0.4),
        (22, int(h * 0.86), pal["wave"], 1.3),
    ):
        pts = [(0, h)]
        for x in range(0, w + 1, 6):
            y = base + math.sin(x / 150 + phase) * amp
            pts.append((x, y))
        pts.append((w, h))
        d.polygon(pts, fill=fill)
    img.alpha_composite(layer)


def landscape(img: Image.Image, box, pal: dict, warm=False) -> None:
    x, y, w, h = box
    panel = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(panel)
    top = pal["coral"] if warm else pal["cream"]
    bot = pal["peach"] if warm else pal["soft"]
    for i in range(h):
        t = i / max(1, h - 1)
        col = tuple(int(top[c] * (1 - t) + bot[c] * t) for c in range(3)) + (255,)
        d.line((0, i, w, i), fill=col)
    d.ellipse((int(w * 0.62), int(h * 0.12), int(w * 0.86), int(h * 0.42)), fill=(255, 250, 244, 230))
    hill = [
        (0, int(h * 0.62)),
        (int(w * 0.22), int(h * 0.48)),
        (int(w * 0.48), int(h * 0.66)),
        (int(w * 0.74), int(h * 0.5)),
        (w, int(h * 0.6)),
        (w, h),
        (0, h),
    ]
    d.polygon(hill, fill=(*pal["coral"][:3], 210) if not warm else (255, 236, 224, 230))
    hill2 = [
        (0, int(h * 0.78)),
        (int(w * 0.3), int(h * 0.62)),
        (int(w * 0.62), int(h * 0.8)),
        (w, int(h * 0.68)),
        (w, h),
        (0, h),
    ]
    d.polygon(hill2, fill=(*pal["peach"][:3], 230))
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), 28, fill=255)
    panel.putalpha(mask)
    img.alpha_composite(panel, (x, y))


def phone(img: Image.Image, box, pal: dict, warm=False) -> None:
    card(img, box, pal, radius=42)
    x, y, w, h = box
    d = ImageDraw.Draw(img)
    pill(d, (x + w // 2 - 28, y + 16, x + w // 2 + 28, y + 26), pal["ink"], 6)
    landscape(img, (x + 18, y + 48, w - 36, int(h * 0.52)), pal, warm=warm)
    d = ImageDraw.Draw(img)
    pill(d, (x + 28, y + int(h * 0.68), x + w - 70, y + int(h * 0.68) + 12), pal["line"], 6)
    pill(d, (x + 28, y + int(h * 0.68) + 24, x + w - 110, y + int(h * 0.68) + 34), pal["cream"], 6)
    for i, cx in enumerate((x + 36, x + 78, x + 120)):
        d.ellipse((cx, y + h - 46, cx + 18, y + h - 28), outline=pal["peach"], width=3)


def chart_card(img: Image.Image, box, pal: dict) -> None:
    card(img, box, pal, radius=28)
    x, y, w, h = box
    d = ImageDraw.Draw(img)
    bars = [0.35, 0.52, 0.44, 0.7, 0.58, 0.86]
    gap = 14
    bw = (w - 48 - gap * (len(bars) - 1)) // len(bars)
    for i, ratio in enumerate(bars):
        bh = int((h - 56) * ratio)
        bx = x + 24 + i * (bw + gap)
        by = y + h - 24 - bh
        fill = pal["coral"] if i == len(bars) - 1 else pal["soft"]
        pill(d, (bx, by, bx + bw, y + h - 24), fill, 10)
    pts = []
    for i, ratio in enumerate(bars):
        bx = x + 24 + i * (bw + gap) + bw // 2
        by = y + h - 28 - int((h - 56) * ratio)
        pts.append((bx, by))
    d.line(pts, fill=pal["coral"], width=4)
    for px, py in pts:
        d.ellipse((px - 5, py - 5, px + 5, py + 5), fill=pal["coral"])


def scene_saas(img, pal):
    w, h = img.size
    card(img, (int(w * 0.12), int(h * 0.16), int(w * 0.52), int(h * 0.66)), pal, 40)
    d = ImageDraw.Draw(img)
    x, y = int(w * 0.12), int(h * 0.16)
    d.ellipse((x + 28, y + 28, x + 52, y + 52), fill=pal["coral"])
    pill(d, (x + 68, y + 34, x + 220, y + 48), pal["line"], 7)
    landscape(img, (x + 28, y + 78, int(w * 0.52) - 56, int(h * 0.28)), pal)
    chart_card(img, (int(w * 0.68), int(h * 0.22), int(w * 0.22), int(h * 0.42)), pal)
    card(img, (int(w * 0.66), int(h * 0.68), int(w * 0.24), int(h * 0.16)), pal, 24, pal["card2"])
    d = ImageDraw.Draw(img)
    d.ellipse((int(w * 0.69), int(h * 0.72), int(w * 0.69) + 28, int(h * 0.72) + 28), fill=pal["peach"])
    pill(d, (int(w * 0.73), int(h * 0.74), int(w * 0.86), int(h * 0.74) + 12), pal["line"], 6)


def scene_ai(img, pal):
    w, h = img.size
    cx, cy = int(w * 0.5), int(h * 0.5)
    d = ImageDraw.Draw(img)
    nodes = [
        (int(w * 0.22), int(h * 0.28)),
        (int(w * 0.74), int(h * 0.24)),
        (int(w * 0.18), int(h * 0.66)),
        (int(w * 0.78), int(h * 0.68)),
        (int(w * 0.5), int(h * 0.18)),
        (int(w * 0.5), int(h * 0.8)),
    ]
    for nx, ny in nodes:
        d.line((cx, cy, nx, ny), fill=pal["soft"], width=6)
    card(img, (cx - 92, cy - 92, 184, 184), pal, 92)
    d = ImageDraw.Draw(img)
    d.ellipse((cx - 46, cy - 46, cx + 46, cy + 46), fill=pal["coral"])
    d.ellipse((cx - 18, cy - 18, cx + 18, cy + 18), fill=pal["card"])
    for nx, ny in nodes:
        card(img, (nx - 46, ny - 34, 92, 68), pal, 22)
        d = ImageDraw.Draw(img)
        d.ellipse((nx - 22, ny - 12, nx + 2, ny + 12), fill=pal["peach"])
        pill(d, (nx + 10, ny - 6, nx + 32, ny + 6), pal["line"], 6)


def scene_commerce(img, pal):
    w, h = img.size
    card(img, (int(w * 0.1), int(h * 0.16), int(w * 0.56), int(h * 0.68)), pal, 36)
    x, y, cw = int(w * 0.1), int(h * 0.16), int(w * 0.56)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x, y, x + cw, y + 70), 36, fill=pal["coral"])
    d.rectangle((x, y + 36, x + cw, y + 70), fill=pal["coral"])
    colors = [pal["peach"], pal["soft"], pal["cream"], pal["coral"], pal["peach"], pal["soft"]]
    for i, col in enumerate(colors):
        coln, row = i % 3, i // 3
        px = x + 28 + coln * 150
        py = y + 84 + row * 150
        pill(d, (px, py, px + 128, py + 88), col, 22)
        pill(d, (px + 12, py + 100, px + 78, py + 112), pal["line"], 6)
    # bag
    card(img, (int(w * 0.72), int(h * 0.28), int(w * 0.18), int(h * 0.42)), pal, 32)
    d = ImageDraw.Draw(img)
    bx, by = int(w * 0.76), int(h * 0.4)
    d.rounded_rectangle((bx, by, bx + 90, by + 110), 22, fill=pal["coral"])
    d.arc((bx + 18, by - 28, bx + 72, by + 28), 200, 340, fill=pal["ink"], width=6)


def scene_mobile(img, pal):
    w, h = img.size
    phone(img, (int(w * 0.14), int(h * 0.1), int(w * 0.22), int(h * 0.72)), pal, warm=False)
    phone(img, (int(w * 0.4), int(h * 0.16), int(w * 0.2), int(h * 0.64)), pal, warm=True)
    phone(img, (int(w * 0.66), int(h * 0.1), int(w * 0.2), int(h * 0.7)), pal, warm=False)


def scene_cms(img, pal):
    w, h = img.size
    card(img, (int(w * 0.08), int(h * 0.14), int(w * 0.28), int(h * 0.7)), pal, 32)
    d = ImageDraw.Draw(img)
    for i in range(5):
        yy = int(h * 0.22) + i * 70
        d.ellipse((int(w * 0.12), yy, int(w * 0.12) + 22, yy + 22), fill=pal["peach"] if i == 0 else pal["soft"])
        pill(d, (int(w * 0.16), yy + 6, int(w * 0.3), yy + 18), pal["line"], 6)
    card(img, (int(w * 0.4), int(h * 0.14), int(w * 0.52), int(h * 0.7)), pal, 36)
    x, y = int(w * 0.4), int(h * 0.14)
    d = ImageDraw.Draw(img)
    pill(d, (x + 28, y + 28, x + int(w * 0.52) - 28, y + 78), pal["coral"], 18)
    landscape(img, (x + 28, y + 108, int(w * 0.22), int(h * 0.28)), pal)
    pill(d, (x + int(w * 0.28), y + 120, x + int(w * 0.48), y + 134), pal["line"], 7)
    pill(d, (x + int(w * 0.28), y + 150, x + int(w * 0.44), y + 162), pal["cream"], 6)
    pill(d, (x + 28, y + int(h * 0.5), x + int(w * 0.48), y + int(h * 0.5) + 12), pal["line"], 6)
    pill(d, (x + 28, y + int(h * 0.5) + 28, x + int(w * 0.4), y + int(h * 0.5) + 38), pal["cream"], 6)


def scene_systems(img, pal):
    w, h = img.size
    boxes = [
        (int(w * 0.08), int(h * 0.32), int(w * 0.22), int(h * 0.34)),
        (int(w * 0.39), int(h * 0.22), int(w * 0.24), int(h * 0.54)),
        (int(w * 0.72), int(h * 0.3), int(w * 0.2), int(h * 0.4)),
    ]
    d = ImageDraw.Draw(img)
    d.line((int(w * 0.3), int(h * 0.48), int(w * 0.39), int(h * 0.48)), fill=pal["coral"], width=6)
    d.line((int(w * 0.63), int(h * 0.48), int(w * 0.72), int(h * 0.48)), fill=pal["coral"], width=6)
    for box in boxes:
        card(img, box, pal, 30)
    d = ImageDraw.Draw(img)
    x, y, bw, bh = boxes[1]
    pill(d, (x + 24, y + 28, x + bw - 24, y + 70), pal["coral"], 16)
    for i in range(3):
        yy = y + 100 + i * 42
        d.ellipse((x + 28, yy, x + 46, yy + 18), fill=pal["peach"] if i != 1 else pal["soft"])
        pill(d, (x + 58, yy + 4, x + bw - 28, yy + 14), pal["line"], 5)
    x, y, bw, bh = boxes[0]
    pill(d, (x + 22, y + 28, x + 90, y + 42), pal["peach"], 7)
    pill(d, (x + 22, y + 62, x + bw - 22, y + 74), pal["line"], 6)
    pill(d, (x + 22, y + 92, x + bw - 50, y + 104), pal["cream"], 6)
    x, y, bw, bh = boxes[2]
    d.rounded_rectangle((x + 36, y + 36, x + bw - 36, y + bh - 36), 40, outline=pal["coral"], width=8)
    pill(d, (x + 48, y + bh // 2, x + bw - 48, y + bh // 2 + 12), pal["line"], 6)


def scene_hero_services(img, pal):
    scene_mobile(img, pal)


def scene_hero_about(img, pal):
    w, h = img.size
    card(img, (int(w * 0.34), int(h * 0.16), int(w * 0.32), int(h * 0.66)), pal, 40)
    d = ImageDraw.Draw(img)
    cx, cy = int(w * 0.5), int(h * 0.4)
    d.ellipse((cx - 54, cy - 54, cx + 54, cy + 54), fill=pal["coral"])
    pill(d, (int(w * 0.4), int(h * 0.58), int(w * 0.6), int(h * 0.58) + 14), pal["line"], 7)
    spots = [(0.08, 0.2), (0.74, 0.18), (0.08, 0.62), (0.76, 0.64)]
    for sx, sy in spots:
        card(img, (int(w * sx), int(h * sy), int(w * 0.16), int(h * 0.2)), pal, 24)
        d = ImageDraw.Draw(img)
        d.ellipse((int(w * sx) + 18, int(h * sy) + 22, int(w * sx) + 42, int(h * sy) + 46), fill=pal["peach"])
        pill(d, (int(w * sx) + 52, int(h * sy) + 28, int(w * sx) + int(w * 0.13), int(h * sy) + 40), pal["line"], 6)


def scene_stats(img, pal):
    chart_card(img, (int(img.size[0] * 0.1), int(img.size[1] * 0.16), int(img.size[0] * 0.8), int(img.size[1] * 0.66)), pal)


def scene_packages(img, pal):
    w, h = img.size
    specs = [(0.1, 0.24, 0.22, 0.5), (0.38, 0.12, 0.24, 0.64), (0.68, 0.24, 0.22, 0.5)]
    for i, (sx, sy, sw, sh) in enumerate(specs):
        card(img, (int(w * sx), int(h * sy), int(w * sw), int(h * sh)), pal, 32)
        d = ImageDraw.Draw(img)
        x, y = int(w * sx), int(h * sy)
        d.ellipse((x + 24, y + 24, x + 48, y + 48), fill=pal["coral"])
        pill(d, (x + 64, y + 32, x + int(w * sw) - 28, y + 44), pal["ink"], 6)
        landscape(img, (x + 24, y + 68, int(w * sw) - 48, int(h * sh * 0.34)), pal, warm=i == 1)
        d = ImageDraw.Draw(img)
        rows = 3 if i != 1 else 4
        base = y + 68 + int(h * sh * 0.34) + 18
        for n in range(rows):
            d.ellipse((x + 28, base + n * 26, x + 42, base + n * 26 + 14), fill=pal["peach"] if n == 0 else pal["soft"])
            pill(d, (x + 52, base + n * 26 + 3, x + int(w * sw) - 32, base + n * 26 + 12), pal["line"], 5)
        pill(d, (x + 24, y + int(h * sh) - 58, x + int(w * sw) - 24, y + int(h * sh) - 24), pal["coral"] if i == 1 else pal["soft"], 16)
        if i == 1:
            d.rounded_rectangle((x, y, x + int(w * sw), y + int(h * sh)), 32, outline=pal["coral"], width=5)


def scene_process(img, pal):
    w, h = img.size
    d = ImageDraw.Draw(img)
    y = int(h * 0.28)
    d.line((int(w * 0.1), y, int(w * 0.9), y), fill=pal["coral"], width=6)
    for i in range(6):
        x = int(w * 0.1) + i * int(w * 0.14)
        d.ellipse((x, y - 22, x + 44, y + 22), fill=pal["card"], outline=pal["coral"], width=5)
        d.ellipse((x + 12, y - 10, x + 32, y + 10), fill=pal["coral"])
        card(img, (x - 28, int(h * 0.42), int(w * 0.12), int(h * 0.38)), pal, 24)
        d = ImageDraw.Draw(img)
        pill(d, (x - 8, int(h * 0.5), x + int(w * 0.08), int(h * 0.5) + 12), pal["line"], 6)
        pill(d, (x - 8, int(h * 0.5) + 28, x + int(w * 0.06), int(h * 0.5) + 38), pal["cream"], 5)


def scene_faq(img, pal):
    w, h = img.size
    card(img, (int(w * 0.08), int(h * 0.16), int(w * 0.3), int(h * 0.66)), pal, 36)
    d = ImageDraw.Draw(img)
    cx, cy = int(w * 0.23), int(h * 0.4)
    d.ellipse((cx - 48, cy - 48, cx + 48, cy + 48), fill=pal["coral"])
    # question mark drawn as shapes, not text
    d.arc((cx - 18, cy - 28, cx + 18, cy + 4), 200, 80, fill=pal["card"], width=8)
    d.ellipse((cx - 6, cy + 18, cx + 6, cy + 30), fill=pal["card"])
    for i, top in enumerate((0.18, 0.42, 0.66)):
        card(img, (int(w * 0.44), int(h * top), int(w * 0.46), int(h * 0.18)), pal, 24, pal["card2"] if i == 1 else pal["card"])
        d = ImageDraw.Draw(img)
        d.ellipse((int(w * 0.47), int(h * top) + 28, int(w * 0.47) + 22, int(h * top) + 50), fill=pal["peach"] if i < 2 else pal["soft"])
        pill(d, (int(w * 0.52), int(h * top) + 34, int(w * 0.82), int(h * top) + 46), pal["line"], 6)


def scene_cta(img, pal):
    w, h = img.size
    card(img, (int(w * 0.1), int(h * 0.16), int(w * 0.48), int(h * 0.66)), pal, 36)
    d = ImageDraw.Draw(img)
    x, y = int(w * 0.1), int(h * 0.16)
    for i in range(3):
        pill(d, (x + 36, y + 48 + i * 70, x + int(w * 0.4), y + 92 + i * 70), pal["card2"], 16)
    pill(d, (x + int(w * 0.22), y + int(h * 0.48), x + int(w * 0.4), y + int(h * 0.48) + 46), pal["coral"], 16)
    card(img, (int(w * 0.64), int(h * 0.22), int(w * 0.26), int(h * 0.54)), pal, 32)
    d = ImageDraw.Draw(img)
    d.ellipse((int(w * 0.73), int(h * 0.3), int(w * 0.73) + 64, int(h * 0.3) + 64), fill=pal["coral"])
    pill(d, (int(w * 0.7), int(h * 0.5), int(w * 0.84), int(h * 0.5) + 12), pal["line"], 6)
    pill(d, (int(w * 0.7), int(h * 0.6), int(w * 0.84), int(h * 0.6) + 40), pal["coral"], 16)


def scene_values(img, pal):
    w, h = img.size
    for i in range(6):
        col, row = i % 3, i // 3
        x = int(w * 0.07) + col * int(w * 0.31)
        y = int(h * 0.12) + row * int(h * 0.42)
        card(img, (x, y, int(w * 0.28), int(h * 0.34)), pal, 28)
        d = ImageDraw.Draw(img)
        d.rounded_rectangle((x + 22, y + 22, x + 86, y + 86), 18, fill=pal["card2"])
        d.ellipse((x + 40, y + 40, x + 68, y + 68), fill=pal["coral"] if i % 2 == 0 else pal["peach"])
        pill(d, (x + 104, y + 36, x + int(w * 0.24), y + 48), pal["line"], 6)
        pill(d, (x + 104, y + 62, x + int(w * 0.22), y + 72), pal["cream"], 5)


def decorate(img, pal):
    d = ImageDraw.Draw(img)
    w, h = img.size
    dots(d, int(w * 0.06), int(h * 0.08), pal)
    dots(d, int(w * 0.88), int(h * 0.08), pal, cols=3, rows=3)
    d.ellipse((int(w * 0.9), int(h * 0.12), int(w * 0.9) + 18, int(h * 0.12) + 18), fill=pal["peach"])
    d.ellipse((int(w * 0.08), int(h * 0.18), int(w * 0.08) + 12, int(h * 0.18) + 12), fill=pal["soft"])
    waves(img, pal)


SCENES = {
    "service-saas": (scene_saas, 1400, 900),
    "service-ai": (scene_ai, 1400, 900),
    "service-commerce": (scene_commerce, 1400, 900),
    "service-mobile": (scene_mobile, 1400, 900),
    "service-cms": (scene_cms, 1400, 900),
    "service-api": (scene_systems, 1400, 900),
    "services-hero": (scene_hero_services, 1600, 900),
    "services-tech": (scene_values, 1600, 900),
    "services-process": (scene_process, 1600, 900),
    "services-faq": (scene_faq, 1600, 900),
    "services-cta": (scene_cta, 1600, 900),
    "about-hero": (scene_hero_about, 1600, 900),
    "about-stats": (scene_stats, 1600, 900),
    "about-mission": (scene_hero_about, 1600, 900),
    "about-values": (scene_values, 1600, 900),
    "about-process": (scene_process, 1600, 900),
    "about-cta": (scene_cta, 1600, 900),
    "packages-hero": (scene_packages, 1600, 900),
    "packages-cta": (scene_cta, 1600, 900),
}


def render(name: str, dark: bool) -> Path:
    draw, w, h = SCENES[name]
    img = canvas(w, h, dark)
    pal = palette(dark)
    decorate(img, pal)
    draw(img, pal)
    out = OUT / f"{name}-{'dark' if dark else 'light'}.png"
    img.convert("RGB").save(out, "PNG", optimize=True)
    return out


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name in SCENES:
        for dark in (False, True):
            print(render(name, dark))


if __name__ == "__main__":
    main()
