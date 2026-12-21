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
    const p=clamp((vh-top)/(vh*.85));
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
})();
