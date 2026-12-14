"""Copies /assets/ai/*.jpg|png|webp into demo-v2/img/ai as webp (max 1800 px wide) and writes manifest.json.
Names: hero people-1 people-2 people-3 people-4 group sauna bar party night-city (see IMAGE_PROMPTS.md).
Run: python3 assets/sync_ai.py   (the page picks the files up by filename, no HTML change needed)"""
import os, json, glob
from PIL import Image
root = os.path.dirname(os.path.abspath(__file__)); src = os.path.join(root, 'ai'); dst = os.path.join(root, '..', 'demo-v2', 'img', 'ai')
os.makedirs(dst, exist_ok=True); names = []
for f in sorted(glob.glob(os.path.join(src, '*'))):
    base, ext = os.path.splitext(os.path.basename(f))
    if ext.lower() not in ('.jpg', '.jpeg', '.png', '.webp'): continue
    im = Image.open(f).convert('RGB')
    if im.width > 1800: im = im.resize((1800, round(im.height * 1800 / im.width)), Image.LANCZOS)
    im.save(os.path.join(dst, base + '.webp'), quality=82, method=6); names.append(base); print('ok', base, im.size)
json.dump({'files': names}, open(os.path.join(dst, 'manifest.json'), 'w'))
print('manifest:', names)
