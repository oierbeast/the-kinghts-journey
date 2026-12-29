/* El mapa de la Sabana: se llega en barco al embarcadero. El Rey Leon es el jefe y vive en la roca de la corona.
   Las 3 primeras plataformas son niveles (x, y, desde que punto del camino se sube); al ganarlos se puede ir a por el. SABMAPA({primera,ganado,piel,fijo,snd,irJefe,salir,tocaCab,iris}) */
window.SABMAPA=function(o){
'use strict';
const W=1080,H=2644,Q=matchMedia('(prefers-reduced-motion:reduce)').matches,
 /* ---- sitios, en pixeles del dibujo (1080 x 2644) ---- */
 CAM=[[544,2150],[544,2010],[546,1870],[566,1715],[446,1602],[286,1538],[206,1460],[262,1378],[404,1346],[562,1322],[798,1235],[742,1135],[568,1060],[448,1000],[398,955]],JEFE=9,
 BAR={x:352,y:2368,w:330},REY={x:330,y:1216,w:270},CEB={x:716,y:1338,w:176},NIV=[[290,1766,3],[896,930,11],[305,848,14],[785,390,-1]];
const px=v=>v/W*100+'%',py=v=>v/H*100+'%',R=document.createElement('div'),esp=t=>new Promise(r=>setTimeout(r,Q?1:t));R.id='sabm';
R.innerHTML='<div class="pan"><div class="g"><img class="m" alt="El mapa de la Sabana" src="sabana/mapa.webp"><i class="hog"></i><i class="esp"></i><i class="esp b"></i></div></div><h3>La Sabana</h3><button class="atr" aria-label="Volver a las Islas">‹</button><div class="pis">Toca un nivel para jugar · mantén pulsado para verlo</div><div class="sal">saltar</div>';
const $=q=>R.querySelector(q),P=$('.pan'),G=$('.g'),S=o.snd||{};
let man=0,pre=0,sup=-1e4,vivo=true,ocup=true,at=0,gan=!!o.ganado,corta=0,tiq=0;
const ancho=matchMedia('(min-width:760px)');
function lados(){R.querySelectorAll('.l').forEach(e=>e.remove());if(!ancho.matches)return;[['izq',-1152,1178],['der',1054,1180]].forEach(q=>{const m=new Image();m.className='l';m.alt='';m.draggable=false;m.style.left=px(q[1]);m.style.width=px(q[2]);m.src='sabana/mapa-'+q[0]+'.webp';G.insertBefore(m,G.firstChild)})}
lados();ancho.addEventListener('change',lados);
/* ---- piezas del mapa ---- */
const pon=(e,x,y)=>{e.style.left=px(x);e.style.top=py(y)},nuevo=(t,c,x,y,w)=>{const e=document.createElement(t);e.className=c;pon(e,x,y);if(w)e.style.width=px(w);G.appendChild(e);return e};
const nb=NIV.map((q,k)=>{const b=nuevo('button','niv',q[0],q[1]);b.innerHTML=q[2]<0?'<small>Pronto</small>':'<b>'+(k+1)+'</b>';b.onclick=()=>{if(performance.now()-sup<450)return;alNiv(k)};if(q[2]>=0)b.addEventListener('pointerdown',()=>{clearTimeout(man);if(ocup)return;man=setTimeout(()=>{if(ocup||!vivo)return;pre=1;o.previa&&o.previa(k,!abierto(k))},300)});return b});
const suelta=()=>{clearTimeout(man);if(pre){pre=0;sup=performance.now()}};['pointerup','pointercancel'].forEach(e=>addEventListener(e,suelta,true));P.addEventListener('scroll',()=>clearTimeout(man),{passive:true});R.addEventListener('contextmenu',e=>e.preventDefault());
const no=b=>{S.no&&S.no();b.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-56%,-50%)'},{transform:'translate(-44%,-50%)'},{transform:'translate(-50%,-50%)'}],{duration:240})},hecho=k=>{const v=o.nivel(k);return v===1||v===2},abierto=k=>NIV[k][2]>=0&&(o.dev||k===0||hecho(k-1)||hecho(k)),jefeOk=()=>gan||o.dev||[0,1,2].every(hecho);
function pintaNiv(){nb.forEach((b,k)=>{const v=NIV[k][2]<0?0:o.nivel(k);b.className='niv'+(NIV[k][2]<0?' pro':abierto(k)?' ab':' ce')+(v===1?' g':v===2?' y':v===3?' r':'');b.setAttribute('aria-label',NIV[k][2]<0?'Nivel, pronto':'Nivel '+(k+1)+(abierto(k)?'':', cerrado'))});rey.classList.toggle('ce',!jefeOk())}
const rey=nuevo('button','rey',REY.x,REY.y,REY.w),ceb=nuevo('button','ceb',CEB.x,CEB.y,CEB.w),bar=nuevo('button','bar',BAR.x,BAR.y,BAR.w),cab=nuevo('button','cab',...CAM[0]);
rey.innerHTML='<i></i><b>!</b>';rey.setAttribute('aria-label','El Rey León');ceb.innerHTML='<i></i>';ceb.setAttribute('aria-label','La cebra');bar.innerHTML='<u></u><img alt="" draggable="false" src="sabana/barco.webp">';bar.setAttribute('aria-label','El barco: volver a las Islas');cab.innerHTML='<i></i><img alt="" draggable="false">';cab.setAttribute('aria-label','Tu caballo');
const im=cab.querySelector('img'),cara=k=>{const s=o.piel();im.src=s[k]||s.S},fr=(e,k)=>{const i=e.querySelector('i');if(i)i.style.backgroundPosition=k/7*100+'% 0'};
function estado(){pintaNiv();rey.classList.toggle('ya',gan);fr(rey,gan?7:1);fr(ceb,gan?0:5);cara('S')}estado();
/* ---- camara ---- */
const K=()=>G.clientWidth/W,sc=(y,f=.58)=>Math.max(0,Math.min(G.clientHeight-P.clientHeight,y*K()-P.clientHeight*f));
function cam(y,d,f){const a=P.scrollTop,b=sc(y,f),c=corta;if(Q||d<2){P.scrollTop=b;return Promise.resolve()}return new Promise(r=>{const t0=performance.now();(function p(n){if(!vivo||c!==corta)return r();const u=Math.min(1,Math.max(0,(n-t0)/d)),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;P.scrollTop=a+(b-a)*e;u<1?requestAnimationFrame(p):r()})(t0)})}
/* ---- salto del caballo ---- */
function salta(A,B,al=90,sigue=1,d){const D=Q?1:d||Math.min(520,300+Math.hypot(B[0]-A[0],B[1]-A[1])*.75),s0=P.scrollTop,s1=sigue?sc(B[1]):s0,dx=B[0]-A[0],dy=B[1]-A[1];cara(Math.abs(dx)>Math.abs(dy)*.8?(dx>0?'E':'W'):(dy<0?'N':'S'));S.salto&&S.salto();
 return new Promise(r=>{const t0=performance.now();(function f(n){if(!vivo)return r();const p=Math.min(1,Math.max(0,(n-t0)/D));pon(cab,A[0]+dx*p,A[1]+dy*p);const h=4*p*(1-p);im.style.transform='translateY('+-h*al*K()+'px) scale('+(1-.1*h)+','+(1+.14*h)+')';cab.firstChild.style.transform='translate(-50%,-50%) scale('+(1-.35*h)+')';if(sigue)P.scrollTop=s0+(s1-s0)*p;
  if(p<1)requestAnimationFrame(f);else{im.style.transform='';cab.firstChild.style.transform='translate(-50%,-50%)';if(!Q){im.animate([{transform:'scale(1.16,.82)'},{transform:'scale(.95,1.07)'},{transform:'none'}],{duration:220});polvo(B)}S.cae&&S.cae();r()}})(t0)})}
function polvo(q){for(let i=0;i<5;i++){const e=nuevo('i','pol',q[0]+(i-2)*16,q[1]);const a=(i-2)*13;e.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:.85},{transform:'translate(calc(-50% + '+a+'px),calc(-50% - '+(6+Math.random()*12)+'px)) scale(1.3)',opacity:0}],{duration:420,easing:'ease-out'}).onfinish=()=>e.remove()}}
let en=-1; // en que plataforma esta (-1 = en el camino)
// el mismo bote que en los otros mapas: se agacha, un salto grande hasta el sitio, se aplasta al caer y rebota
function bote(A,B){if(Q)return salta(A,B);const s0=P.scrollTop,s1=sc(B[1]),k=K(),dx=(B[0]-A[0])*k,dy=(B[1]-A[1])*k,di=Math.hypot(dx,dy),ux=di?dx/di:0,uy=di?dy/di:0,AN=300,FL=Math.min(950,400+di*1.2),LD=300,H=Math.min(170,46+di*.32),so=cab.firstChild;cara(Math.abs(dx)>Math.abs(dy)*.6?(dx>0?'E':'W'):(dy<0?'N':'S'));S.prep&&S.prep();let ph=0;
 return new Promise(r=>{const t0=performance.now();(function f(n){if(!vivo)return r();const t=Math.max(0,n-t0);
  if(t<AN){const q=t/AN,u=q*q*(3-2*q);im.style.transform='translate('+-ux*12*u+'px,'+(-uy*8*u+4*u)+'px) scale('+(1+.24*u)+','+(1-.3*u)+')'}
  else if(t<AN+FL){if(!ph){ph=1;S.salto&&S.salto()}const p=(t-AN)/FL,st=Math.sin(Math.PI*p),pre=Math.max(0,1-(t-AN)/140);pon(cab,A[0]+(B[0]-A[0])*p,A[1]+(B[1]-A[1])*p);P.scrollTop=s0+(s1-s0)*p;im.style.transform='translate('+-ux*12*pre+'px,'+-4*H*p*(1-p)+'px) scale('+(1-.14*st+.24*pre)+','+(1+.26*st-.3*pre)+')';so.style.transform='translate(-50%,-50%) scale('+(1-.45*st)+')'}
  else if(t<AN+FL+LD){if(ph<2){ph=2;pon(cab,B[0],B[1]);P.scrollTop=s1;so.style.transform='translate(-50%,-50%)';polvo(B);S.cae&&S.cae()}const q=(t-AN-FL)/LD,d=Math.exp(-q*3.5)*Math.cos(q*10);im.style.transform='scale('+(1+.3*d)+','+(1-.38*d)+')'}
  else{im.style.transform='';r();return}requestAnimationFrame(f)})(t0)})}
