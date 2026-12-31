/* La intro de la historia: del cielo de la ciudad hasta tu ventana, mientras amanece. CIUINTRO(A) la pinta encima del Distrito y devuelve una promesa.
   La tira (2688x4234; en el movil, a la mitad) es el Distrito visto de mas lejos: el mapa empieza en y=1815 a escala .5498, asi que al final
   el encuadre de la tira y el del mapa HD son el mismo y se funden. Un toque se la salta. */
window.CIUINTRO=A=>new Promise(fin=>{'use strict';
/* si viene de la ventana del cuarto (escenas.js, enlaza), CIUPASO quita esa escena en cuanto esta pinta su primer fotograma, que es el mismo */
const paso1=()=>window.CIUPASO&&CIUPASO();
if(A.rm){paso1();fin();return}
const{min,max,pow}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,su=u=>{u=cl(u);return u*u*(3-2*u)};
const[W,H,MW,MH]=A.dim,D=min(2,devicePixelRatio||1),k=W<700?.5:1,AW=2688,AH=4234,ESC=.5498,Y0=1815,VEN=[960,1375];
const cv=document.createElement('canvas'),x=cv.getContext('2d');cv.className='intro';cv.width=W*D;cv.height=H*D;
cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:15;background:#04030e;opacity:1;transition:opacity 1.6s;cursor:pointer;touch-action:none';A.R.appendChild(cv);
/* encuadre final: el mapa HD centrado en la ventana (sin salirse) */
const zf=max(A.zMin()*1.9,A.zBase()),fx=cl(VEN[0],W/2/zf,MW-W/2/zf),fy=cl(VEN[1],H/2/zf,MH-H/2/zf);A.cam.x=fx;A.cam.y=fy;A.cam.z=zf;
const s0=max(W/AW,H/2000),s1=zf/ESC,x0=AW/2,y0=H/2/s0,x1=fx*ESC,y1=fy*ESC+Y0;
let i=new Image(),t0=0,ya=0;const DUR=7.5;
const pinta=p=>{const e=p<.5?4*p*p*p:1-pow(-2*p+2,3)/2,s=s0*pow(s1/s0,e),cx=cl(x0+(x1-x0)*e,W/2/s,AW-W/2/s),cy=cl(y0+(y1-y0)*e,H/2/s,AH-H/2/s),ax=cx-W/2/s,ay=cy-H/2/s;
 x.globalCompositeOperation='source-over';x.imageSmoothingQuality='high';x.drawImage(i,ax*k,ay*k,W/s*k,H/s*k,0,0,cv.width,cv.height);
 /* amanece: el horizonte se enciende y la luz va bajando por la ciudad */
 const d=su((p-.12)/.8),yy=v=>(v-ay)*s*D,g=x.createLinearGradient(0,yy(0),0,yy(AH)),c=(q,r,gg,b,a)=>g.addColorStop(q,'rgba('+r+','+gg+','+b+','+a*d+')');
 c(0,80,100,175,.45);c(.035,255,150,105,.75);c(.09,235,170,115,.3);c(.45,150,140,140,.12);c(1,150,135,120,.12);x.globalCompositeOperation='screen';x.fillStyle=g;x.fillRect(0,0,cv.width,cv.height);
 x.globalCompositeOperation='soft-light';x.fillStyle='rgba(255,205,150,'+.65*d+')';x.fillRect(0,0,cv.width,cv.height)};
const acaba=rapido=>{if(ya)return;ya=1;pinta(1);cv.style.transitionDuration=rapido?'.45s':'1.6s';cv.style.opacity=0;setTimeout(()=>{cv.remove();i.onload=i.onerror=null;i.src='';i=null;fin()},rapido?480:1650)};
i.onload=()=>{const paso=t=>{if(ya||!cv.isConnected)return;t0=t0||t;const p=min(1,(t-t0)/1000/DUR);pinta(p);paso1();if(p>=1)acaba();else requestAnimationFrame(paso)};requestAnimationFrame(paso)};
i.onerror=()=>{ya=1;paso1();cv.remove();fin()};
cv.addEventListener('pointerdown',e=>{e.stopPropagation();if(i&&i.complete&&i.naturalWidth)acaba(true)});
i.src='ciudad/intro/intro'+(k<1?'-m':'')+'.webp?v=1'});
