"""Embed local visual sources into independent, offline HTML pages. No install/network."""
from pathlib import Path
root=Path(__file__).resolve().parent.parent
shared=(root/'tools/tech-shared.css').read_text()
script=(root/'tools/digital-display.js').read_text()
for name,theme in [('game.html','theme-game.css'),('index.html','theme-atlas.css')]:
    path=root/name
    html=path.read_text()
    css='/* TECH_THEME_START */\n'+shared+'\n'+(root/'tools'/theme).read_text()+'\n/* TECH_THEME_END */'
    if '/* TECH_THEME_START */' in html:
        left=html.index('/* TECH_THEME_START */');right=html.index('/* TECH_THEME_END */',left)+len('/* TECH_THEME_END */')
        html=html[:left]+css+html[right:]
    else:html=html.replace('</style>',css+'\n</style>',1)
    js='<!-- DIGITAL_RUNTIME_START -->\n<script>\n'+script+'\n</script>\n<!-- DIGITAL_RUNTIME_END -->'
    if '<!-- DIGITAL_RUNTIME_START -->' in html:
        left=html.index('<!-- DIGITAL_RUNTIME_START -->');right=html.index('<!-- DIGITAL_RUNTIME_END -->',left)+len('<!-- DIGITAL_RUNTIME_END -->')
        html=html[:left]+js+html[right:]
    else:html=html.replace('</body>',js+'\n</body>',1)
    if name=='game.html':
        a=html.index('<div class="door-art" aria-hidden="true">')+len('<div class="door-art" aria-hidden="true">')
        b=html.index('</div></section><div class="landing-bottom">',a)
        html=html[:a]+(root/'tools/terminal-door.svg').read_text().replace('\n','')+html[b:]
    path.write_text(html)
print('Embedded tech theme + vector numerals into game.html and index.html')