const aqui=()=>en>=0?NIV[en]:CAM[at];
async function anda(a){if(en>=0||at!==a){const de=aqui();en=-1;await bote(de,CAM[a]);at=a}cara('S')}
async function alNiv(k){const b=nb[k];if(ocup)return;if(!abierto(k)){no(b);return}ocup=true;if(en!==k){await bote(aqui(),NIV[k]);if(!vivo)return;at=NIV[k][2];en=k}if(!vivo)return;cara('S');await esp(120);const r=b.getBoundingClientRect();o.irNivel(k,r.left+r.width/2,r.top+r.height/2)}
/* ---- barco ---- */
const enBar=()=>[BAR.x-20,BAR.y-62];
async function llegada(){ocup=true;R.classList.add('cin');corta=0;cab.style.opacity=0;const X=-(BAR.x+BAR.w)*K()*1.15;P.scrollTop=sc(BAR.y,.62);
 const v=[bar,cab];pon(cab,...enBar());cara('E');cab.style.opacity=1;cab.style.zIndex=5;
 if(!Q){const go=Array.from({length:9},(_,n)=>{const p=n/8,e=1-Math.pow(1-p,2.4);return{transform:'translate('+X*(1-e)+'px,'+(n%2?-6:3)*(1-p)+'px)'}}),A=v.map(e=>e.animate(go.map(q=>({translate:q.transform.slice(10,-1).replace(',',' ')})),{duration:2100,easing:'linear',fill:'backwards'}));S.agua&&S.agua();await Promise.race([A[0].finished,sal()]);A.forEach(a=>a.cancel())}
 if(!vivo)return;bar.animate([{transform:'translate(-50%,-83%) rotate(3deg)'},{transform:'translate(-50%,-83%)'}],{duration:300});await salta(enBar(),CAM[0],150,1,460);cab.style.zIndex='';at=0;await salta(CAM[0],CAM[1],70);at=1;cara('N');
 if(o.primera&&!corta)await presenta();
 fin()}
