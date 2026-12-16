"""Subset the source fonts to Hebrew + basic Latin and clamp the weight axis.

Run once after replacing a file in fonts-src/ (npm run fonts). Output goes to
public/fonts/. When licensed faces arrive, add them here and change the family
names in src/styles/tokens.css — nothing else references them.
"""
import pathlib
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "fonts-src"
OUT = ROOT / "public" / "fonts"
OUT.mkdir(parents=True, exist_ok=True)

UNICODES = (
    "U+0020-007E,"          # basic Latin
    "U+00A0,U+00D7,"        # nbsp, multiplication sign
    "U+0591-05F4,"          # Hebrew block (incl. maqaf ־, geresh, gershayim)
    "U+FB1D-FB4F,"          # Hebrew presentation forms
    "U+200E-200F,"          # LRM / RLM
    "U+2010-2014,U+2018-201E,U+2026,"  # dashes, quotes, ellipsis
    "U+20AA"                # ₪
)

JOBS = [
    ("Anomalia-Regular.otf", "anomalia.woff2", None),  # licensed (AAA); source not committed
    ("Assistant.ttf", "assistant.woff2", {"wght": (400, 600)}),
]

for src, dst, axes in JOBS:
    font = TTFont(SRC / src, lazy=False)
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=subset.parse_unicodes(UNICODES))
    sub.subset(font)
    # Clamp the weight axis after subsetting (doing it first trips a
    # fontTools edge case on empty glyphs in Assistant).
    if axes:
        font = instancer.instantiateVariableFont(font, axes)
    font.flavor = "woff2"
    font.save(OUT / dst)
    print(f"{dst}: {(OUT / dst).stat().st_size / 1024:.1f} KB")
