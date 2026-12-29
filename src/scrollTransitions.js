/* Directional reveals across viewport sizes. A long section scrolls normally until its final screen. */
export function createPortfolioReveals(main){
const slots=Array.from(main.querySelectorAll(".section-slot"));
const sections=slots.map(slot=>slot.firstElementChild);
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
const directions=[[1,.28],[-1,.32],[0,1],[1,0],[-.48,-1]];
let incomingActive=null,outgoingActive=null,override=false;
const toggle=document.createElement("button");
toggle.type="button";toggle.className="motion-opt-in";toggle.hidden=!reduced.matches;
toggle.setAttribute("aria-pressed","false");toggle.textContent="Ativar transições";
document.body.appendChild(toggle);
function clearIncoming(){
 if(!incomingActive)return;
 incomingActive.style.removeProperty("--pin-height");
 incomingActive.style.removeProperty("--pin-top");
 incomingActive.parentElement.style.removeProperty("height");
 incomingActive.style.removeProperty("--reveal-clip");
 incomingActive.classList.remove("directional-reveal");incomingActive=null;
}
function clearOutgoing(){
 if(!outgoingActive)return;
 outgoingActive.style.removeProperty("--pin-height");
 outgoingActive.style.removeProperty("--pin-top");
 outgoingActive.parentElement.style.removeProperty("height");
 outgoingActive.classList.remove("directional-hold");outgoingActive=null;
}
function clear(){clearIncoming();clearOutgoing()}
function polygon(nx,ny,progress,height){
 const corners=[[0,0],[100,0],[100,100],[0,100]];
 const value=([x,y])=>nx*x+ny*y;
 const vals=corners.map(value),min=Math.min(...vals),max=Math.max(...vals);
 const cut=min+(max-min)*progress,output=[];
 for(let i=0;i<4;i++){
  const a=corners[i], b=corners[(i+1)%4],va=value(a)-cut,vb=value(b)-cut;
  if(va<=0)output.push(a);
  if((va<0&&vb>0)||(va>0&&vb<0)){
   const t=va/(va-vb);
   output.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
  }
 }
 return output.length>=3?"polygon("+output.map(([x,y])=>x.toFixed(3)+"% "+(y*height/100).toFixed(2)+"px").join(",")+")":"inset(100% 0 0 0)";
}
function pin(section,kind,height,top){
 const slot=section.parentElement;
 slot.style.height=height+"px";
 section.style.setProperty("--pin-height",height+"px");
 section.style.setProperty("--pin-top",top+"px");
 section.classList.add(kind);
}
function paint(){
 if(reduced.matches&&!override){clear();return;}
 const vh=window.innerHeight,y=window.scrollY;
 if(vh<200){clear();return;}
 let top=0,index=-1,offset=0,height=0,incomingHeight=0,previous=null,incoming=null;
 for(let i=0;i<slots.length-1;i++){
  const h=slots[i].offsetHeight;
  if(y>=top&&y<top+h){
   previous=sections[i];incoming=sections[i+1];index=i;offset=top+h-y;height=h;incomingHeight=slots[i+1].offsetHeight;break;
  }
  top+=h;
 }
 const duration=Math.min(vh,height);
 if(!incoming||!previous||height<vh-3||incomingHeight<vh-3||offset<1||offset>duration-1){clear();return;}
 const progress=1-offset/duration;
 const [nx,ny]=directions[index%5];
 if(incomingActive!==incoming||outgoingActive!==previous){
  clear();
  /* Reserve the exact flow height before removing either surface from normal scrolling. */
  outgoingActive=previous;incomingActive=incoming;
  pin(previous,"directional-hold",height,Math.min(0,vh-height));
  pin(incoming,"directional-reveal",incomingHeight,0);
 }
 incoming.style.setProperty("--reveal-clip",polygon(nx,ny,progress,vh));
}
function resize(){clear();requestAnimationFrame(paint)}
function syncPreference(){
 toggle.hidden=!reduced.matches;override=false;toggle.setAttribute("aria-pressed","false");toggle.textContent="Ativar transições";paint();
}
toggle.addEventListener("click",()=>{override=!override;toggle.setAttribute("aria-pressed",String(override));toggle.textContent=override?"Desativar transições":"Ativar transições";paint()});
reduced.addEventListener?.("change",syncPreference);
window.addEventListener("resize",resize);
return {paint,clear,dispose(){clear();reduced.removeEventListener?.("change",syncPreference);window.removeEventListener("resize",resize);toggle.remove()}};
}