let suel=null;const sal=()=>new Promise(r=>{suel=r;if(corta)r()});
// la primera vez: se ve el mapa entero y quien manda alli
async function presenta(){const c=()=>corta||!vivo;R.classList.add('ens');await Promise.race([esp(350),sal()]);if(!c())await cam(0,3000,0);if(!c())await Promise.race([esp(500),sal()]);if(!c())await cam(REY.y,1500,.6);
 if(!c()){S.brillo&&S.brillo();fr(rey,0);await Promise.race([esp(650),sal()])}if(!c()){fr(rey,2);S.ruge&&S.ruge();rey.animate([{transform:'translate(-50%,-97%)'},{transform:'translate(-50%,-97%) scale(1.16)'},{transform:'translate(-50%,-97%)'}],{duration:800});await Promise.race([esp(950),sal()])}
 if(!c()){fr(rey,1);await Promise.race([esp(350),sal()])}const u=c();if(vivo)await(corta=0,cam(CAM[1][1],u?350:1300))}
function fin(){R.classList.remove('cin','ens');corta=0;estado();ocup=false}
R.addEventListener('pointerdown',e=>{if(!R.classList.contains('ens')||e.target.closest('.atr'))return;corta=1;suel&&suel()});
/* ---- tocar ---- */
async function alRey(){if(ocup)return;if(!jefeOk()){fr(rey,0);S.risa&&S.risa();rey.animate([{transform:'translate(-50%,-97%)'},{transform:'translate(-50%,-103%)'},{transform:'translate(-50%,-97%)'},{transform:'translate(-50%,-103%)'},{transform:'translate(-50%,-97%)'}],{duration:620});dice('Primero gana los 3 niveles');return}ocup=true;await anda(JEFE);if(!vivo)return;cara('N');fr(rey,gan?7:2);gan?S.llora&&S.llora():S.ruge&&S.ruge();rey.animate([{transform:'translate(-50%,-97%)'},{transform:'translate(-50%,-97%) scale(1.14)'},{transform:'translate(-50%,-97%)'}],{duration:520});await esp(560);if(!vivo)return;const r=rey.getBoundingClientRect();o.irJefe(r.left+r.width/2,r.top+r.height*.55)}
let dt=0;function dice(t){let e=$('.dic');if(!e){e=document.createElement('div');e.className='dic';R.appendChild(e)}e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(dt);dt=setTimeout(()=>e.classList.remove('on'),2200)}
async function alBar(){if(ocup)return;ocup=true;await anda(0);if(!vivo)return;cab.style.zIndex=5;await salta(CAM[0],enBar(),150,1,460);if(!vivo)return;S.agua&&S.agua();cara('W');if(!Q){bar.querySelector('img').style.scale='-1 1';const X=-(BAR.x+BAR.w)*K();[bar,cab].forEach(e=>e.animate([{translate:'0 0'},{translate:X+'px 0'}],{duration:1900,easing:'cubic-bezier(.5,0,.8,.6)',fill:'forwards'}));await esp(800)}
 const r=bar.getBoundingClientRect();o.salir(Math.max(20,r.left+r.width/2),r.top+r.height*.5)}
