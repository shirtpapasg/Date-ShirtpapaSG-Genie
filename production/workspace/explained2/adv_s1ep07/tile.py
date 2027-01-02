#!/usr/bin/env python3
"""tile.py <out.jpg> <cols> <files...>: tile stills into one sheet 1920 wide, each labelled with its file name."""
import sys, os
from PIL import Image, ImageDraw
out, cols, fs = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
W = 1920 // cols; H = W * 9 // 16; im = Image.new("RGB", (W * cols, H * ((len(fs) + cols - 1) // cols)))
for k, f in enumerate(fs):
    t = Image.open(f).resize((W, H)); d = ImageDraw.Draw(t); n = os.path.basename(f)[:-4]; d.rectangle([0, 0, 8 * len(n) + 8, 20], fill="black"); d.text((4, 4), n, fill="yellow")
    im.paste(t, ((k % cols) * W, (k // cols) * H))
im.save(out, quality=82)
