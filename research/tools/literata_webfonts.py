"""Instances Literata for the manual's serif specimen (D-029 proposal).

Text design: optical size fixed at 12, weights 400-700 (never Light), Latin subset.
Display sample: optical size 72, weight 400, only the glyphs of the comparison word.
Usage: python -I make_literata.py <literata-dir> <out-dir>
"""
import io
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

LATIN = (list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) +
         [0x131, 0x152, 0x153, 0x160, 0x161, 0x178, 0x17D, 0x17E, 0x2C6, 0x2DC, 0x1E9E,
          0x2010, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E,
          0x2022, 0x2026, 0x2030, 0x2039, 0x203A, 0x20AC, 0x2122, 0x2212])

def make(src: Path, out: Path, axes: dict, unicodes=None, text=None) -> None:
    instance = instancer.instantiateVariableFont(TTFont(src), axes)
    buffer = io.BytesIO()
    instance.save(buffer)  # reload: subsetting a fresh instance trips over its lazy gvar table
    buffer.seek(0)
    font = TTFont(buffer)
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['*']
    options.name_IDs = ['*']
    options.name_languages = ['*']
    options.hinting = False
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=unicodes or [], text=text or '')
    subsetter.subset(font)
    font.flavor = 'woff2'
    font.save(out)
    print(out.name, out.stat().st_size, 'bytes', [a.axisTag for a in font['fvar'].axes] if 'fvar' in font else 'static')

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
make(src / 'Literata[opsz,wght].ttf', out / 'literata-text.woff2', {'opsz': 12, 'wght': (400, 700)}, unicodes=LATIN)
make(src / 'Literata-Italic[opsz,wght].ttf', out / 'literata-text-italic.woff2', {'opsz': 12, 'wght': (400, 700)}, unicodes=LATIN)
make(src / 'Literata[opsz,wght].ttf', out / 'literata-display-sample.woff2', {'opsz': 72, 'wght': 400}, text='Hürden')