rey.onclick=alRey;bar.onclick=alBar;$('.atr').onclick=()=>{if(R.dataset.x)return;R.dataset.x=1;corta=1;suel&&suel();ocup=true;o.salir(innerWidth/2,innerHeight/2)};
ceb.onclick=()=>{if(ocup)return;gan?S.brillo&&S.brillo():S.llora&&S.llora();fr(ceb,gan?3:4);ceb.animate([{transform:'translate(-50%,-97%)'},{transform:'translate(-50%,-116%)'},{transform:'translate(-50%,-97%)'}],{duration:360});setTimeout(()=>{if(vivo)fr(ceb,gan?0:5)},1300)};
cab.onclick=()=>{if(!ocup)o.tocaCab(()=>cara('S'))};
const tec=e=>{if(e.key==='Escape'&&!document.getElementById('luna')&&!document.getElementById('skm'))$('.atr').click()};addEventListener('keydown',tec);
/* ---- vida: el rey se mira al espejo, la cebra llora, pasan pajaros ---- */
const iv=setInterval(()=>{if(document.hidden||ocup||Q||R.hidden)return;tiq++;if(!gan){fr(rey,tiq%5===4?0:1);if(tiq%4===2)fr(ceb,4);else fr(ceb,5)}else fr(ceb,tiq%4===3?3:0);if(tiq%3===0)ave()},1100);
function ave(){const y=P.scrollTop/K()+Math.random()*P.clientHeight/K()*.7;if(y>1900)return;const e=nuevo('i','ave',-60,y);e.innerHTML='<s></s><s></s>';e.animate([{left:px(-80)},{left:px(1160)}],{duration:8500,easing:'linear'}).onfinish=()=>e.remove()}
return{el:R,carga:Promise.all(['mapa','barco'].map(n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>i.decode?i.decode().then(ok,ok):ok();i.onerror=no;i.src='sabana/'+n+'.webp'}))),
 // en taxi (desde la Ciudad): el barco ya esta amarrado y el caballo baja en el camino
 enTaxi(){bar.style.opacity='';bar.style.zIndex='';at=1;en=-1;pon(cab,...CAM[1]);cara('S');cab.style.opacity=0;P.scrollTop=sc(CAM[1][1],.58);R.classList.add('cin');ocup=true;return{host:G,x:CAM[1][0]*K(),y:CAM[1][1]*K(),w:G.clientWidth*.66,k:cab,z:4,fin(){if(!vivo)return;R.classList.remove('cin');ocup=false}}},
 empieza(){bar.style.opacity='';P.scrollTop=sc(BAR.y,.62);llegada()},prepara(){P.scrollTop=sc(BAR.y,.62);cab.style.opacity=0;bar.style.opacity=0},
 vuelve(g){if(g)gan=true;en=-1;at=JEFE;pon(cab,...CAM[at]);cab.style.opacity=1;estado();P.scrollTop=sc(CAM[at][1],.62);ocup=false;const r=cab.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},
 // de vuelta de un nivel: el caballo sigue en su plataforma y, si se ha abierto algo, la camara lo ensena
 deNivel(k,nuevo){en=k;at=NIV[k][2];R.hidden=false;pon(cab,...NIV[k]);cab.style.opacity=1;estado();P.scrollTop=sc(NIV[k][1],.56);ocup=false;if(!nuevo)return;ocup=true;const b=k<2?nb[k+1]:rey,y=k<2?NIV[k+1][1]:REY.y;if(k<2)b.classList.add('ce');else rey.classList.add('ce');
  (async()=>{await esp(950);if(!vivo)return;await cam(y,1100,.5);if(!vivo)return;b.classList.remove('ce');S.brillo&&S.brillo();if(k===2){fr(rey,2);S.ruge&&S.ruge()}const t=k<2?'translate(-50%,-50%)':'translate(-50%,-97%)';b.animate([{transform:t},{transform:t+' scale(1.25)'},{transform:t}],{duration:620});await esp(1000);if(!vivo)return;estado();await cam(NIV[k][1],900,.56);ocup=false})()},
 libre(){ocup=false},ocupa(){ocup=true},fin(){vivo=false;clearTimeout(man);['pointerup','pointercancel'].forEach(e=>removeEventListener(e,suelta,true));corta=1;suel&&suel();clearInterval(iv);removeEventListener('keydown',tec);ancho.removeEventListener('change',lados);R.remove()},dbg:{alNiv,est:()=>({at,en,ocup,gan}),alRey,alBar}}};
