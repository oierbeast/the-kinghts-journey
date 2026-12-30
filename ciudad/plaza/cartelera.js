/* El cine de El Centro por dentro: Vera en la taquilla, la cartelera para elegir pelicula y las peliculas.
   CIUCINE.sala({snd}) -> promesa con las frases con las que sales (o nada). La abre entraC() de ciudad/plaza/plaza.js. La del paso 2 de la historia no pasa por aqui.
   Una pelicula = cuatro vinetas pintadas (ciudad/plaza/cine/<k>-1..4.webp) con camara, texto y un efecto (fx). Para anadir otra: cuatro imagenes de 16:9 y una entrada en F. */
(()=>{'use strict';
const V='?v=1',DI='ciudad/plaza/cine/';
/* n titulo · g genero · c color del cartel · p vineta del cartel · t tinte [color, fuerza] · v = [texto, desde [x,y,zoom], hasta [x,y,zoom]] por vineta · s con lo que sales */
const F={
peon:{n:'Solo ante el peón',g:'Oeste',c:'#c9762b',p:1,t:['#a8703a',.55],fx:'polvo',s:['Yo tampoco le habría disparado.','Había que llegar al final. Ya.'],
 v:[['Un pueblo sin ley.',[.5,.62,1.25],[.5,.42,1.1]],['Un sheriff de una casilla de alto.',[.5,.5,1],[.5,.62,1.5]],['«¿Tú y cuántos más?»',[.5,.45,1.15],[.48,.36,1.45]],['Solo tenía que llegar al final de la calle.',[.35,.6,1.4],[.62,.45,1.12]]]},
tren:{n:'Casillablanca',g:'Romance',c:'#5b7fa8',p:2,t:['#8c8c96',.92],fx:'niebla',s:['Siempre nos quedará e4.','Se me ha metido algo en el ojo. Un andén.'],
 v:[['Ella iba en línea recta.',[.5,.55,1.05],[.46,.5,1.25]],['Él, en diagonal.',[.5,.45,1.2],[.5,.42,1.4]],['«Siempre nos quedará e4.»',[.6,.5,1.1],[.38,.46,1.3]],['Se cruzaron una sola vez. En una casilla blanca.',[.5,.62,1.35],[.5,.5,1.02]]]},
torre:{n:'La torre encantada',g:'Miedo',c:'#6c4fa0',p:3,t:['#4a5fb0',.35],fx:'rayos',s:['No he pasado miedo. La butaca temblaba sola.','Otra noche con la luz encendida.'],
 v:[['Nadie duerme en la torre.',[.5,.7,1.3],[.5,.38,1.15]],['Y menos hoy.',[.3,.55,1.3],[.62,.45,1.2]],['«¡BU!»',[.5,.5,1],[.32,.42,1.5]],['Debajo solo había otro con miedo.',[.5,.4,1.35],[.5,.5,1.05]]]},
luna:{n:'El salto a la Luna',g:'Ciencia ficción',c:'#c2a24a',p:2,t:['#b89a5a',.78],fx:'iris',s:['Dos arriba y uno al lado. Fácil.','¿De quién eran esas huellas?'],
 v:[['Dos casillas hacia arriba y una al lado.',[.45,.6,1.2],[.6,.42,1.1]],['Los sabios lo tenían todo calculado.',[.35,.6,1.25],[.6,.42,1.2]],['Fue el primero en llegar.',[.5,.5,1.05],[.38,.45,1.4]],['Eso creía.',[.45,.4,1.1],[.6,.7,1.5]]]},
bandidos:{n:'Los bandidos del desierto',g:'La de siempre',c:'#8a8a86',img:'cine/desierto-w.webp',s:['Sigo siendo yo.','Ese caballo galopa como yo.']}};
const ORDEN=['bandidos','peon','tren','torre','luna'];
const carga=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const D=(()=>{try{return JSON.parse(localStorage.getItem('tkj_cine'))||{}}catch(_){return{}}})(),guarda=()=>{try{localStorage.setItem('tkj_cine',JSON.stringify(D))}catch(_){}};
D.v=D.v||{};
/* la de los bandidos es la de la historia: hasta que no se ve alli, sale tapada */
const cerrada=k=>k==='bandidos'&&!(window.CIUH&&CIUH.d&&(CIUH.d.peli||CIUH.st>2));
const CSS=`#ciac{position:fixed!important;inset:0;z-index:8990;background:#0d060a radial-gradient(120% 70% at 50% 0,#5a1626,#1c0710 60%,#0a0307);overflow:auto;opacity:0;transition:opacity .22s;color:#fbe9c2;font-family:Nunito,system-ui,sans-serif;-webkit-overflow-scrolling:touch}#ciac.on{opacity:1}
#ciac .ca{max-width:1120px;margin:0 auto;padding:calc(20px + env(safe-area-inset-top,0px)) 14px calc(26px + env(safe-area-inset-bottom,0px));box-sizing:border-box;min-height:100%;display:flex;flex-direction:column;justify-content:center}
#ciac h2{margin:0 60px;text-align:center;font:700 clamp(27px,7vw,44px)/1.05 'Cormorant Garamond',Georgia,serif;color:#ffe3a0;text-shadow:0 0 18px #ffb84a88,0 2px 4px #000}#ciac h2+p{margin:6px 0 16px;text-align:center;font-weight:700;font-size:15px;color:#e8c99a}
#ciac .li{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;justify-content:center}
#ciac .ct{position:relative;padding:0;border:0;border-radius:12px;background:#1a0a10;cursor:pointer;aspect-ratio:2/3;overflow:hidden;box-shadow:0 0 0 3px #d9a93c,0 0 0 7px #3a1520,0 10px 22px #000a;color:#fff;font:inherit;transition:transform .16s;-webkit-tap-highlight-color:transparent}#ciac .ct:active{transform:scale(.97)}#ciac .ct:focus-visible{outline:3px solid #fff;outline-offset:8px}@media(hover:hover){#ciac .ct:hover{transform:translateY(-5px)}}
#ciac .ct i{position:absolute;inset:0;background-size:cover;background-position:50% 30%}#ciac .ct::after{content:'';position:absolute;inset:0;background:linear-gradient(var(--c),#0000 26%,#0000 48%,#080307 88%)}
#ciac .ct em{position:absolute;z-index:1;left:8px;right:8px;top:9px;font:800 12px/1 Nunito,system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;text-shadow:0 1px 3px #000}#ciac .ct b{position:absolute;z-index:1;left:8px;right:8px;bottom:14px;font:700 clamp(21px,2.4vw,27px)/1 'Cormorant Garamond',Georgia,serif;text-wrap:balance;text-shadow:0 2px 5px #000}
#ciac .ct u{position:absolute;z-index:2;right:7px;top:30px;text-decoration:none;padding:4px 8px;border-radius:9px;background:#2f7a3ae0;font:800 11px/1 Nunito,system-ui,sans-serif}#ciac .no{cursor:default}#ciac .no i{filter:grayscale(1) brightness(.35)}#ciac .no u{background:#000b;right:50%;top:44%;transform:translateX(50%);font-size:13px;white-space:nowrap}
#ciac .sa{position:absolute;right:14px;top:calc(16px + env(safe-area-inset-top,0px));padding:0;display:grid;place-items:center;width:46px;height:46px;border:1px solid #e6c878;border-radius:23px;background:#0a0a0ad8;color:#f0d794;font:700 20px/1 Nunito,system-ui,sans-serif;cursor:pointer}
@media(max-width:600px){#ciac .li{grid-template-columns:1fr 1fr}#ciac .ct{aspect-ratio:5/6}#ciac .ct:last-child:nth-child(odd){grid-column:1/3;aspect-ratio:5/2.6}}@media(prefers-reduced-motion:reduce){#ciac *{transition:none!important}}`;
function elige(S){return new Promise(fin=>{const R=document.createElement('div');R.id='ciac';R.setAttribute('role','dialog');R.setAttribute('aria-label','Cartelera del cine');
 R.innerHTML='<style>'+CSS+'</style><button class="sa" aria-label="Salir del cine">✕</button><div class="ca"><h2>Cartelera</h2><p>Hoy, sesión continua. Elige película.</p><div class="li">'+ORDEN.map(k=>{const f=F[k],no=cerrada(k);return'<button class="ct'+(no?' no':'')+'" data-k="'+k+'"'+(no?' aria-disabled="true"':'')+' style="--c:'+f.c+'"><i style="background-image:url('+(f.img||DI+k+'-'+f.p+'.webp'+V)+')"></i><em>'+f.g+'</em>'+(no?'<u>Próximamente</u>':D.v[k]?'<u>Vista</u>':'')+'<b>'+(no?'¿?':f.n)+'</b></button>'}).join('')+'</div></div>';
 const t0=performance.now(),ac=v=>{removeEventListener('keydown',te,true);R.classList.remove('on');setTimeout(()=>{R.remove();fin(v)},220)},te=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();ac(null)}};addEventListener('keydown',te,true);
 R.onclick=e=>{if(performance.now()-t0<250)return;if(e.target.closest('.sa')){ac(null);return}const b=e.target.closest('.ct');if(!b)return;if(b.classList.contains('no')){S.no&&S.no();return}S.mone&&S.mone();ac(b.dataset.k)};
 document.body.appendChild(R);R.offsetWidth;R.classList.add('on')})}
