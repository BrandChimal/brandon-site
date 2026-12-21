#!/usr/bin/env python3
"""Genera sobre-mi-pulido-20261221.html a partir de sobre-mi-botones-20261204.html.
Uso: python3 pulir-sobre-mi.py   (desde ionos/pulido)
Cada cambio es un reemplazo exacto y contado: si el texto de origen ya no existe, el script se detiene."""
import pathlib, sys
here = pathlib.Path(__file__).resolve().parent
src = here.parent / 'sobre-mi-botones-20261204.html'
dst = here.parent / 'sobre-mi-pulido-20261221.html'
s = src.read_text(encoding='utf8')

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit(f'ERROR: esperaba {count} y encontré {n}: {old[:70]!r}')
    s = s.replace(old, new)

liq = (here.parent / 'transicion-liquida.js').read_text(encoding='utf8')
css = (here / 'pulido.css').read_text(encoding='utf8')
js = (here / 'pulido.js').read_text(encoding='utf8')

# ---------- cabecera: título, descripción, ícono y transición líquida ----------
rep('<title>Sobre mí · página integrada</title>',
    '<title>Sobre mí · Brandon Chimal</title>\n'
    '<meta name="description" content="Quién soy, cómo pienso y cómo trabajo: marketing, diseño y tecnología para que lo digital se sienta personal.">\n'
    '<meta property="og:title" content="Sobre mí · Brandon Chimal">\n'
    '<meta property="og:description" content="Quién soy, cómo pienso y cómo trabajo: marketing, diseño y tecnología para que lo digital se sienta personal.">\n'
    '<meta property="og:type" content="profile">\n'
    '<meta property="og:url" content="https://brandonchimal.com/sobre-mi/">\n'
    '<link rel="canonical" href="https://brandonchimal.com/sobre-mi/">\n'
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
    '<link rel="alternate icon" href="/favicon.ico">\n'
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'
    '<script>\n' + liq + '</script>')
rep('</style>\n</head>', '</style>\n<style id="pulido-20261221">\n' + css + '</style>\n</head>')

# ---------- uniones líquidas entre secciones (escritorio) ----------
seam = '<div class="bc-seam only-d" aria-hidden="true" style="--c:{c};--a:{a}"><i></i><b></b></div>\n'
rep('<div id="s-lg" class="only-d">',  seam.format(c='#F5F1EB', a='#6B2D3C') + '<div id="s-lg" class="only-d">')
rep('<div id="s-dif" class="only-d">', seam.format(c='#1A1714', a='#E8DDB0') + '<div id="s-dif" class="only-d">')
rep('<div id="s-gm" class="only-d">',  seam.format(c='#F5F1EB', a='#6B2D3C') + '<div id="s-gm" class="only-d">')
rep('<div id="s-cl" class="only-d">',  seam.format(c='#120F0E', a='#E8DDB0') + '<div id="s-cl" class="only-d">')

# ---------- narrativa ----------
# Hero: el botón prometía una historia que la página no cuenta; se añade una línea que dice qué hago.
rep('<div class="hero-bottom"><a href="#mi-esencia" class="hero-action"><i class="fill"></i><span>Conoce mi historia</span>',
    '<div class="hero-bottom"><p class="hero-lead">Conecto marketing, diseño y tecnología para que lo digital se sienta personal.</p>'
    '<a href="#mi-esencia" class="hero-action"><i class="fill"></i><span>Conoce cómo pienso</span>')
rep('Conoce mi historia', 'Conoce cómo pienso')          # móvil
# Mi esencia: concordancia en primera persona (escritorio y móvil)
rep('Soy una persona curiosa, empática y apasionada por lo que hace.',
    'Soy curioso y empático, y me apasiona lo que hago.', 2)
# Lo que me hace diferente
rep('<div class="eyebrow rv"><span>&gt; SOBRE_MÍ</span></div>', '<div class="eyebrow rv"><span>Sobre mí</span></div>')
rep('<span class="k rv">&gt; sobre_mí</span>', '<span class="k rv">Sobre mí</span>')   # móvil
rep('''<div class="intro-meta rv">''',
    '''<p class="intro-lead rv">Cinco formas de pensar y cinco valores. Juntos explican cómo trabajo.</p>
      <div class="intro-meta rv">''')
rep('<h3 id="m1">Alta capacidad metacognitiva</h3>', '<h3 id="m1">Metacognición</h3>')
rep("['frames','Alta capacidad metacognitiva',", "['frames','Metacognición',")   # móvil
rep('<div class="hint" aria-hidden="true">Scroll <i></i></div>', '<div class="hint" aria-hidden="true">Desliza <i></i></div>')
rep('<div class="hint" id="hint" aria-hidden="true"><i></i>Scroll</div>', '<div class="hint" id="hint" aria-hidden="true"><i></i>Desliza</div>')
# El cierre de esta sección mandaba a la portada; la página tiene su propio contacto.
rep('<a class="cta" href="https://brandonchimal.com/#contacto">Conversemos', '<a class="cta" href="#conversar">Conversemos')
# Growth Marketing: puente entre la persona y el trabajo
rep('De la estrategia y la creación a la automatización y la medición.',
    'Así llevo esa forma de pensar al trabajo: de la estrategia y la creación a la automatización y la medición.', 2)
# Las pruebas mostraban una etiqueta interna de procedencia («· CV 2026»)
for emp in ('Brivé', 'Quinio', 'CTO', 'Keenfolks'):
    s = s.replace(f"src:'{emp} · CV 2026'", f"src:'{emp}'")
if 'CV 2026' in s:
    sys.exit('ERROR: queda una etiqueta «CV 2026»')

# «Hablar directo» y «Contacto» aterrizan donde ya se ven los datos de contacto (el final de la página)
rep("if(h==='#conversar')return go('s-cl');",
    "if(h==='#conversar')return scrollTo({top:document.documentElement.scrollHeight,behavior:rm.matches?'auto':'smooth'});")

# ---------- script de pulido al final ----------
rep('</body>', '<script id="pulido-20261221-js">\n' + js + '</script>\n</body>')
dst.write_text(s, encoding='utf8')
print('ok', dst.name, len(s))
