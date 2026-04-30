#!/usr/bin/env python3
"""Build SEO-slideshow.pptx from screenshots/*.png at 16:9 1920x1080."""
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Emu

ROOT = Path(__file__).resolve().parent.parent
SHOTS_DIR = ROOT / "slideshow" / "screenshots"
OUT_PATH = ROOT / "slideshow" / "SEO-slideshow.pptx"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

blank_layout = prs.slide_layouts[6]

images = sorted(SHOTS_DIR.glob("*.png"))
if not images:
    raise SystemExit(f"No PNGs found in {SHOTS_DIR}")

for img in images:
    slide = prs.slides.add_slide(blank_layout)
    slide.shapes.add_picture(
        str(img),
        Emu(0),
        Emu(0),
        width=prs.slide_width,
        height=prs.slide_height,
    )
    print(f"+ {img.name}")

prs.save(OUT_PATH)
print(f"\nSaved: {OUT_PATH}")
print(f"Slides: {len(images)}")
