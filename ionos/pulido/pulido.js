/* Pulido 21-dic-2026: uniones líquidas entre secciones y saltos largos con la transición del menú. */
(()=>{'use strict';
const rm=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=x=>x*x*(3-2*x);

/* --- uniones: el domo se aplana conforme la sección sube --- */
const seams=[...document.querySelectorAll('.bc-seam')];
let queued=false;
function paint(){queued=false;const vh=innerHeight;
  for(const el of seams){const top=el.getBoundingClientRect().top;
    if(top>vh*1.3||top<-vh*.3)continue;
    const p=clamp((vh-top)/(vh*(+el.dataset.r||.6)));
    el.style.setProperty('--k',(1-ease(p)).toFixed(4));
    el.style.setProperty('--k2',(1-ease(clamp(p*.82))).toFixed(4))}}
if(seams.length&&!rm.matches){const ask=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);paint()}

/* --- saltos largos (menú lateral, «Hablar directo», «Volver arriba»):
       recorrer miles de píxeles de escenas marea; se cubre con las capas, se salta y se descubre --- */
const native=window.scrollTo.bind(window);
window.scrollTo=function(a,b){
  if(a&&typeof a==='object'&&a.behavior==='smooth'&&window.bcLiquid&&!rm.matches){
    const top=a.top==null?scrollY:a.top;
    if(Math.abs(top-scrollY)>innerHeight*2.5)return window.bcLiquid.jump(()=>native({top,left:a.left||0,behavior:'instant'}));
  }
  return b===undefined?native(a):native(a,b)};

/* --- «Conversemos» lleva al contacto de esta misma página --- */
document.querySelectorAll('#s-dif a[href="#conversar"]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  scrollTo({top:document.documentElement.scrollHeight,behavior:rm.matches?'auto':'smooth'})}));

/* ===== Segunda ronda (21-dic) ===== */

/* --- hero: progreso propio; funciona con cualquier alto de ventana --- */
const hs=document.querySelector('#s-hero .hero-scene'),ht=document.querySelector('#s-hero .hero-track');
if(hs&&ht){let hq=false,last='';
  const off=()=>rm.matches||ht.classList.contains('still')||ht.offsetHeight<innerHeight*1.5;
  const hero=()=>{hq=false;const r=ht.getBoundingClientRect();if(r.bottom<-40)return;
    const u=off()?0:clamp(-r.top/innerHeight,0,3),q=ease(clamp(u/.52)),c=clamp((u-.6)/1);
    const key=q.toFixed(4)+c.toFixed(4);if(key===last)return;last=key;
    hs.style.setProperty('--q',q.toFixed(4));hs.style.setProperty('--c',c.toFixed(4));hs.classList.toggle('is-away',q>.4)};
  const askH=()=>{if(!hq){hq=true;requestAnimationFrame(hero)}};
  const nb=hs.querySelector('.name-back'),nf=hs.querySelector('.name-front');
  const mid=()=>{if(nb&&nf)hs.style.setProperty('--sh',((nb.offsetWidth-nf.offsetWidth)/2).toFixed(1)+'px')};
  mid();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mid);
  addEventListener('scroll',askH,{passive:true});addEventListener('resize',()=>{mid();askH()});new ResizeObserver(askH).observe(ht);hero()}

/* --- Mi esencia: las losetas entran por pasos cuando el mosaico asoma --- */
const stack=document.querySelector('#s-es .is-bento .e6-stack');
if(stack){const FIG=['<div class="f-core"><i style="--n:0"></i><i style="--n:1"></i><i style="--n:2"></i><b></b><u></u></div>',
  '<svg class="f-link" viewBox="10 20 220 150"><defs><linearGradient id="flA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#E9DFCF"/></linearGradient>'+
  '<radialGradient id="flG" cx=".34" cy=".28"><stop offset="0" stop-color="#FFFDF0"/><stop offset=".45" stop-color="#FFF3C2"/><stop offset="1" stop-color="#CDB67C"/></radialGradient>'+
  '<filter id="flGoo" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/><feComposite in="SourceGraphic" operator="atop"/></filter>'+
  '<filter id="flSa" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="-5" dy="-5" stdDeviation="5" flood-color="#fff" flood-opacity="1"/><feDropShadow dx="8" dy="11" stdDeviation="8" flood-color="#6e5646" flood-opacity=".4"/></filter>'+
  '<filter id="flSc" x="-80%" y="-80%" width="260%" height="260%"><feDropShadow dx="3" dy="5" stdDeviation="4" flood-color="#6e5646" flood-opacity=".5"/></filter></defs>'+
  '<g class="sh" filter="url(#flSa)"><g filter="url(#flGoo)" fill="url(#flA)"><circle class="bl l" cx="72" cy="95" r="44"/><circle class="bl r" cx="168" cy="95" r="34"/><rect class="nk" x="72" y="82" width="96" height="26"/></g></g>'+
  '<circle class="co" cx="124" cy="95" r="10" fill="url(#flG)" filter="url(#flSc)"/></svg>',
  '<div class="f-swap"><i></i><b></b><em></em></div>'
];
  stack.querySelectorAll('.e6-card').forEach((c,i)=>{const a=c.querySelector('.e6-art');if(a&&FIG[i]){const f=document.createElement('div');f.className='e6-fig';f.setAttribute('aria-hidden','true');f.innerHTML=FIG[i];a.appendChild(f)}});
  if(rm.matches||!('IntersectionObserver' in window))stack.classList.add('in');
  else new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){stack.classList.add('in');o.disconnect()}}),{threshold:.18}).observe(stack)}


