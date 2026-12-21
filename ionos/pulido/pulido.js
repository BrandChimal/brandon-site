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

/* --- hero: el texto se retira por pasos, el retrato va al centro y las fichas se ordenan en fila --- */
const hs=document.querySelector('#s-hero .hero-scene'),ht=document.querySelector('#s-hero .hero-track');
if(hs&&ht){
  const stage=hs.querySelector('.hero-stage');let chips=[...hs.querySelectorAll('.hero-chip')];
  const V=['--a','--f','--e1','--e2','--e3','--e4','--c'];let hq=false,last='';
  const pic=hs.querySelector('.hero-card img');
  if(pic){const amb=document.createElement('div');amb.className='hero-amb';amb.setAttribute('aria-hidden','true');hs.prepend(amb);
    const paint=()=>{amb.style.backgroundImage='url("'+pic.currentSrc+'")';requestAnimationFrame(()=>amb.classList.add('on'))};
    pic.complete?paint():pic.addEventListener('load',paint,{once:true})}
  const off=()=>rm.matches||ht.classList.contains('still')||ht.offsetHeight<innerHeight*1.5;
  const measure=()=>{if(!stage)return;
    const keep=V.map(v=>hs.style.getPropertyValue(v));V.forEach(v=>hs.style.setProperty(v,'0'));
    hs.style.setProperty('--mx','0');hs.style.setProperty('--my','0');
    const s=hs.getBoundingClientRect(),k=stage.getBoundingClientRect(),vh=s.height,cx=s.left+s.width/2;
    hs.style.setProperty('--kx',(cx-(k.left+k.width/2)).toFixed(1)+'px');hs.style.setProperty('--ky',(s.top+vh*.44-(k.top+k.height/2)).toFixed(1)+'px');
    chips=chips.map(c=>[c,c.getBoundingClientRect().left]).sort((p,q)=>p[1]-q[1]).map(p=>p[0]);/* la fila conserva el orden de izquierda a derecha: nadie se cruza */
    const rs=chips.map(c=>c.getBoundingClientRect()),gap=12,total=rs.reduce((t,r)=>t+r.width,0)+gap*(rs.length-1);
    let x=cx-total/2;const y=s.top+vh*.875;
    if(total<s.width-48)chips.forEach((c,i)=>{c.style.setProperty('--dx',(x-rs[i].left).toFixed(1)+'px');c.style.setProperty('--dy',(y-(rs[i].top+rs[i].height/2)).toFixed(1)+'px');x+=rs[i].width+gap});
    else{/* ventana angosta: dos filas */
      const rows=[rs.slice(0,3),rs.slice(3)];let n=0;rows.forEach((row,ri)=>{const w=row.reduce((t,r)=>t+r.width,0)+gap*(row.length-1);let xx=cx-w/2;
        row.forEach(r=>{const c=chips[n++];c.style.setProperty('--dx',(xx-r.left).toFixed(1)+'px');c.style.setProperty('--dy',(s.top+vh*(.845+ri*.07)-(r.top+r.height/2)).toFixed(1)+'px');xx+=r.width+gap})})}
    V.forEach((v,i)=>hs.style.setProperty(v,keep[i]||'0'));last='';hero()};
  const hero=()=>{hq=false;const r=ht.getBoundingClientRect();if(r.bottom<-40)return;
    const u=off()?0:clamp(-r.top/innerHeight,0,3);
    const vals=[ease(clamp((u-.24)/.46)),ease(clamp((u-.14)/.34)),clamp(u/.1),clamp((u-.03)/.1),clamp((u-.06)/.1),clamp((u-.09)/.1),clamp((u-.95)/1)];
    const key=vals.map(v=>v.toFixed(4)).join();if(key===last)return;last=key;
    V.forEach((v,i)=>hs.style.setProperty(v,vals[i].toFixed(4)));hs.classList.toggle('is-away',vals[5]>.5)};
  const askH=()=>{if(!hq){hq=true;requestAnimationFrame(hero)}};
  addEventListener('scroll',askH,{passive:true});addEventListener('resize',measure);
  new ResizeObserver(measure).observe(ht);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);measure()}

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
