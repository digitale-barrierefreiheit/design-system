"""Subsets JetBrains Mono for the CSS package (D-051): the variable font (weights 100-800) of the
official release, Latin and the characters of code, as WOFF2. Usage:
python -I jetbrains_mono_webfont.py "<release>/fonts/variable/JetBrainsMono[wght].ttf" <out.woff2>
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset

LATIN = (list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) +
         [0x131, 0x152, 0x153, 0x160, 0x161, 0x178, 0x17D, 0x17E, 0x2C6, 0x2DC, 0x1E9E,
          0x2010, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E,
          0x2022, 0x2026, 0x2030, 0x2039, 0x203A, 0x20AC, 0x2122, 0x2212, 0x2190, 0x2191,
          0x2192, 0x2193, 0x2194, 0x21D2, 0x2260, 0x2264, 0x2265, 0x2500, 0x2502, 0x250C,
          0x2510, 0x2514, 0x2518, 0x251C, 0x2524, 0x252C, 0x2534, 0x253C])
src, out = Path(sys.argv[1]), Path(sys.argv[2])
font = TTFont(src)
options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']
options.name_IDs = ['*']
options.name_languages = ['*']
options.hinting = False
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=LATIN)
subsetter.subset(font)
font.flavor = 'woff2'
font.save(out)
print(out.name, out.stat().st_size, 'bytes', [(a.axisTag, a.minValue, a.maxValue) for a in font['fvar'].axes])
print('family', font['name'].getDebugName(1), '| version', font['name'].getDebugName(5), '| license', (font['name'].getDebugName(13) or '')[:80])
