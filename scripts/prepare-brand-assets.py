"""Create web-sized exports from the three supplied originals. No artwork is redrawn.

Run with PyMuPDF and Pillow installed in your Python environment.
"""
from pathlib import Path

import pymupdf
from PIL import Image, ImageChops


ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "public" / "logo"
OUTPUT.mkdir(parents=True, exist_ok=True)


def trim_white_margin(image: Image.Image) -> Image.Image:
    rgb = image.convert("RGB")
    difference = ImageChops.difference(rgb, Image.new("RGB", rgb.size, "white"))
    mask = difference.convert("L").point(lambda value: 255 if value > 12 else 0)
    bounds = mask.getbbox()
    if bounds is None:
        raise ValueError("The supplied artwork has no visible content")
    left, top, right, bottom = bounds
    return rgb.crop((max(0, left - 4), max(0, top - 4), min(rgb.width, right + 4), min(rgb.height, bottom + 4)))


with pymupdf.open(ROOT / "SE_logo_redesigned_high_quality.pdf") as document:
    page = document[0]
    pixmap = page.get_pixmap(matrix=pymupdf.Matrix(3, 3), alpha=False)
    selvam = trim_white_margin(Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples))
    selvam.thumbnail((480, 560), Image.Resampling.LANCZOS)
    selvam.save(OUTPUT / "selvam-logo.webp", "WEBP", lossless=True)

with Image.open(ROOT / "Logo_of_the_Carrier_Corporation.svg.webp") as image:
    carrier = image.convert("RGBA")
    carrier.thumbnail((480, 240), Image.Resampling.LANCZOS)
    carrier.save(OUTPUT / "carrier-logo.webp", "WEBP", lossless=True)

with Image.open(ROOT / "lg logo.png") as image:
    lg = trim_white_margin(image)
    lg.thumbnail((300, 180), Image.Resampling.LANCZOS)
    lg.save(OUTPUT / "lg-logo.webp", "WEBP", lossless=True)

favicon = Image.new("RGB", (64, 64), "white")
mark = selvam.copy()
mark.thumbnail((54, 54), Image.Resampling.LANCZOS)
favicon.paste(mark, ((64 - mark.width) // 2, (64 - mark.height) // 2))
favicon.save(ROOT / "public" / "favicon.png")

for name, image in [("Selvam", selvam), ("Carrier", carrier), ("LG", lg)]:
    print(f"{name}: {image.width} x {image.height}, original colours and aspect ratio preserved")
