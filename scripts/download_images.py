#!/usr/bin/env python3
"""
Download local product images for the storefront.

Usage:
  python scripts/download_images.py

This script parses `src/data/products.jsx` for product ids and main `image` URLs,
extracts the Unsplash photo id, and downloads three size variants into
`public/images/product-<id>-<n>.jpg` so the app can use local images.

If an image can't be downloaded, the script prints a warning and continues.
"""
from pathlib import Path
import re
import sys
try:
    import requests
except Exception:
    requests = None
    import urllib.request

ROOT = Path(__file__).resolve().parents[1]
PRODUCTS = ROOT / 'src' / 'data' / 'products.jsx'
OUT_DIR = ROOT / 'public' / 'images'
OUT_DIR.mkdir(parents=True, exist_ok=True)

text = PRODUCTS.read_text(encoding='utf-8')
# match product blocks: id: <num>, ... image: '<url>',
pattern = re.compile(r"id:\s*(\d+),[\s\S]*?image:\s*'([^']+)'", re.MULTILINE)
matches = pattern.findall(text)
if not matches:
    print('No products found in', PRODUCTS)
    sys.exit(1)

print(f'Found {len(matches)} products; downloading images to {OUT_DIR}')

def download(url, out_path):
    try:
        if requests:
            r = requests.get(url, timeout=20)
            r.raise_for_status()
            out_path.write_bytes(r.content)
        else:
            urllib.request.urlretrieve(url, out_path)
        print('Downloaded', out_path.name)
        return True
    except Exception as e:
        print('Failed', out_path.name, '-', e)
        return False

for pid, img in matches:
    # try to extract photo-<id>... segment from Unsplash URL
    m = re.search(r"images\.unsplash\.com/(photo-[^?&/]+)", img)
    if not m:
        print('Skipping product', pid, '- image URL not Unsplash:', img)
        continue
    photo_id = m.group(1)
    # download 3 variants (large, medium, thumb) by width
    widths = [1200, 800, 400]
    for i, w in enumerate(widths, start=1):
        src_url = f'https://images.unsplash.com/{photo_id}?auto=format&fit=crop&w={w}&q=80'
        out_file = OUT_DIR / f'product-{pid}-{i}.jpg'
        if out_file.exists():
            print('Exists', out_file.name)
            continue
        ok = download(src_url, out_file)
        if not ok:
            # try the original product image URL as a fallback
            print('Attempting fallback to original image for', out_file.name)
            fallback_ok = download(img, out_file)
            if not fallback_ok:
                print('Fallback also failed for', out_file.name)

print('Done. If downloads failed, run the script again or add images manually.')
