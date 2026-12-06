#!/usr/bin/env python3
"""Ikoner för Diagramläsaren: tre staplar i ett diagram, den mellersta gul. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BG = (42, 111, 127)
PAPER = (251, 247, 239)
GUL = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    bas = S * 0.78
    bredd = S * 0.16
    staplar = [(0.22, 0.34, PAPER), (0.5, 0.62, GUL), (0.78, 0.47, PAPER)]
    for cx, hojd, col in staplar:
        d.rounded_rectangle([S * cx - bredd / 2, bas - S * hojd,
                             S * cx + bredd / 2, bas],
                            radius=S * 0.04, fill=col)
    if not maskable:
        d.rounded_rectangle([S * 0.30, S * 0.06, S * 0.70, S * 0.12],
                            radius=S * 0.02, fill=PAPER)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    full = Image.new("RGB", (512, 512), BG)
    inner = draw(410, maskable=True)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
