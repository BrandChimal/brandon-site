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
if(stack){
  /* Íconos de Mi esencia con el mismo lenguaje del motor de la página (frames, loop, orbits…): firma (c,w,h,e,t),
     dorado D, gris cálido T, línea de 1 a 1,4 px, destello radial y un punto que recorre la figura. */
  const D='255,243,194',T='184,175,166',TAU=Math.PI*2,sm=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k;
  const glow=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${D},${a})`);g.addColorStop(1,`rgba(${D},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
  /* Mi esencia: una flor de contornos anidados que se abre desde un mismo centro (como la llama de Pasión y los marcos de
     Metacognición) y una chispa que la recorre: la curiosidad */
  function essence(c,w,h,e,t){const s=Math.min(w,h),cx=w/2,cy=h/2,N=7,R=s*.4,P=6;
    const pt=(k,u)=>{const Rk=R*Math.pow(.78,k)*(1+.015*Math.sin(t*.0016+k*.8)),rot=-Math.PI/2+(k%2)*Math.PI/P+(1-e)*.5*(k+1)*.12,r=Rk*(.5+.5*Math.pow(Math.abs(Math.cos(P/2*u)),.75));return [cx+Math.cos(u+rot)*r,cy+Math.sin(u+rot)*r]};
    for(let k=0;k<N;k++){const end=TAU*sm(e*1.5-k*.07);if(end<=0)continue;c.beginPath();for(let u=0;u<=end+.001;u+=.02){const [x,y]=pt(k,u);u===0?c.moveTo(x,y):c.lineTo(x,y)}
      if(end>=TAU-.001)c.closePath();c.strokeStyle=`rgba(${D},${.16+.7*Math.pow(k/(N-1),1.3)})`;c.lineWidth=k===0?1.4:1;c.stroke()}
    for(let j=18;j>=0;j--){const [x,y]=pt(0,t*.0005-j*.022);c.beginPath();c.arc(x,y,j===0?2.6:1.6,0,7);c.fillStyle=`rgba(${D},${(j===0?.95:.5*(1-j/18))*e})`;c.fill()}
    glow(c,cx,cy,s*.11*(1+.12*Math.sin(t*.002)),(.5+.35*e)*e);c.beginPath();c.arc(cx,cy,3,0,7);c.fillStyle=`rgba(${D},${e})`;c.fill()}
  /* Conexión: ideas que salen de puntos distintos y llegan a un mismo punto; un destello viaja por cada línea */
  const LS=[[-.36,-.29],[-.38,-.1],[-.34,.1],[-.37,.28],[-.2,-.36]],LH=[.2,0];
  function link(c,w,h,e,t){const s=Math.min(w,h),cx=w/2,cy=h/2,H=[cx+LH[0]*s,cy+LH[1]*s];
    const curve=i=>{const a=[cx+LS[i][0]*s,cy+LS[i][1]*s];return [a,[lerp(a[0],H[0],.55),a[1]],[lerp(a[0],H[0],.5),H[1]],H]};
    const bz=(q,u)=>{const v=1-u;return [v*v*v*q[0][0]+3*v*v*u*q[1][0]+3*v*u*u*q[2][0]+u*u*u*q[3][0],v*v*v*q[0][1]+3*v*v*u*q[1][1]+3*v*u*u*q[2][1]+u*u*u*q[3][1]]};
    let arrive=0;LS.forEach((_,i)=>{const q=curve(i),g=sm(e*1.5-i*.1);if(g<=0)return;
      c.beginPath();for(let u=0;u<=g+.001;u+=.02){const [x,y]=bz(q,Math.min(u,g));u===0?c.moveTo(x,y):c.lineTo(x,y)}c.strokeStyle=`rgba(${T},.36)`;c.lineWidth=1;c.stroke();
      c.beginPath();c.arc(q[0][0],q[0][1],2.4,0,7);c.fillStyle=`rgba(${T},${.75*g})`;c.fill();
      if(e>=1){const ph=((t*.00022+i*.2)%1+1)%1,hu=sm(Math.min(1,ph/.72));if(ph<.72){for(let k=0;k<26;k++){const u1=hu-k*.012,u2=u1-.012;if(u2<0)break;const p1=bz(q,u1),p2=bz(q,u2);c.beginPath();c.moveTo(p1[0],p1[1]);c.lineTo(p2[0],p2[1]);
            c.strokeStyle=`rgba(${D},${(1-k/26)*.95})`;c.lineWidth=2*(1-k/26)+.6;c.stroke()}
          const hp=bz(q,hu);glow(c,hp[0],hp[1],14,.5);c.beginPath();c.arc(hp[0],hp[1],2.4,0,7);c.fillStyle=`rgba(${D},1)`;c.fill()}
        else arrive=Math.max(arrive,1-(ph-.72)/.28)}});
    const out=sm(e*2-1);if(out>0){c.beginPath();c.moveTo(H[0],H[1]);c.lineTo(lerp(H[0],cx+.38*s,out),H[1]);c.strokeStyle=`rgba(${D},${.5+.4*arrive})`;c.lineWidth=1.3;c.stroke()}
    glow(c,H[0],H[1],s*(.09+.05*arrive),(.45+.35*arrive)*e);c.beginPath();c.arc(H[0],H[1],4+1.5*arrive,0,7);c.fillStyle=`rgba(${D},${e})`;c.fill()}
  /* Intercambio: dos círculos distintos que se cruzan en diagonal; lo de uno pasa al otro por el cruce */
  function swap(c,w,h,e,t){const s=Math.min(w,h),cx=w/2,cy=h/2,A=[cx-.115*s,cy+.085*s,.2*s],B=[cx+.085*s,cy-.065*s,.26*s];
    const dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy),a0=(A[2]*A[2]-B[2]*B[2]+d*d)/(2*d),hh=Math.sqrt(Math.max(0,A[2]*A[2]-a0*a0)),mx=A[0]+dx*a0/d,my=A[1]+dy*a0/d,I=[mx-dy*hh/d,my+dx*hh/d];
    const end=TAU*sm(e*1.2);c.save();c.beginPath();c.arc(A[0],A[1],A[2],0,7);c.clip();c.beginPath();c.arc(B[0],B[1],B[2],0,7);c.clip();glow(c,mx,my,s*.2,.34*e*(1+.15*Math.sin(t*.002)));c.restore();
    const aA=Math.atan2(I[1]-A[1],I[0]-A[0]),aB=Math.atan2(I[1]-B[1],I[0]-B[0]);
    c.beginPath();c.arc(A[0],A[1],A[2],aA,aA+end);c.strokeStyle=`rgba(${D},.72)`;c.lineWidth=1.3;c.stroke();
    c.beginPath();c.arc(B[0],B[1],B[2],aB,aB-end,true);c.strokeStyle=`rgba(${T},.62)`;c.lineWidth=1.1;c.stroke();
    const pos=u=>{u=((u%2)+2)%2;return u<1?[A[0]+Math.cos(aA+u*TAU)*A[2],A[1]+Math.sin(aA+u*TAU)*A[2]]:[B[0]+Math.cos(aB-(u-1)*TAU)*B[2],B[1]+Math.sin(aB-(u-1)*TAU)*B[2]]};
    [[0,D],[1,T]].forEach(([off,col])=>{const head=t*.00022+off;for(let j=22;j>=0;j--){const [x,y]=pos(head-j*.012);c.beginPath();c.arc(x,y,j===0?(off?2.6:3):1.5,0,7);c.fillStyle=`rgba(${col},${(j===0?1:.5*(1-j/22))*e})`;c.fill()}
      const [x,y]=pos(head);glow(c,x,y,off?14:20,(off?.3:.55)*e)});
    glow(c,I[0],I[1],12,.5*e);c.beginPath();c.arc(I[0],I[1],2.2,0,7);c.fillStyle=`rgba(${D},${.9*e})`;c.fill()}
  const DRAW=[essence,link,swap],icons=[];
  stack.querySelectorAll('.e6-card').forEach((card,i)=>{const a=card.querySelector('.e6-art');if(!a||!DRAW[i])return;
    const f=document.createElement('div');f.className='e6-fig';f.setAttribute('aria-hidden','true');f.innerHTML='<div class="e6-well"><canvas></canvas></div>';a.appendChild(f);
    const cv=f.querySelector('canvas'),o={cv,c:cv.getContext('2d'),draw:DRAW[i],w:0,h:0,dpr:1,e:0,on:false,t0:0,i};
    o.size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;o.dpr=Math.min(2.5,devicePixelRatio||1);o.w=cv.offsetWidth;o.h=cv.offsetHeight;cv.width=Math.round(o.w*o.dpr);cv.height=Math.round(o.h*o.dpr)};
    new ResizeObserver(o.size).observe(cv);o.size();icons.push(o)});
  let iraf=0,ilast=0,ivis=false;
  const itick=now=>{iraf=0;if(!ivis||document.hidden)return;const dt=Math.min(.05,(now-ilast)/1000||.016);ilast=now;
    icons.forEach(o=>{if(!o.w)return;if(o.on&&!o.t0)o.t0=now+o.i*170+400;o.e=rm.matches?1:(o.on&&now>o.t0?Math.min(1,o.e+dt/1.8):o.e);
      const c=o.c;c.setTransform(o.dpr,0,0,o.dpr,0,0);c.clearRect(0,0,o.w,o.h);c.lineCap='round';c.lineJoin='round';o.draw(c,o.w,o.h,o.e,rm.matches?4000:now)});
    if(!rm.matches)iraf=requestAnimationFrame(itick)};
  window.__bcIcons=icons;
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{ivis=es[0].isIntersecting;if(ivis){icons.forEach(o=>o.on=true);if(!iraf)iraf=requestAnimationFrame(itick)}},{threshold:.12}).observe(stack);
  else{ivis=true;icons.forEach(o=>o.on=true);iraf=requestAnimationFrame(itick)}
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
