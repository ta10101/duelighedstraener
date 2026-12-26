# Tegner appens ikoner: python src/ikon.py
from PIL import Image, ImageDraw
from pathlib import Path
ud = Path(__file__).resolve().parent.parent / 'docs'
def tegn(px):
    n = 1024; b = Image.new('RGB', (n, n), '#d6ebf3'); d = ImageDraw.Draw(b)
    d.rectangle((0, 690, n, n), fill='#8fc3d6')
    d.line((0, 690, n, 690), fill='#14283c', width=12)
    d.polygon([(500, 190), (500, 610), (262, 610)], fill='#ffffff', outline='#14283c', width=14)
    d.polygon([(530, 150), (530, 610), (786, 610)], fill='#a81e6f', outline='#14283c', width=14)
    d.line((515, 130, 515, 660), fill='#14283c', width=20)
    d.polygon([(226, 650), (812, 650), (722, 778), (318, 778)], fill='#ffffff', outline='#14283c', width=16)
    return b.resize((px, px), Image.LANCZOS)
for navn, px in (('ikon-180', 180), ('ikon-192', 192), ('ikon-512', 512)): tegn(px).save(ud / f'{navn}.png', optimize=True)
