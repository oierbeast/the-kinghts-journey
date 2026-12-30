/* Los trozos del mapa de la isla. No se guarda nada aparte: cuantos tienes lo dice el paso de la historia (CIUH.st).
   El 4 es un dibujo (ciudad/atico/trozo-4.png); los otros se pintan aqui con el mismo estilo. En cada uno esta dibujado donde se guarda el siguiente.
   CIUTROZOS.ver({n,texto,entero}) -> promesa que se cumple al cerrar. CIUTROZOS.n(o) = cuantos hay ahora. */
window.CIUTROZOS=(()=>{'use strict';
const DESDE=[2,3,4,5,7],n=o=>{const h=window.CIUH;return h&&(!o||h.on(o))?DESDE.filter(s=>h.st>=s).length:0};
const SITIO=['un cine','un tiovivo','una torre','un faro','una barca'];
const W=1050,H=800,HECHOS=[];let img4=null;
const carga4=()=>img4||(img4=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='ciudad/atico/trozo-4.png?v=1'}));
/* ruta de saltos en L y dibujo de cada trozo */
const RUTA={1:[[290,260],[420,330],[560,260],[640,400],[780,330]],2:[[300,520],[370,390],[510,460],[580,320],[730,390]],3:[[320,240],[390,380],[520,310],[650,380],[720,240]],5:[[290,330],[430,260],[500,400],[640,330],[710,470]]};
function dibujo(x,k){x.lineWidth=9;x.lineJoin=x.lineCap='round';x.strokeStyle='#4e2f1c';
 const caja=(a,b,w,h,c)=>{x.fillStyle=c;x.beginPath();x.rect(a,b,w,h);x.fill();x.stroke()},tri=(p,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(...p[0]);for(const q of p.slice(1))x.lineTo(...q);x.closePath();x.fill();x.stroke()};
 if(k===1){/* el cine */caja(590,520,180,120,'#e9e0d0');caja(570,480,220,48,'#f4c046');caja(650,570,60,70,'#4e2f1c');for(let i=0;i<6;i++){x.fillStyle='#4e2f1c';x.beginPath();x.arc(592+i*35,504,7,0,7);x.fill()}tri([[610,480],[680,436],[750,480]],'#bd2a2a')}
 if(k===2){/* el tiovivo */caja(565,628,230,26,'#e9e0d0');for(const a of[592,648,710,766]){x.beginPath();x.moveTo(a,535);x.lineTo(a,628);x.stroke()}tri([[555,540],[680,455],[805,540]],'#f4c046');tri([[680,455],[642,540],[718,540]],'#bd2a2a');x.beginPath();x.moveTo(680,455);x.lineTo(680,428);x.stroke();for(const a of[618,740]){x.fillStyle='#4e2f1c';x.beginPath();x.ellipse(a,588,22,13,-.3,0,7);x.fill()}}
 if(k===3){/* la torre */caja(640,450,100,215,'#e9e0d0');caja(622,420,136,36,'#e9e0d0');for(const a of[622,672,722])caja(a,388,36,32,'#e9e0d0');for(let f=0;f<4;f++)for(const a of[660,702])caja(a,478+f*44,18,24,'#f4c046')}
 if(k===5){/* la barca */x.beginPath();x.moveTo(420,640);x.lineTo(420,440);x.stroke();tri([[430,448],[430,590],[545,590]],'#e9e0d0');tri([[408,470],[408,590],[325,590]],'#e9e0d0');tri([[300,615],[560,615],[515,668],[345,668]],'#8a5a30')}
 x.strokeStyle='#4e2f1c';x.lineWidth=7;for(const[a,b]of k===5?[[230,700],[610,690],[720,660]]:[[300,620],[390,640],[480,665]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+22,b-16,a+44,b);x.stroke()}}