/* --- ronda 11: íconos de Metacompetencias y Valores en relieve --- */
const NM={"frames": "<div class=\"nm nm-frames\"><span class=\"q up\" style=\"--k:0;--j:0\"></span><span class=\"q dn\" style=\"--k:1;--j:1\"></span><span class=\"q up\" style=\"--k:2;--j:2\"></span><span class=\"q dn\" style=\"--k:3;--j:3\"></span><span class=\"au o\" style=\"--j:5\"></span></div>", "kintsugi": "<div class=\"nm nm-kin\"><span class=\"up o\"></span><svg viewBox=\"0 0 100 100\"><path pathLength=\"1\" style=\"--j:0\" d=\"M50 50 L44 34 L49 20 L43 3\"/><path pathLength=\"1\" style=\"--j:1\" d=\"M50 50 L66 44 L78 49 L96 40\"/><path pathLength=\"1\" style=\"--j:2\" d=\"M50 50 L61 66 L58 80 L67 95\"/><path pathLength=\"1\" style=\"--j:3\" d=\"M50 50 L36 60 L22 57 L5 66\"/><path pathLength=\"1\" style=\"--j:4\" d=\"M44 34 L30 27 L20 14\"/></svg></div>", "waves": "<div class=\"nm nm-wav\"><span class=\"b up\" style=\"--k:0;--j:0;--h:34\"></span><span class=\"b up\" style=\"--k:1;--j:1;--h:58\"></span><span class=\"b up\" style=\"--k:2;--j:2;--h:82\"></span><span class=\"b au\" style=\"--k:3;--j:3;--h:58\"></span><span class=\"b up\" style=\"--k:4;--j:4;--h:34\"></span><span class=\"b up\" style=\"--k:5;--j:5;--h:58\"></span><span class=\"b up\" style=\"--k:6;--j:6;--h:82\"></span></div>", "grid": "<div class=\"nm nm-grid\"><span class=\"d dn o\" style=\"--x:0;--y:0;--j:0\"></span><span class=\"d dn o\" style=\"--x:1;--y:0;--j:1\"></span><span class=\"d dn o\" style=\"--x:2;--y:0;--j:2\"></span><span class=\"d dn o\" style=\"--x:3;--y:0;--j:3\"></span><span class=\"d dn o\" style=\"--x:0;--y:1;--j:1\"></span><span class=\"d dn o\" style=\"--x:1;--y:1;--j:2\"></span><span class=\"d dn o\" style=\"--x:2;--y:1;--j:3\"></span><span class=\"d dn o\" style=\"--x:3;--y:1;--j:4\"></span><span class=\"d dn o\" style=\"--x:0;--y:2;--j:2\"></span><span class=\"d dn o\" style=\"--x:1;--y:2;--j:3\"></span><span class=\"d dn o\" style=\"--x:2;--y:2;--j:4\"></span><span class=\"d dn o\" style=\"--x:3;--y:2;--j:5\"></span><span class=\"d dn o\" style=\"--x:0;--y:3;--j:3\"></span><span class=\"d dn o\" style=\"--x:1;--y:3;--j:4\"></span><span class=\"d dn o\" style=\"--x:2;--y:3;--j:5\"></span><span class=\"d dn o\" style=\"--x:3;--y:3;--j:6\"></span><span class=\"au o\" style=\"--j:8\"></span></div>", "morph": "<div class=\"nm nm-morph\"><span class=\"dn\" style=\"--j:0\"></span><span class=\"up\" style=\"--j:2\"></span><span class=\"au o\" style=\"--j:4\"></span></div>", "flame": "<div class=\"nm nm-flame\"><div class=\"w\"><span class=\"p up\" style=\"--k:0;--j:0\"></span><span class=\"p dn\" style=\"--k:1;--j:1\"></span><span class=\"p up\" style=\"--k:2;--j:2\"></span><span class=\"p au\" style=\"--j:4\"></span></div></div>", "tree": "<div class=\"nm nm-hum\"><span class=\"s au\" style=\"--k:0;--w:22;--j:3\"></span><span class=\"s up\" style=\"--k:1;--w:52;--j:2\"></span><span class=\"s up\" style=\"--k:2;--w:82;--j:1\"></span></div>", "orbit": "<div class=\"nm nm-res\"><span class=\"h1 dn o\" style=\"--j:0\"></span><span class=\"d1 up o\" style=\"--j:1\"></span><span class=\"h2 dn o\" style=\"--j:2\"></span><span class=\"d2 au o\" style=\"--j:3\"></span></div>", "inf": "<div class=\"nm nm-com\"><span class=\"r a up o\" style=\"--j:0\"></span><span class=\"r b up o\" style=\"--j:1\"></span><span class=\"e a dn o\" style=\"--j:2\"></span><span class=\"e b dn o\" style=\"--j:3\"></span><span class=\"au\" style=\"--j:5\"></span></div>", "net": "<div class=\"nm nm-sol\"><span class=\"dn o\" style=\"--j:0\"></span><div class=\"g\"><span class=\"p up\" style=\"--j:2;left:43.5%;top:7.5%\"></span><span class=\"p up\" style=\"--j:3;left:74.7%;top:25.5%\"></span><span class=\"p up\" style=\"--j:4;left:74.7%;top:61.5%\"></span><span class=\"p up\" style=\"--j:5;left:43.5%;top:79.5%\"></span><span class=\"p up\" style=\"--j:6;left:12.3%;top:61.5%\"></span><span class=\"p up\" style=\"--j:7;left:12.3%;top:25.5%\"></span></div><span class=\"c up o\" style=\"--j:1\"></span><span class=\"au o\" style=\"--j:8\"></span></div>"};
const nmOrder=['frames','kintsugi','waves','grid','morph'];
document.querySelectorAll('#s-dif canvas.art').forEach(cv=>{const k=cv.dataset.art,p=cv.parentElement;
  const key=NM[k]?k:({flame:'flame',tree:'tree',sprout:'tree',orbit:'orbit',orbits:'orbit',infinity:'inf',lemniscate:'inf',loop:'inf',network:'net',constellation:'net',solidarity:'net'})[k];
  p.dataset.nmk=k;if(!NM[key])return;p.classList.add('has-nm');const f=document.createElement('div');f.className='nmf';f.setAttribute('aria-hidden','true');f.innerHTML=NM[key];p.appendChild(f);
  if(rm.matches||!('IntersectionObserver' in window))f.style.setProperty('--in',1);
  else new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){f.style.setProperty('--in',1);o.disconnect()}}),{threshold:.3}).observe(f)});

