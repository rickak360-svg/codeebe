"""Rewrite hardcoded hex colour utilities into theme variables (light + dark).

Usage: python apps/web/scripts/tokenize-colors.py
"""

import re
from pathlib import Path

SRC = Path(__file__).resolve().parents[1] / "src"

HEX_TO_TOKEN = {
    "1f1914": "c-ink",
    "2a221c": "c-line",
    "3f3832": "c-ink-3",
    "4f453e": "c-ink-4",
    "5c534c": "c-ink-5",
    "6d6158": "c-ink-6",
    "7a6c63": "c-ink-7",
    "8a7a70": "c-ink-8",
    "a09086": "c-ink-9",
    "c2551a": "c-accent-ink",
    "8a4b22": "c-pill-ink",
    "fffdfb": "c-surface",
    "f6f1ea": "c-bg",
    "f3eee6": "c-surface-2",
    "efe7dc": "c-surface-3",
    "faf6f0": "c-surface-4",
    "fffaf4": "c-surface-5",
    "f8efe6": "c-surface-img",
    "fff1e4": "c-tint",
    "fff4ea": "c-tint-2",
    "e4d9cc": "c-line-solid",
    "e9dccf": "c-line-soft",
    "fde9d9": "c-card-tint-1",
    "f6ece2": "c-card-tint-2",
    "fbe3d3": "c-card-tint-3",
    "f3ebe1": "c-card-tint-4",
    "f6e4d4": "c-glow-1",
    "f3e2d2": "c-glow-2",
    "f3e8dc": "c-glow-3",
}

PREFIXES = "bg|text|border|from|via|to|ring|fill|stroke|divide|placeholder|outline|decoration"
HEX_RE = re.compile(rf"(?<![\w-])({PREFIXES})-\[#([0-9a-fA-F]{{6}})\]")
BTN_RE = re.compile(r"(?<![\w-])bg-\[#1f1914\]")
WHITE_RE = re.compile(r"(?<![\w-])bg-white(?=/\d|[\s\"'`}])")


RGB_TO_TOKEN = {
    "255,253,251": "c-surface",
    "42,34,28": "c-line",
    "250,246,240": "c-surface-4",
    "239,231,220": "c-surface-3",
    "255,250,244": "c-surface-5",
    "246,241,234": "c-bg",
    "31,25,20": "c-ink",
}

# Inline-style rgba() only: Tailwind arbitrary values are preceded by "_", "[" or ",".
RGBA_RE = re.compile(r"(?<![_\[,\w])rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([0-9.]+)\s*\)")
QUOTED_HEX_RE = re.compile(r"([\"'])#([0-9a-fA-F]{6})\1")


def convert(text: str) -> str:
    text = BTN_RE.sub("bg-(--c-btn)", text)
    text = WHITE_RE.sub("bg-(--c-card)", text)

    def repl(m: re.Match) -> str:
        token = HEX_TO_TOKEN.get(m.group(2).lower())
        return f"{m.group(1)}-(--{token})" if token else m.group(0)

    def rgba_repl(m: re.Match) -> str:
        token = RGB_TO_TOKEN.get(f"{m.group(1)},{m.group(2)},{m.group(3)}")
        if not token:
            return m.group(0)
        pct = round(float(m.group(4)) * 100, 2)
        return f"color-mix(in srgb, var(--{token}) {pct:g}%, transparent)"

    def hex_repl(m: re.Match) -> str:
        token = HEX_TO_TOKEN.get(m.group(2).lower())
        return f"{m.group(1)}var(--{token}){m.group(1)}" if token else m.group(0)

    text = RGBA_RE.sub(rgba_repl, text)
    text = QUOTED_HEX_RE.sub(hex_repl, text)
    return HEX_RE.sub(repl, text)


def main() -> None:
    changed = 0
    for path in SRC.rglob("*.ts*"):
        original = path.read_text(encoding="utf-8", newline="")
        updated = convert(original)
        if updated != original:
            path.write_text(updated, encoding="utf-8", newline="")
            changed += 1
    print("files changed:", changed)


if __name__ == "__main__":
    main()
