"""Make the square WebP copies of the species illustrations the pages load.

Usage: python3 scripts/illustrations-webp.py PNG_DIR OUT_DIR

PNG_DIR holds the plates as uploaded to the R2 bucket (<taxon id>.png,
1752 x 2336). Each is cut above its lettered name (rows 40 to 2040; the
tallest plant ends at 1949 and the lettering starts at 2093 or below),
padded either side to a square with the paper's colour, scaled to 1200 px
and written to OUT_DIR/<taxon id>.webp, for uploading to webp/ in the same
bucket. See scripts/lib/illustrations.mjs.
"""
import glob
import os
import sys
from concurrent.futures import ProcessPoolExecutor

from PIL import Image

PAPER = (247, 244, 236)  # the plates' background, #f7f4ec
TOP, BOTTOM = 40, 2040
SIZE = 1200


def convert(args):
    src, out = args
    im = Image.open(src).convert('RGB')
    if im.size != (1752, 2336):
        raise SystemExit(f'{src}: expected 1752 x 2336, got {im.size}')
    art = im.crop((0, TOP, im.width, BOTTOM))
    side = BOTTOM - TOP
    square = Image.new('RGB', (side, side), PAPER)
    square.paste(art, ((side - im.width) // 2, 0))
    square = square.resize((SIZE, SIZE), Image.LANCZOS)
    dest = os.path.join(out, os.path.basename(src)[:-4] + '.webp')
    square.save(dest, 'WEBP', quality=80, method=6)
    return os.path.getsize(dest)


if __name__ == '__main__':
    src_dir, out_dir = sys.argv[1], sys.argv[2]
    os.makedirs(out_dir, exist_ok=True)
    files = sorted(glob.glob(os.path.join(src_dir, '*.png')))
    with ProcessPoolExecutor() as pool:
        sizes = list(pool.map(convert, [(f, out_dir) for f in files]))
    print(f'{len(sizes)} written, {sum(sizes) / 1e6:.1f} MB')
