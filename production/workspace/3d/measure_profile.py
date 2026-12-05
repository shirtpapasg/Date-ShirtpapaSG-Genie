# Measure the front (face) profile, eye and nose of a side-view painting facing right, in model units.
# Usage: python3 measure_profile.py painting.jpg height_units_without_ears body_centre_px
import sys, numpy as np
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB'); a = np.array(im).astype(int)
mask = Image.fromarray(((a.min(axis=2) < 232)*255).astype('uint8'))
solid = np.array(mask.filter(ImageFilter.MinFilter(11)).filter(ImageFilter.MaxFilter(11))) > 0
ink = Image.fromarray(((a.sum(axis=2) < 360)*255).astype('uint8'))
line = np.array(ink.filter(ImageFilter.MinFilter(5))) > 0      # the thick dark outline only: thin whiskers are eroded away
rows = np.where(solid.any(axis=1))[0]; ground = rows.max()
dark = (a.sum(axis=2) < 200)                                                                          # the eye: biggest very dark blob on the head
ys, xs = np.where(dark & (np.arange(a.shape[0])[:, None] > 250) & (np.arange(a.shape[0])[:, None] < 450) & (np.arange(a.shape[1])[None, :] > 700) & (np.arange(a.shape[1])[None, :] < 880))
pink = (a[..., 0] > 200) & (a[..., 1] < 190) & (a[..., 2] > 150) & (a[..., 0] - a[..., 1] > 35) & (np.arange(a.shape[1])[None, :] > 880)
py_, px_ = np.where(pink)
top = int(sys.argv[4]) if len(sys.argv) > 4 else rows.min(); H = float(sys.argv[2]); cx = float(sys.argv[3]); k = (ground - top)/H
print('ground row', ground, 'head-top row', top, 'px per unit', round(k, 1))
print('EYE centre y,z', round(-(xs.mean() - cx)/k, 3), round((ground - ys.mean())/k, 3), 'radius', round((len(xs)/np.pi)**0.5/k, 3))
print('NOSE y,z', round(-(px_.mean() - cx)/k, 3), round((ground - py_.mean())/k, 3))
prof = []
for z in np.arange(1.00, H + 0.001, 0.04):
    r = int(round(ground - z*k)); xs_ = np.where(line[r-1:r+2].any(axis=0))[0]
    if len(xs_): prof.append((round(float(z), 2), round(float(-(xs_.max() - cx)/k), 3)))
print('PROFILE', prof)