function pergamino(x,k){let s=k*977+13;const az=()=>(s=(s*16807)%2147483647)/2147483647;
 x.fillStyle='#222d27';x.fillRect(0,0,W,H);
 const E=[[215,115],[835,95],[815,690],[225,680]],P=[];
 for(let i=0;i<4;i++){const a=E[i],b=E[(i+1)%4],N=i%2?13:11,roto=(i+k)%4!==0;for(let j=0;j<N;j++){const u=j/N,m=j?(az()-.5)*(roto?52:16):0;P.push([a[0]+(b[0]-a[0])*u+(i%2?m:0),a[1]+(b[1]-a[1])*u+(i%2?0:m)])}}
 const camino=()=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()};
 camino();x.save();x.shadowColor='#000a';x.shadowBlur=34;x.shadowOffsetX=10;x.shadowOffsetY=14;const g=x.createRadialGradient(W*.42,H*.45,60,W*.5,H*.5,430);g.addColorStop(0,'#f2ce86');g.addColorStop(1,'#c9a566');x.fillStyle=g;x.fill();x.restore();
 x.save();camino();x.clip();for(let i=0;i<26;i++){const a=200+az()*650,b=90+az()*600,r=25+az()*80,m=x.createRadialGradient(a,b,0,a,b,r);m.addColorStop(0,'rgba(120,85,35,.16)');m.addColorStop(1,'rgba(120,85,35,0)');x.fillStyle=m;x.fillRect(a-r,b-r,r*2,r*2)}
 x.strokeStyle='#a07845';x.lineWidth=6;for(const l of[[420,100,428,700],[620,100,628,700],[200,395,850,380]]){x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(l[2],l[3]);x.stroke()}x.restore();
 camino();x.strokeStyle='#4e2f1c';x.lineWidth=11;x.lineJoin='round';x.stroke();
 const R=RUTA[k];x.strokeStyle=x.fillStyle='#bd2a2a';x.lineWidth=13;x.lineCap='round';x.setLineDash([22,24]);x.beginPath();R.forEach((p,i)=>{if(!i){x.moveTo(...p);return}const a=R[i-1],l=Math.abs(p[0]-a[0])>Math.abs(p[1]-a[1])?[p[0],a[1]]:[a[0],p[1]];x.lineTo(...l);x.lineTo(...p)});x.stroke();x.setLineDash([]);
 for(const p of R){x.beginPath();x.arc(p[0],p[1],16,0,7);x.fill()}
 dibujo(x,k)}
/* el trozo k (1..5) en un canvas de 1050x800 */
function hoja(k){if(HECHOS[k])return HECHOS[k];const c=HECHOS[k]=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 if(k===4){x.fillStyle='#222d27';x.fillRect(0,0,W,H);carga4().then(i=>{if(i)x.drawImage(i,0,0,W,H)})}else pergamino(x,k);return c}
const copia=(k,css)=>{const c=document.createElement('canvas');c.width=W/2;c.height=H/2;c.style.cssText=css;const x=c.getContext('2d'),pon=()=>x.drawImage(hoja(k),0,0,c.width,c.height);pon();if(k===4)carga4().then(pon);return c};
function ver(o={}){return new Promise(fin=>{const hay=o.n||n(),v=document.createElement('div');v.id='ciutz';v.setAttribute('role','dialog');v.setAttribute('aria-label','El mapa');
 v.style.cssText='position:fixed;inset:0;z-index:9300;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;box-sizing:border-box;background:#04030ef0;opacity:0;transition:opacity .3s;font-family:Nunito,system-ui,sans-serif';
 const t=document.createElement('p');t.style.cssText="margin:0;max-width:560px;text-align:center;color:#f4ead0;font:700 clamp(18px,4.6vw,25px)/1.3 'Cormorant Garamond',Georgia,serif";
 const g=document.createElement('div');g.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;width:min(94vw,900px)';
 const tira=document.createElement('div');tira.style.cssText='display:flex;gap:7px;justify-content:center';
 const b=document.createElement('button');b.textContent='Seguir';b.style.cssText='min-width:150px;min-height:48px;border-radius:24px;border:2px solid #e6c878;background:#201a10;color:#f4ead0;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer;text-align:center';
 const grande=k=>{g.textContent='';g.appendChild(copia(k,'width:min(92vw,520px,70vh);height:auto;border-radius:12px'));t.textContent=o.texto||'Trozo '+k+' de 5. Dibuja '+SITIO[k-1]+'.'};
 if(o.entero){for(let k=1;k<=hay;k++)g.appendChild(copia(k,'width:min(45vw,270px,27vh);height:auto;border-radius:10px'));t.textContent=o.texto||'El mapa entero.'}
 else{grande(hay);for(let k=1;k<=5;k++){const m=document.createElement('button');m.setAttribute('aria-label',k<=hay?'Trozo '+k:'Falta un trozo');m.style.cssText='width:58px;height:46px;padding:0;border-radius:9px;overflow:hidden;border:2px '+(k<=hay?'solid #e6c878':'dashed #6b6580')+';background:#14122a;color:#6b6580;font:900 17px Nunito,system-ui,sans-serif;text-align:center;cursor:'+(k<=hay?'pointer':'default');
   if(k<=hay){m.appendChild(copia(k,'width:100%;height:100%;display:block'));m.onclick=()=>{o.texto='';grande(k)}}else m.textContent='?';tira.appendChild(m)}}
 let ya=0;const cierra=()=>{if(ya)return;ya=1;removeEventListener('keydown',tec,true);v.style.opacity=0;setTimeout(()=>{v.remove();fin()},320)},tec=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();cierra()}};
 b.onclick=cierra;addEventListener('keydown',tec,true);v.append(t,g,tira,b);document.body.appendChild(v);v.offsetWidth;v.style.opacity=1;b.focus({preventScroll:true})})}
return{n,ver,hoja}})();
