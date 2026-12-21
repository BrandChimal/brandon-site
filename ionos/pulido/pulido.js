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
  '<svg class="f-net" viewBox="0 0 240 220"><defs><radialGradient id="fnV" cx=".34" cy=".28"><stop offset="0" stop-color="#B66A80"/><stop offset=".55" stop-color="#6B2D3C"/><stop offset="1" stop-color="#3C1621"/></radialGradient><radialGradient id="fnC" cx=".34" cy=".28"><stop offset="0" stop-color="#6a5f59"/><stop offset=".6" stop-color="#2D2926"/><stop offset="1" stop-color="#171412"/></radialGradient><radialGradient id="fnD" cx=".34" cy=".28"><stop offset="0" stop-color="#FFFDF0"/><stop offset=".5" stop-color="#F3E3A6"/><stop offset="1" stop-color="#C9AF6E"/></radialGradient></defs>'+
  '<path pathLength="1" style="--j:0" d="M120 112 L52 52"/><path pathLength="1" style="--j:1" d="M120 112 L196 60"/><path pathLength="1" style="--j:2" d="M120 112 L186 178"/><path pathLength="1" style="--j:3" d="M120 112 L50 172"/><path pathLength="1" style="--j:4" d="M52 52 Q124 14 196 60"/><path pathLength="1" style="--j:5" d="M50 172 Q116 214 186 178"/>'+
  '<circle style="--j:0" cx="120" cy="112" r="36" fill="url(#fnV)"/><circle style="--j:1" cx="52" cy="52" r="19" fill="url(#fnD)"/><circle style="--j:2" cx="196" cy="60" r="14" fill="url(#fnC)"/><circle style="--j:3" cx="186" cy="178" r="23" fill="url(#fnD)"/><circle style="--j:4" cx="50" cy="172" r="15" fill="url(#fnC)"/></svg>',
  '<div class="f-swap"><i></i><i></i></div>'];
  stack.querySelectorAll('.e6-card').forEach((c,i)=>{const a=c.querySelector('.e6-art');if(a&&FIG[i]){const f=document.createElement('div');f.className='e6-fig';f.setAttribute('aria-hidden','true');f.innerHTML=FIG[i];a.appendChild(f)}});
  if(rm.matches||!('IntersectionObserver' in window))stack.classList.add('in');
  else new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){stack.classList.add('in');o.disconnect()}}),{threshold:.18}).observe(stack)}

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
