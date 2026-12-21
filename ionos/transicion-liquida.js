/* Transición líquida entre páginas · brandonchimal.com
   Mismo mecanismo que el menú de capas: cuatro superficies con borde curvo que suben
   escalonadas (vino, carbón profundo, dorado, carbón) y cubren la pantalla.
   - Al salir hacia otra página del sitio: las capas suben y, ya cubierta la pantalla, se navega.
   - Al llegar: la página nace cubierta y las capas se retiran hacia arriba.
   - window.bcLiquid.jump(fn): cubre, ejecuta fn (un salto largo dentro de la página) y descubre.
   Se carga en <head>, sin defer, para que la llegada no parpadee. */
(()=>{'use strict';
if(window.bcLiquid)return;
const D=document,R=D.documentElement,KEY='bc-liq';
const rm=matchMedia('(prefers-reduced-motion:reduce)');
const DUR=800,STEP=90,COVER=DUR+STEP*3,MAXWAIT=2600;
const css=`
.bc-liq{position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden;contain:strict}
.bc-liq i{position:absolute;inset:0;transform:translateY(101%);border-radius:50% 50% 0 0/20vh 20vh 0 0;will-change:transform;
  transition:transform ${DUR}ms cubic-bezier(.7,0,.3,1),border-radius ${DUR}ms cubic-bezier(.7,0,.3,1)}
.bc-liq i:nth-child(1){background:#6B2D3C}
.bc-liq i:nth-child(2){background:#1A1714;transition-delay:${STEP}ms}
.bc-liq i:nth-child(3){background:#E8DDB0;transition-delay:${STEP*2}ms}
.bc-liq i:nth-child(4){background:#2D2926;transition-delay:${STEP*3}ms}
.bc-liq.is-in{pointer-events:auto}
.bc-liq.is-in i{transform:none;border-radius:0}
.bc-liq.is-pre i{transition:none;transform:none;border-radius:0}
.bc-liq.is-out i{transform:translateY(-101%);border-radius:0 0 50% 50%/0 0 20vh 20vh}
.bc-liq.is-out i:nth-child(4){transition-delay:0ms}
.bc-liq.is-out i:nth-child(3){transition-delay:${STEP}ms}
.bc-liq.is-out i:nth-child(2){transition-delay:${STEP*2}ms}
.bc-liq.is-out i:nth-child(1){transition-delay:${STEP*3}ms}
.bc-liq.is-reset i{transition:none}
@media(prefers-reduced-motion:reduce){.bc-liq{display:none}}
`;
const st=D.createElement('style');st.id='bc-liq-css';st.textContent=css;(D.head||R).appendChild(st);
const el=D.createElement('div');el.className='bc-liq';el.setAttribute('aria-hidden','true');el.innerHTML='<i></i><i></i><i></i><i></i>';
let busy=false,timer=0;
const wait=ms=>new Promise(r=>{timer=setTimeout(r,ms)});
const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const mount=()=>{if(!el.isConnected)(D.body||R).appendChild(el)};
const reset=()=>{clearTimeout(timer);el.className='bc-liq is-reset';void el.offsetWidth;el.className='bc-liq';busy=false};
const cover=async()=>{mount();el.className='bc-liq';void el.offsetWidth;el.classList.add('is-in');await wait(COVER)};
const uncover=async()=>{el.classList.remove('is-pre');void el.offsetWidth;el.classList.remove('is-in');el.classList.add('is-out');await wait(COVER);reset()};

/* --- llegada: si venimos de otra página del sitio, nacer cubierto y retirar las capas --- */
let arriving=false;
try{const t=+sessionStorage.getItem(KEY);sessionStorage.removeItem(KEY);arriving=!!t&&Date.now()-t<8000}catch(e){}
if(arriving&&!rm.matches){
  busy=true;el.className='bc-liq is-in is-pre';R.appendChild(el);
  let done=false;
  const go=async()=>{if(done)return;done=true;mount();await frame();await uncover()};
  if(D.readyState==='complete')go();else addEventListener('load',()=>setTimeout(go,120),{once:true});
  setTimeout(go,MAXWAIT);
}
/* volver con el botón Atrás (bfcache): la página no debe quedar cubierta */
addEventListener('pageshow',e=>{if(e.persisted)reset()});

/* --- salida: enlaces hacia otra página del mismo sitio --- */
const norm=p=>p.replace(/index\.html$/,'').replace(/\/+$/,'')||'/';
const leaving=a=>{
  if(!a||a.target&&a.target!=='_self'||a.hasAttribute('download')||a.dataset.noLiquid!==undefined)return null;
  const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))return null;
  let u;try{u=new URL(a.href,location.href)}catch(e){return null}
  if(!/^https?:$/.test(u.protocol))return null;
  const same=u.hostname.replace(/^www\./,'')===location.hostname.replace(/^www\./,'');
  if(!same||norm(u.pathname)===norm(location.pathname))return null;
  return u};
D.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||rm.matches)return;
  const a=e.target.closest&&e.target.closest('a[href]'),u=leaving(a);if(!u)return;
  e.preventDefault();if(busy)return;busy=true;
  try{sessionStorage.setItem(KEY,String(Date.now()))}catch(err){}
  cover().then(()=>{location.href=u.href});
  /* si la navegación no ocurre (descarga, bloqueo), liberar la pantalla */
  setTimeout(()=>{if(D.visibilityState==='visible'&&busy)reset()},COVER+6000);
});

/* --- salto largo dentro de la misma página --- */
window.bcLiquid={
  jump(fn){
    if(rm.matches||busy){fn();return Promise.resolve()}
    busy=true;
    return cover().then(()=>{fn();return frame()}).then(()=>wait(140)).then(uncover)},
  reset};
})();
