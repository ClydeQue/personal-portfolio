"""Turns a photo into the ink and white dots of the Home portrait.

Needs numpy, scipy and pillow, plus mask.png and face.json from landmarks.swift.
Usage: python3 scripts/portrait/stipple.py public/images/profme.png <folder> src/components/portrait/portraitPoints.js
"""
import base64
import json
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as blur
from scipy.spatial import cKDTree

photo, folder, output = sys.argv[1:4]
INK, WHITE = 8600, 6400
LEFT, TOP, RIGHT, BOTTOM = 150, 138, 940, 1010
rng = np.random.default_rng(7)

crop = (slice(TOP, BOTTOM), slice(LEFT, RIGHT))
rgb = np.asarray(Image.open(photo).convert("RGB")).astype(float)[crop] / 255
person = np.asarray(Image.open(f"{folder}/mask.png").convert("L"))[crop] > 127
face = json.load(open(f"{folder}/face.json"))
marks = {name: np.array(points) - [LEFT, TOP] for name, points in face["landmarks"].items()}
height, width = person.shape
yy, xx = np.mgrid[0:height, 0:width].astype(float)
fx, fy = face["box"][0] - LEFT + face["box"][2] / 2, face["box"][1] - TOP + face["box"][3] / 2

# Tone: perceptual lightness, with local contrast raised around the face so the eyes and mouth stay readable.
linear = np.where(rgb <= .04045, rgb / 12.92, ((rgb + .055) / 1.055) ** 2.4) @ [.2126, .7152, .0722]
light = np.where(linear > .008856, 1.16 * np.cbrt(linear) - .16, 9.033 * linear)
near = np.exp(-(((xx - fx) / 150) ** 4 + ((yy - fy) / 190) ** 4))
coarse, fine = light - blur(light, 14), light - blur(light, 3)
tone = light + near * (.55 * coarse + .9 * fine) + (1 - near) * (.8 * coarse + .5 * fine)
MID = .6
ink = np.clip(np.clip((MID - tone) / MID, 0, 1) ** 1.25 * person, 0, .92)
white = np.clip(np.clip((tone - MID) / (1 - MID), 0, 1) ** 1.05 * person, 0, .8)


def stipple(density, count):
    """Weighted Voronoi stippling: dots drift to the centre of the tone they cover."""
    density = blur(density, .6) + 1e-9
    flat = density.ravel()
    start = rng.choice(flat.size, count, p=flat / flat.sum(), replace=False)
    dots = np.c_[start % width, start // width] + rng.random((count, 2))
    kept = np.flatnonzero(flat > flat.max() * .004)
    pixels, weight = np.c_[kept % width, kept // width] + .5, flat[kept]
    for _ in range(24):
        owner = cKDTree(dots).query(pixels, workers=-1)[1]
        total = np.bincount(owner, weight, count)
        filled = total > 0
        moved = np.c_[np.bincount(owner, weight * pixels[:, 0], count), np.bincount(owner, weight * pixels[:, 1], count)]
        dots[filled] = moved[filled] / total[filled, None]
    return dots, sample(density, dots) / density.max()


def sample(field, dots):
    return field[np.clip(dots[:, 1].astype(int), 0, height - 1), np.clip(dots[:, 0].astype(int), 0, width - 1)]


def bump(centre, spread, lift):
    return lift * np.exp(-(((xx - centre[0]) / spread[0]) ** 2 + ((yy - centre[1]) / spread[1]) ** 2) / 2)


def dome(centre, radius, lift):
    return lift * np.sqrt(np.clip(1 - ((xx - centre[0]) / radius[0]) ** 2 - ((yy - centre[1]) / radius[1]) ** 2, 0, 1))


# Depth: a dome for the skull, raised or set back at the detected features, blended into the neck and chest.
middle = (fx + 4, fy - 32)
centre = {name: points.mean(0) for name, points in marks.items()}
bridge, tip, chin = marks["noseCrest"][0], marks["nose"][3], marks["median"][-1]
head = dome(middle, (152, 222), 165)
for step in np.linspace(0, 1, 6):
    head += bump(bridge + (tip - bridge) * step, (13 + 7 * step, 13), 5 + 13 * step)
for side in ("left", "right"):
    head += bump(centre[f"{side}Pupil"], (27, 15), -13) + bump(centre[f"{side}Brow"], (36, 11), 7)
head += bump(centre["outerLips"], (32, 12), 11) + bump(chin - [0, 16], (34, 20), 13)
wide = 1e6
neck, chest = dome((middle[0], 0), (98, wide), 52) - 6, dome((middle[0], 0), (380, wide), 120) - 34
below = 1 / (1 + np.exp(-(yy - chin[1] - 2) / 9))
lower = 1 / (1 + np.exp(-(yy - chin[1] - 96) / 16))
depth = blur(head * (1 - below) + (neck * (1 - lower) + chest * lower) * below, 2)


def hilbert(x, y, order=10):
    index = np.zeros(len(x), int)
    for power in range(order - 1, -1, -1):
        s = 1 << power
        rx, ry = (x & s) > 0, (y & s) > 0
        index += s * s * ((3 * rx) ^ ry)
        flip = ~ry & rx
        x, y = np.where(flip, 1023 - x, x), np.where(flip, 1023 - y, y)
        x, y = np.where(~ry, y, x), np.where(~ry, x, y)
    return index


def varint(values):
    out = bytearray()
    for value in np.diff(values, prepend=0).tolist():
        value = value * 2 if value >= 0 else -value * 2 - 1
        while value > 127:
            out.append(value & 127 | 128)
            value >>= 7
        out.append(value)
    return out


# Neighbouring dots sit next to each other in the file: it compresses better and the dots travel in streams.
data = bytearray()
for density, count, small, large in ((ink, INK, .78, 1.75), (white, WHITE, .8, 1.6)):
    dots, level = stipple(density, count)
    order = np.argsort(hilbert(dots[:, 0].astype(int), dots[:, 1].astype(int)))
    dots, level = dots[order], level[order]
    radius = small + (large - small) * np.sqrt(level)
    for column in (dots[:, 0] * 2, dots[:, 1] * 2, sample(depth, dots) / 2, radius * 8):
        data += varint(np.round(column).astype(int))

with open(output, "w") as module:
    module.write("// Generated by scripts/portrait/stipple.py from public/images/profme.png. Do not edit by hand.\n")
    module.write(f"export const portraitSize = [{width}, {height}]\nexport const portraitCounts = [{INK}, {WHITE}]\n")
    module.write(f"export const portraitData = '{base64.b64encode(data).decode()}'\n")
print(f"{INK + WHITE} dots, {len(data) // 1024} KB")
