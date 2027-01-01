/* El nivel 1 se aprende jugando: una mano te senala donde tocar y una flecha dorada dibuja la L, encima del tablero de verdad.
   Sale solo la primera vez (SET.tut1). La llama tutoPide en index.html; play avisa con mal(j) si tocas una casilla a la que no llegas. Si no carga, sale la tarjeta de antes (tutoVer) */
window.ENSENA=(()=>{'use strict';
let o=null,cv,x,tx,id=0,t0=0,ult='',quieto=0,aviso=0,avisoT='',fin=null,nA=-1,pA=null,fA=0;
const CSS='#ens{position:fixed!important;inset:0;z-index:30;pointer-events:none}#ens canvas{position:absolute;inset:0;width:100%;height:100%}#ens p{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 128px);transform:translateX(-50%);margin:0;width:max-content;max-width:min(86vw,26em);padding:12px 20px;border-radius:22px;background:#141833ee;border:2px solid #ffd76a;color:#fff;font:800 1.15rem/1.3 system-ui,sans-serif;text-align:center;box-shadow:0 6px 18px #0007;transition:opacity .25s}#ens p:empty{opacity:0}#ens p b{color:#ffd84d}#ens p.mal{border-color:#ff8a70;animation:ensm .35s}@keyframes ensm{25%{margin-left:-9px}75%{margin-left:9px}}body.ensena #pick{display:none!important}@media(prefers-reduced-motion:reduce){#ens p.mal{animation:none}}';
const pon=(h,mal)=>{if(h===ult)return;ult=h;tx.innerHTML=h;tx.className=mal?'mal':''};
const cae=()=>{ // se acaba o te vas
 if(!o)return;o.remove();o=null;document.body.classList.remove('ensena')};
const pant=(i,r,R)=>{const c=cells[i],p=trXY(c.bx,c.by+15,c.bz,R);return[p[0]+r.left,p[1]+r.top]};
/* por donde dibujar la L: la esquina que pasa por mas casillas de verdad */
function ele(a,b){const A=[a%8,a>>3],B=[b%8,b>>3],va=(p,q)=>{let k=0;const d=[Math.sign(q[0]-p[0]),Math.sign(q[1]-p[1])],c=p.slice();while(c[0]!==q[0]||c[1]!==q[1]){c[0]+=d[0];c[1]+=d[1];k+=active(c[1]*8+c[0])?1:0}return k},e1=[A[0],B[1]],e2=[B[0],A[1]];return va(A,e1)+va(e1,B)>=va(A,e2)+va(e2,B)?e1:e2}
function flecha(a,b,r,R,T){const A=pant(a,r,R),B=pant(b,r,R),e=ele(a,b),ca=cells[a],cb=cells[b],mismaX=e[0]===a%8,q=trXY(mismaX?ca.bx:cb.bx,ca.by+15,mismaX?cb.bz:ca.bz,R),E=[q[0]+r.left,q[1]+r.top];
 const L1=Math.hypot(E[0]-A[0],E[1]-A[1]),L2=Math.hypot(B[0]-E[0],B[1]-E[1]),L=L1+L2,u=MRM()?1:Math.min(1,(T%2.2)/1.1),d=Math.max(1,L*u),en=s=>s<L1?[A[0]+(E[0]-A[0])*s/L1,A[1]+(E[1]-A[1])*s/L1]:[E[0]+(B[0]-E[0])*(s-L1)/L2,E[1]+(B[1]-E[1])*(s-L1)/L2],P=en(d);
 const ray=()=>{x.beginPath();x.moveTo(...A);if(d>L1)x.lineTo(...E);x.lineTo(...P);x.stroke()};x.lineJoin=x.lineCap='round';x.strokeStyle='#3a2208';x.lineWidth=17;ray();x.strokeStyle='#ffc933';x.lineWidth=10;ray();
 const g=d>L1?Math.atan2(B[1]-E[1],B[0]-E[0]):Math.atan2(E[1]-A[1],E[0]-A[0]);x.save();x.translate(...P);x.rotate(g);x.beginPath();x.moveTo(17,0);x.lineTo(-9,-17);x.lineTo(-9,17);x.closePath();x.fillStyle='#ffc933';x.strokeStyle='#3a2208';x.lineWidth=4;x.stroke();x.fill();x.restore()}
function mano(p,T){const c=MRM()?.5:(T%1.3)/1.3,to=c<.35?Math.sin(c/.35*Math.PI):0,[a,b]=p; // onda donde toca y mano que baja
 if(c>.17&&c<.85){const u=(c-.17)/.68;x.globalAlpha=1-u;x.beginPath();x.ellipse(a,b,10+34*u,7+25*u,0,0,7);x.lineWidth=5;x.strokeStyle='#ffd84d';x.stroke();x.globalAlpha=1}
 x.save();x.translate(a+5,b+14-to*12);x.rotate(-.28);x.scale(.95,.95);x.lineJoin=x.lineCap='round';x.beginPath();x.moveTo(-8,4);x.arc(0,0,8,Math.PI,0);x.lineTo(8,24);x.quadraticCurveTo(15,18,21,25);x.quadraticCurveTo(28,21,33,29);x.quadraticCurveTo(40,27,42,36);x.lineTo(41,54);x.quadraticCurveTo(39,72,23,74);x.lineTo(7,74);x.quadraticCurveTo(-4,71,-11,58);x.lineTo(-22,42);x.quadraticCurveTo(-23,32,-13,35);x.lineTo(-8,41);x.closePath();
 x.shadowColor='#0008';x.shadowBlur=9;x.shadowOffsetY=4;x.fillStyle='#fff';x.fill();x.shadowColor='transparent';x.lineWidth=3.5;x.strokeStyle='#2a2030';x.stroke();x.beginPath();for(const q of[[8,24],[21,26],[33,30]]){x.moveTo(...q);x.lineTo(q[0],q[1]+13)}x.lineWidth=3;x.stroke();x.restore()}
function paso(now){if(!o)return;if(LVL!==1||document.body.classList.contains('in-menu')||seqId!==id&&pos===null&&LVL!==1||winT){if(winT){SET.tut1=1;store();fin&&fin()}cae();return}
 requestAnimationFrame(paso);const W=innerWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(W*D)||cv.height!==Math.round(H*D)){cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
 x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);const r=view.getBoundingClientRect(),R=[r.width,r.height];
 if(pos!==pA||n!==nA){if(pos!==null&&pA!==null&&FAILS>fA){aviso=now+2600;avisoT='Esa ya la habías pisado.<br>Busca una <b>nueva</b>.'}else if(pos!==pA)aviso=0;pA=pos;nA=n;fA=FAILS;quieto=t0=now}
 if(LOCK||jump){return}
 const T=(now-t0)/1000,av=now<aviso;
 if(pos===null){const i=[0,1,2].find(active);pon('Toca una casilla para<br><b>poner tu caballo</b>');mano(pant(i,r,R),T);return}
 const m=moves(pos);if(!m.length)return;
 if(av){pon(avisoT,1);if(!/pisado/.test(avisoT))flecha(pos,m[0],r,R,T);return}
 // las dos primeras te las ensena; luego juegas tu, y si te quedas parado vuelve a ayudar
 if(n===1){pon('El caballo salta en <b>L</b>:<br><b>dos</b> y <b>una</b> al lado');flecha(pos,m[0],r,R,T);if(T>1.1)mano(pant(m[0],r,R),T)}
 else if(n===2){pon('¡Eso es! <b>Otra L</b>');flecha(pos,m[0],r,R,T);if(T>1.1)mano(pant(m[0],r,R),T)}
 else if(now-quieto>7000){pon('Busca la <b>L</b>');flecha(pos,m[0],r,R,T)}
 else pon(n===3?'Ahora <b>tú</b>: písalas todas<br>sin repetir ninguna':n===TOT-1?'¡La <b>última</b>!':'')}
return{activa:()=>!!o,
 pide(f){if(o)return;if(!document.getElementById('ensC')){const s=document.createElement('style');s.id='ensC';s.textContent=CSS;document.head.appendChild(s)}
  fin=f;id=seqId;ult='';aviso=0;nA=-1;pA=null;fA=FAILS;quieto=t0=performance.now();o=document.createElement('div');o.id='ens';cv=document.createElement('canvas');x=cv.getContext('2d');tx=document.createElement('p');tx.setAttribute('role','status');o.append(cv,tx);document.body.appendChild(o);document.body.classList.add('ensena');requestAnimationFrame(paso)},
 mal(j){if(!o||pos===null||j===pos||jump||LOCK)return;ult='';aviso=performance.now()+2600;avisoT='Ahí no llega:<br><b>dos</b> y <b>una</b> al lado';t0=performance.now();SET.vib&&navigator.vibrate&&navigator.vibrate(30)}}})();