/* --- menú: gota que fluye hasta el enlace bajo el cursor y vuelve a la página actual --- */
const links=document.querySelector('#s-nav .nv .links');
if(links){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.setAttribute('aria-hidden','true');svg.style.position='absolute';
  svg.innerHTML='<defs><filter id="bc-goo" x="-20%" y="-60%" width="140%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="7"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11"/></filter></defs>';
  document.body.appendChild(svg);
  const as=[...links.querySelectorAll('a')],home=links.querySelector('.cur')||as[0];
  const goo=document.createElement('span');goo.className='nv-goo';goo.setAttribute('aria-hidden','true');goo.innerHTML='<i></i><i></i>';links.prepend(goo);
  let at=home;
  const to=a=>{at=a;const x=a.offsetLeft-15,w=a.offsetWidth+30;
    for(const el of goo.children){el.style.transform='translate3d('+x+'px,0,0)';el.style.width=w+'px'}
    as.forEach(l=>l.classList.toggle('hot',l===a))};
  as.forEach(a=>{a.addEventListener('pointerenter',()=>to(a));a.addEventListener('focus',()=>to(a));a.addEventListener('blur',()=>to(home))});
  links.addEventListener('pointerleave',()=>to(home));
  addEventListener('resize',()=>to(at));
  for(const el of goo.children)el.style.transition='none';
  to(home);requestAnimationFrame(()=>requestAnimationFrame(()=>{for(const el of goo.children)el.style.transition=''}));
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>to(at))}

/* --- botones con relleno líquido --- */
document.querySelectorAll('#s-nav .nv .cta,#s-nav .hbg,#s-lg .lg6-back,#s-dif .place-text .cta').forEach(b=>{
  if(b.querySelector(':scope>.bc-fill'))return;
  const f=document.createElement('span');f.className='bc-fill';f.setAttribute('aria-hidden','true');b.classList.add('bc-lb');b.prepend(f)});

/* --- modal de Lógica y creatividad: entrada por pasos (título, volver y cada tarjeta por dentro) --- */
const panel=document.querySelector('#s-lg .lg6-panel');
if(panel){
  const sg=(el,d)=>{if(!el)return;el.classList.add('sg');el.style.setProperty('--sd',d.toFixed(2)+'s')};
  const title=panel.querySelector('.lg6-head>span');
  if(title){const words=title.textContent.trim().split(/\s+/);title.setAttribute('aria-label',title.textContent.trim());title.textContent='';
    words.forEach((w,i)=>{const s=document.createElement('span');s.setAttribute('aria-hidden','true');s.textContent=w;sg(s,.5+i*.09);title.appendChild(s);if(i<words.length-1)title.appendChild(document.createTextNode(' '))})}
  sg(panel.querySelector('.lg6-back'),.86);
  panel.querySelectorAll('.k').forEach((k,i)=>{const t=1.08+i*.3;k.style.setProperty('--sd',t.toFixed(2)+'s');
    sg(k.querySelector('.k-art'),t+.1);sg(k.querySelector('.k-num'),t+.24);sg(k.querySelector('h3'),t+.38);sg(k.querySelector('p'),t+.52)})}
})();
