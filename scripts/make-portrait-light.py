#!/usr/bin/env python3
"""Light-theme variant of the ASCII portrait (src/assets/portrait-light.png).

The dark portrait is light glyphs on a dark page: glyph density follows
brightness and faint ruled lines fill the background. On a light page that
reads as a pale ghost on lined paper. This script keeps the same glyphs, but
removes the background lines (everything outside a soft head-and-shoulders
mask) and strengthens the ink so it reads as dark text art on white.

Needs: pip install pillow numpy
Usage: python scripts/make-portrait-light.py
"""
from PIL import Image, ImageFilter
import numpy as np

SRC, DST = "src/assets/portrait.png", "src/assets/portrait-light.png"
alpha = np.array(Image.open(SRC).convert("RGBA"))[..., 3].astype(float) / 255


def blur(a, sigma):
    img = Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"))
    return np.array(img.filter(ImageFilter.GaussianBlur(sigma))).astype(float) / 255


figure = blur((blur(alpha, 7) > 0.19).astype(float), 3)  # soft silhouette
ink = np.clip(alpha**0.85 * 1.4, 0, 1) * figure
out = np.zeros(alpha.shape + (4,), dtype="uint8")
out[..., :3] = 255
out[..., 3] = (ink * 255).astype("uint8")
Image.fromarray(out, "RGBA").save(DST, optimize=True)
print("wrote", DST)
