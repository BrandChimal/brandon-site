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

# ---------- segunda ronda (21-dic): carga, hero, menú, modal y cierre ----------
# Carga: la hélice medía su largo con 4 500 llamadas a getPointAtLength (casi 3 s de bloqueo).
# Los trazos son polilíneas que el propio script genera, así que el largo acumulado se calcula con aritmética.
rep("""  ['hx-a','hx-b','hx-r'].forEach(id=>{const p=$('#'+id),L=p.getTotalLength()||1;p.style.strokeDasharray=L;p.dataset.len=L;
    const xs=[],ls=[];for(let l=0;l<=L;l+=Math.max(4,L/1500)){const q=p.getPointAtLength(l);xs.push(q.x);ls.push(l)}p._xs=xs;p._ls=ls;p._cur=p._cur||0});""",
"""  const acc=(f)=>{const xs=[],ls=[];let L=0,px=start,py=f(start);for(let x=start;x<=CX;x+=step){const y=f(x);L+=Math.hypot(x-px,y-py);xs.push(x);ls.push(L);px=x;py=y}return{xs,ls,L:L||1}};
  const rungs=()=>{const xs=[],ls=[];let L=0;for(let x=start;x<=CX-20;x+=LAM/14){if(env(x)<.08)continue;xs.push(x);ls.push(L);L+=Math.abs(yB(x)-yA(x));xs.push(x);ls.push(L)}return{xs,ls,L:L||1}};
  [['hx-a',acc(yA)],['hx-b',acc(yB)],['hx-r',rungs()]].forEach(([id,m])=>{const p=$('#'+id);p.style.strokeDasharray=m.L;p.dataset.len=m.L;p._xs=m.xs;p._ls=m.ls;p._cur=p._cur||0});""")
# Cierre sin arco: el texto entra antes, porque ya no espera a que se dibuje la figura
rep("gsap.from('.place-text h3 .line>span',{yPercent:110,stagger:.15,ease:'power3.out',scrollTrigger:IN(closePanel,'left 30%','left 2%')});",
    "gsap.from('.place-text h3 .line>span',{yPercent:110,stagger:.15,ease:'power3.out',scrollTrigger:IN(closePanel,'left 78%','left 34%')});")
rep("gsap.from('.place-sub, .place-text .cta',{y:20,opacity:0,stagger:.12,ease:'power2.out',scrollTrigger:IN(closePanel,'left 15%','left 0%')});",
    "gsap.from('.place-sub, .place-text .cta',{y:20,opacity:0,stagger:.2,ease:'power2.out',scrollTrigger:IN(closePanel,'left 52%','left 8%')});")
rep('<a class="cta" href="#conversar">Hablar directo →</a>', '<a class="cta" href="#conversar"><span>Hablar directo</span></a>')

# ---------- tercera ronda (21-dic): hero con estructura nueva ----------
import re
i0 = s.index('<div class="name-back">'); i1 = s.index('<div class="progress-mark"')
if s.count('<div class="name-back">') != 1 or s.count('<div class="progress-mark"') != 1 or not i0 < i1:
    sys.exit('ERROR: no encuentro el bloque del hero')
old = s[i0:i1]
img = re.search(r'<img[^>]+>', old).group(0)
act = re.search(r'<a href="#mi-esencia" class="hero-action">.*?</a>', old, re.S).group(0)
chips = ['Branding', 'Marketing', 'Producto digital', 'Automatización', 'Medición']
s = s[:i0] + (
    '<div class="hero-stage"><span class="hero-blob" aria-hidden="true"></span><span class="hero-glow" aria-hidden="true"></span>'
    '<div class="hero-card"><div class="hero-card-in">' + img + '</div></div>\n'
    '      <ul class="hero-chips" aria-label="Áreas en las que trabajo">'
    + ''.join(f'<li class="hero-chip c{i+1}"><span class="hi" style="--i:{i}"><i aria-hidden="true"></i>{c}</span></li>' for i, c in enumerate(chips))
    + '</ul></div>\n'
    '    <div class="hero-col">\n'
    '      <p class="hero-eyebrow"><span class="hi" style="--i:0">Sobre mí</span></p>\n'
    '      <h1 class="hero-name" aria-label="Brandon Chimal"><span class="w w1" aria-hidden="true"><span class="hi" style="--w:0">Brandon</span></span>'
    '<span class="w w2" aria-hidden="true"><span class="hi" style="--w:1">Chimal.</span></span></h1>\n'
    '      <p class="hero-lead"><span class="hi" style="--i:3">Conecto marketing, diseño y tecnología para que lo digital se sienta personal.</span></p>\n'
    '      <div class="hero-go"><span class="hi" style="--i:4">' + act + '</span></div>\n'
    '    </div>\n    ') + s[i1:]
rep('<div id="s-es" class="only-d">',
    '<div class="bc-seam hero-seam only-d" aria-hidden="true" data-r=".9" style="--c:#302229;--a:#6B2D3C"><i></i><b></b></div>\n<div id="s-es" class="only-d">')

# ---------- script de pulido al final ----------
rep('</body>', '<script id="pulido-20261221-js">\n' + js + '</script>\n</body>')
dst.write_text(s, encoding='utf8')
print('ok', dst.name, len(s))
