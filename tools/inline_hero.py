"""Inlines the hero drawing (rendered by eng/site-art.cs in the app repo) into index.html.

usage: python3 tools/inline_hero.py path/to/iso.svg
Outline paths get pathLength="1" (drawn on load), hidden lines and notches get their own class.
"""
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
svg = pathlib.Path(sys.argv[1]).read_text()
svg = re.sub(r'<\?xml[^>]*\?>\s*', '', svg)
w, h = re.search(r'width="([\d.]+)" height="([\d.]+)"', svg).groups()
svg = re.sub(r'<svg[^>]*>', f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" aria-hidden="true" focusable="false">', svg, count=1)
def tag(m):
    p = m.group(0)
    stroke = re.search(r'stroke="(#[0-9A-Fa-f]{6})"', p)
    fill = re.search(r'fill="(#[0-9A-Fa-f]{6})"', p)
    color = (stroke or fill).group(1).upper() if (stroke or fill) else ''
    if fill and not stroke: cls = 'nt'
    elif color == '#F4F8FF': cls = 'ol'
    else: cls = 'hd'
    p = p.replace('<path', f'<path class="{cls}"' + (' pathLength="1"' if cls == 'ol' else ''), 1)
    return p
svg = re.sub(r'<path[^>]*/>', tag, svg)
svg = re.sub(r'\s+', ' ', svg).replace('> <', '><')
index = root / 'index.html'
html = index.read_text()
html = re.sub(r'(<div class="art"[^>]*>).*?(\s*</div>\s*<table class="titleblock")', lambda m: m.group(1) + '\n' + svg + m.group(2), html, count=1, flags=re.S)
html = html.replace('<!--HERO-->', svg)
index.write_text(html)
print('inlined', len(svg), 'bytes;', svg.count('class="ol"'), 'outlines,', svg.count('class="hd"'), 'hidden,', svg.count('class="nt"'), 'fills')