/* ---- la proyeccion ---- */
async function pon(k,S){const f=F[k],I=await Promise.all([1,2,3,4].map(n=>carga(DI+k+'-'+n+'.webp'+V)));if(I.some(i=>!i))return false;
 /* el tinte se hace una vez por vineta (sin ctx.filter, que Safari no tiene) */
 const L=I.map(i=>{const c=document.createElement('canvas'),q=c.getContext('2d');c.width=i.naturalWidth;c.height=i.naturalHeight;q.drawImage(i,0,0);q.globalCompositeOperation='color';q.globalAlpha=f.t[1];q.fillStyle=f.t[0];q.fillRect(0,0,c.width,c.height);return c});
 return new Promise(fin=>{const {min,max,sin,floor,random:rnd,hypot}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,su=u=>{u=cl(u);return u*u*(3-2*u)},Q=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const R=document.createElement('div');R.id='cipe';R.setAttribute('role','dialog');R.setAttribute('aria-label',f.n);R.style.cssText='position:fixed;inset:0;z-index:8995;background:#05050a;overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none;cursor:pointer';
 R.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><p aria-live="polite" style="position:absolute;margin:0;left:50%;transform:translateX(-50%);width:min(90vw,640px);text-align:center;color:#f4ead0;font:700 clamp(20px,5.2vw,30px)/1.2 \'Cormorant Garamond\',Georgia,serif;text-shadow:0 2px 8px #000;pointer-events:none"></p><button style="position:absolute;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));min-height:46px;padding:0 18px;border-radius:23px;border:1px solid #e6c878;background:#0a0a0ad8;color:#f0d794;font:700 15px Nunito,system-ui,sans-serif;cursor:pointer">Saltar</button>';
 document.body.appendChild(R);const cv=R.querySelector('canvas'),x=cv.getContext('2d'),P=R.querySelector('p');let W,H,pw,ph,px,py,E=1,ZO=1;const mide=()=>{W=innerWidth;H=innerHeight;E=min(2,devicePixelRatio||1);cv.width=W*E;cv.height=H*E;pw=min(W*.97,H*1.12);/* en vertical, pantalla mas alta y menos zoom */const ver=W<H*.8;ZO=ver?.45:1;ph=pw/(ver?1.4:16/9);px=(W-pw)/2;py=max(18,H*.4-ph/2);P.style.top=py+ph+18+'px'};mide();addEventListener('resize',mide);
 const DU=4.8,TI=2.6,LL=[TI,TI+DU,TI+2*DU,TI+3*DU,TI+4*DU];/* cartel, cuatro vinetas y FIN */let t0=0,salto=0,vivo=1,ult=-1,tx=null;
 const ac=v=>{if(!vivo)return;vivo=0;removeEventListener('resize',mide);removeEventListener('keydown',te,true);R.style.transition='opacity .3s';R.style.opacity=0;setTimeout(()=>{R.remove();fin(v)},300)},te=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();ac(true)}else if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();sig()}};addEventListener('keydown',te,true);
 let T=0;const sig=()=>{const n=LL.find(l=>l>T+.05);if(T>.6&&n)salto+=n-T;else if(!n&&T>LL[4]+.5)ac(true)};R.onclick=sig;R.querySelector('button').onclick=e=>{e.stopPropagation();ac(true)};
 const letra=(t,y,s,a=1)=>{x.globalAlpha=a;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f6ecd2';x.shadowColor='#000';x.shadowBlur=12;let z=s;x.font='700 '+z+"px 'Cormorant Garamond',Georgia,serif";const w=x.measureText(t).width;if(w>pw*.88){z*=pw*.88/w;x.font='700 '+z+"px 'Cormorant Garamond',Georgia,serif"}x.fillText(t,W/2,y);x.shadowBlur=0;x.globalAlpha=1};
 const cuadro=ms=>{if(!vivo)return;t0=t0||ms;T=(ms-t0)/1000+salto;const te_=floor(T*12)/12;x.setTransform(E,0,0,E,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#05050a';x.fillRect(0,0,W,H);
  let n=-1;for(let q=0;q<5;q++)if(T>=LL[q])n=q;const u=n>=0&&n<4?cl((T-LL[n])/DU):0;
  x.save();x.beginPath();x.roundRect(px,py+(!Q&&rnd()<.05?1.5:0),pw,ph,8);x.clip();x.fillStyle='#0b0a0c';x.fillRect(px,py,pw,ph);
  if(n<0){const c=L[f.p-1],e=max(pw/c.width,ph/c.height)*1.08;x.globalAlpha=.34;x.drawImage(c,W/2-c.width*e/2,py+ph/2-c.height*e/2,c.width*e,c.height*e);x.globalAlpha=1;letra(f.n,py+ph*.45,ph*.2,su(T/.6));letra(f.g,py+ph*.66,ph*.075,su((T-.5)/.6))}
  else if(n<4){const v=f.v[n],c=L[n],a=v[1],b=v[2],w=su(u),z=1+(a[2]+(b[2]-a[2])*w-1)*ZO,e=max(pw/c.width,ph/c.height)*z,vw=pw/2/(c.width*e),vh=ph/2/(c.height*e),cx=cl(a[0]+(b[0]-a[0])*w,vw,1-vw),cy=cl(a[1]+(b[1]-a[1])*w,vh,1-vh),sh=!Q&&f.fx==='rayos'&&n===2&&u<.25?sin(T*90)*4:0;
   x.drawImage(c,px+pw/2-cx*c.width*e+sh,py+ph/2-cy*c.height*e,c.width*e,c.height*e);
   if(f.fx==='polvo'){x.fillStyle='rgba(235,200,140,.5)';for(let q=0;q<26;q++){const s=q*37.7,X=((s*13.1+T*(40+q*3))%(pw+40))-20,Y=ph*(.55+.42*((s*.37)%1))+sin(T*2+q)*5;x.globalAlpha=.25+.25*sin(q);x.fillRect(px+X,py+Y,3,1.6)}x.globalAlpha=1}
   if(f.fx==='niebla')for(let q=0;q<5;q++){const X=px+((q*pw*.31+T*(q%2?14:-11))%(pw*1.4)+pw*1.4)%(pw*1.4)-pw*.2,Y=py+ph*(.72+.09*(q%3)),r=pw*.26,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(225,230,240,.2)');g.addColorStop(1,'rgba(225,230,240,0)');x.fillStyle=g;x.fillRect(px,py,pw,ph)}
   if(f.fx==='rayos'){const r=n===0?[.9,1.05,2.9]:n===2?[.05]:[];for(const q of r){const d=T-LL[n]-q;if(d>0&&d<.32&&!Q){x.fillStyle='rgba(225,230,255,'+.75*(1-d/.32)+')';x.fillRect(px,py,pw,ph)}}}
   const no=f.fx==='iris'?0:max(1-u*DU/.45,(u*DU-DU+.4)/.4);if(no>0){x.fillStyle='rgba(5,5,10,'+cl(no)+')';x.fillRect(px,py,pw,ph)}
   if(f.fx==='iris'){const r=hypot(pw,ph)*.52*min(su(u*DU/.8),su((DU-u*DU)/.7));x.fillStyle='#08070a';x.beginPath();x.rect(px-2,py-2,pw+4,ph+4);x.moveTo(W/2+max(.1,r),py+ph/2);x.arc(W/2,py+ph/2,max(.1,r),0,6.2832,true);x.fill('evenodd')}
   if(ult!==n){ult=n;const so={torre:['quema','tic','uy','hola'],luna:['tic','salto','cae','no'],peon:['tic','hola','edif','mone'],tren:['pita','hola','quema','tic']}[k][n];S[so]&&S[so]()}}
  else{letra('FIN',py+ph*.5,ph*.26,su((T-LL[4])/.7));if(T>LL[4]+2.6)ac(true)}
  /* grano, rayas y parpadeo */x.fillStyle='rgba(255,255,255,.13)';for(let q=0;q<26;q++)x.fillRect(px+rnd()*pw,py+rnd()*ph,1.5,1.5);if(!Q&&rnd()<.2){x.fillStyle='rgba(255,255,255,.14)';x.fillRect(px+rnd()*pw,py,1,ph)}const g=x.createRadialGradient(W/2,py+ph/2,ph*.35,W/2,py+ph/2,pw*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(px,py,pw,ph);x.restore();
  /* resplandor y butacas */x.globalCompositeOperation='lighter';const q=x.createRadialGradient(W/2,py+ph,0,W/2,py+ph,pw*.8);q.addColorStop(0,'rgba(150,140,130,'+(.14+.02*sin(te_*37))+')');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
  const m=W<700?5:9,bw=W/m;for(let r=0;r<2;r++)for(let c=-1;c<=m;c++){const X=(c+.5+(r?.5:0))*bw,Y=H*(.8+r*.1);x.fillStyle=r?'#0c070b':'#170c12';x.beginPath();x.roundRect(X-bw*.42,Y,bw*.84,H*.3,bw*.2);x.fill()}
  const t=n>=0&&n<4&&u*DU>.35&&u*DU<DU-.25?f.v[n][0]:'';if(t!==tx){tx=t;P.textContent=t}
  requestAnimationFrame(cuadro)};requestAnimationFrame(cuadro)})}
async function sala({snd}={}){const S=snd||{};
 const di=L=>window.CIUVECINOS?CIUVECINOS.dice('vera',L,S):Promise.resolve();
 if(!D.vera){D.vera=1;guarda();await di([[0,'Hoy echan de todo, cielo.',1],[0,'Elige tú. Yo ya me sé los finales.',2]])}
 const k=await elige(S);if(!k){return['Otro día.','No me decido.']}
 if(k==='bandidos')await CIUESCENA('pelicula',{snd:S});else if(!await pon(k,S))return null;
 const nueva=!D.v[k];D.v[k]=1;guarda();
 if(nueva&&['peon','tren','torre','luna'].every(q=>D.v[q])&&!D.todas){D.todas=1;guarda();await di([[0,'Las has visto todas.',4],[0,'Ya sabes más de cine que de volver a casa.',3]])}
 return F[k].s}
window.CIUCINE={sala,pon,elige,F}})();
