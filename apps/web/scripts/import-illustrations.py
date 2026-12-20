"""Import generated 3D illustrations into public/sections as light + dark PNGs.

Usage: python apps/web/scripts/import-illustrations.py <assets-dir>
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parents[1] / "public" / "sections"
SIZE = (1600, 900)

SOURCES = {
    "service-saas": "gen-service-saas",
    "service-ai": "gen-service-ai",
    "service-commerce": "gen-service-commerce",
    "service-mobile": "gen-service-mobile",
    "service-cms": "gen-service-cms",
    "service-api": "gen-service-api",
    "home-look": "gen-home-look",
    "home-grow": "gen-home-grow",
    "home-process": "gen-home-process",
    "home-shape": "gen-home-shape",
    "home-contact": "gen-home-contact",
    "home-hero": "home-test",
    "services-hero": "gen-services-hero",
    "services-tech": "gen-home-look",
    "services-process": "gen-home-process",
    "services-faq": "gen-services-faq",
    "services-cta": "gen-home-contact",
    "about-hero": "gen-about-hero",
    "about-stats": "gen-home-grow",
    "about-mission": "gen-about-mission",
    "about-values": "gen-about-values",
    "about-process": "gen-home-shape",
    "about-cta": "gen-home-contact",
    "packages-hero": "gen-packages-hero",
    "packages-cta": "gen-packages-cta",
}


def to_dark(img: Image.Image) -> Image.Image:
    a = np.asarray(img).astype(np.float32) / 255.0
    lum = a.mean(axis=2, keepdims=True)
    sat = a.max(axis=2, keepdims=True) - a.min(axis=2, keepdims=True)
    # Cream backdrop and white clay (bright, low saturation) are remapped to a warm
    # near-black ramp that keeps their relative shading; saturated orange subjects
    # keep their colour, slightly dimmed.
    neutral = np.clip(1.0 - (sat - 0.2) * 6.0, 0.0, 1.0) * np.clip((lum - 0.5) * 3.0, 0.0, 1.0)
    mask = Image.fromarray((neutral[..., 0] * 255).astype(np.uint8), "L").filter(ImageFilter.GaussianBlur(5))
    neutral = (np.asarray(mask).astype(np.float32) / 255.0)[..., None]
    warm = np.array([1.0, 0.8, 0.68])
    base = (0.05 + np.clip(lum - 0.62, 0, 1) * 0.42) * warm
    subject = a * 0.86
    out = base * neutral + subject * (1 - neutral)
    out = np.clip(out, 0, 1)
    return Image.fromarray((out * 255).astype(np.uint8))


def main(assets: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, src in SOURCES.items():
        path = next(assets.glob(f"{src}.*"))
        img = Image.open(path).convert("RGB").resize(SIZE, Image.LANCZOS)
        img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45, threshold=2))
        img.save(OUT / f"{name}-light.webp", "WEBP", quality=82, method=5)

        dark_src = "dark-home-hero" if src == "home-test" else src.replace("gen-", "dark-", 1)
        dark_path = next(assets.glob(f"{dark_src}.*"), None)
        if dark_path:
            dark = Image.open(dark_path).convert("RGB").resize(SIZE, Image.LANCZOS)
            dark = dark.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45, threshold=2))
        else:
            dark = to_dark(img)
        dark.save(OUT / f"{name}-dark.webp", "WEBP", quality=82, method=5)
        print("wrote", name)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
