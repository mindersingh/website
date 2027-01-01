# Makes the homepage's stroke letters into a font, so a page can set a title and a note in them as ordinary text: it wraps, and it can be
# selected, searched and read aloud. The shapes come from src/components/letters.ts (the homepage's own), and a few signs it lacks are below.
#   python3 tools/letters-font.py      (needs fonttools, brotli and shapely)
# Two files, because a line is 1px thick at either size: light for the title, regular for the note.
import math, re
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import LineString, Point
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

GL = {}
for q, s, v in re.findall(r"(?:([A-Z])|['\"](.)['\"]): '([\d ;]+)'", open('src/components/letters.ts').read()):
    GL[q or s] = v
GL.update({  # not on the homepage
    '—': '03 53', '–': '03 43', '’': '20 21', '‘': '20 21', '“': '10 11;30 31', '”': '10 11;30 31', '"': '10 11;30 31',
    '…': '05 06;25 26;45 46', ';': '21 22;25 17', '&': '46 12 11 20 31 32 04 05 16 26 44', '$': GL['S'] + ';20 26', '%': '00 01;45 46;06 40', '=': '02 42;04 44',
})
UNIT = 700  # a step of the grid the letters are drawn on: 6 high, 4 wide, 5 from one to the next. capitals are 7/11 of the font size
UPM = 6600

def shape(d, stroke):
    parts = []
    for line in d.split(';'):
        p = [(int(c[0]) * UNIT, (6 - int(c[1])) * UNIT) for c in line.split()]
        # square corners where the lines meet at a right angle or wider, round ones where they are sharper, so an N has no spikes
        parts.append(LineString(p).buffer(stroke / 2, cap_style='flat', join_style='mitre', mitre_limit=1.5))
        parts += [Point(q).buffer(stroke / 2, quad_segs=3) for q in p[1:-1]]
        if p[0] == p[-1]:
            parts.append(Point(p[0]).buffer(stroke / 2, quad_segs=3))
    return unary_union(parts)

def glyph(d, stroke):
    pen = TTGlyphPen(None)
    if d:
        g = shape(d, stroke)
        for poly in getattr(g, 'geoms', [g]):
            poly = orient(poly.simplify(4), -1)
            for ring in (poly.exterior, *poly.interiors):
                pts = [(round(x), round(y)) for x, y in ring.coords[:-1]]
                pen.moveTo(pts[0])
                for q in pts[1:]:
                    pen.lineTo(q)
                pen.closePath()
    return pen.glyph()

def make(file, weight, style, px):
    stroke = UPM / px  # 1px at this font size
    names = {c: f'u{ord(c):04X}' for c in GL}
    order = ['.notdef', 'space', *names.values()]
    cmap = {32: 'space', 160: 'space', **{ord(c): n for c, n in names.items()}}
    for c in 'abcdefghijklmnopqrstuvwxyz':
        cmap[ord(c)] = names[c.upper()]
    f = FontBuilder(UPM, isTTF=True)
    f.setupGlyphOrder(order)
    f.setupCharacterMap(cmap)
    glyphs = {'.notdef': glyph('', stroke), 'space': glyph('', stroke), **{names[c]: glyph(d, stroke) for c, d in GL.items()}}
    f.setupGlyf(glyphs)
    wide = lambda n: 7 if n == names['©'] else 5
    f.setupHorizontalMetrics({n: (wide(n) * UNIT, getattr(glyphs[n], 'xMin', 0) or 0) for n in order})
    # the capitals stand in the exact middle of a line, whatever its height
    f.setupHorizontalHeader(ascent=5400, descent=-1200)
    f.setupNameTable({'familyName': 'Minder Letters', 'styleName': style})
    f.setupOS2(usWeightClass=weight, sTypoAscender=5400, sTypoDescender=-1200, sTypoLineGap=0, usWinAscent=5400, usWinDescent=1200, sCapHeight=4200, sxHeight=4200, fsSelection=0x40)
    f.setupPost(isFixedPitch=1)
    f.font.flavor = 'woff2'
    f.save(f'public/letters/{file}.woff2')

make('letters-title', 300, 'Light', 198 / 7)  # capitals 18px tall
make('letters-note', 400, 'Regular', 11)  # capitals 7px tall
