/* El final: ¿seguir soñando o despertar? (sale tras los créditos y al tocar la luna del Jardín)
   SUENO({ac,out,snd,vib,sigue(),despierta(listo)}) -> {el,fin}. despierta(listo): el juego prepara la ciudad debajo y llama a listo() cuando se ve. */
(function(){
'use strict';
const {min,max,sin,cos,PI,floor,pow}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,tr=(t,a,b)=>cl((t-a)/(b-a)),sv=k=>k*k*(3-2*k),sale=k=>1-pow(1-k,3),az=n=>{const v=sin(n*127.1+11.7)*43758.5453;return v-floor(v)};
const CSS=`.sue{position:fixed!important;inset:0;z-index:99970;background:#04040a;color:#f6e7bd;font-family:LeyAlmendra,Georgia,serif;font-weight:700;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden}
.sue canvas{position:absolute;inset:0;width:100%;height:100%}.sue .tx{position:absolute;left:6%;right:6%;top:13%;text-align:center;font-size:clamp(26px,min(8vw,5.2vh),50px);line-height:1.22;text-shadow:0 2px 0 #04040a,0 0 14px #04040a;transition:opacity .5s}
.sue .tx span{display:block;opacity:0;transform:translateY(10px);transition:opacity .9s,transform .9s}.sue .tx span.on{opacity:1;transform:none}.sue .tx small{display:block;font-size:.72em;line-height:1.3}
.sue .bt{position:absolute;left:0;right:0;bottom:max(5.5%,calc(env(safe-area-inset-bottom) + 18px));display:flex;flex-direction:column;align-items:center;gap:12px;opacity:0;pointer-events:none;transition:opacity .6s}.sue .bt.on{opacity:1;pointer-events:auto}
.sue button{position:relative;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px 14px;line-height:1.1;overflow:hidden;font:inherit;font-size:clamp(19px,2.6vh,24px);min-height:54px;width:min(78vw,340px);border-radius:14px;border:2px solid #e6c878;background:#14122a;color:#f6e7bd;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}.sue button.s{border-color:#5a5680;color:#cfcbe8;background:#0d0c1c}
@media(max-height:480px){.sue .bt{flex-direction:row-reverse;justify-content:center}.sue .bt button{width:min(40vw,300px);min-height:48px}.sue .tx{top:6%}}.sue button:focus-visible{outline:3px solid #fff;outline-offset:3px}.sue button i{position:absolute;inset:0;background:#c98f2e;transform:scaleX(0);transform-origin:0 50%}.sue button b{position:relative;font-weight:700}`;
const pon=()=>{if(!document.getElementById('sueCss')){const s=document.createElement('style');s.id='sueCss';s.textContent=CSS;document.head.appendChild(s)}};
const MRM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// sonidos: campanita de caja de musica y despertador
const son=o=>{const N=(f,t,d,v,ty='sine')=>{if(!o.snd||!o.ac)return;try{const a=o.ac,s=a.currentTime+t,q=a.createOscillator(),g=a.createGain();q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+.006);g.gain.exponentialRampToValueAtTime(.0008,s+d);q.connect(g);g.connect(o.out);q.start(s);q.stop(s+d+.05)}catch(_){}};
 return{caja:(f,v=.07)=>{N(f,0,1.8,v);N(f*2.76,0,.5,v*.28);N(f*5.4,0,.2,v*.1)},rin:()=>{for(let k=0;k<4;k++)for(let i=0;i<4;i++)N(i%2?1760:2093,k*.62+i*.075,.07,.09,'square')},apaga:()=>{N(520,0,.9,.1);N(260,.06,1.2,.09)},late:v=>{N(62,0,.16,v);N(52,.17,.2,v*.8)},nana:()=>[523,392,330,262].forEach((f,i)=>N(f,i*.34,1.6,.06))}};
// parpados: k = 0 cerrados, 1 abiertos del todo
const parpado=(g,W,H,k)=>{g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);if(k>=1)return;g.fillStyle='#04040a';g.fillRect(0,0,W,H);if(k<=.004)return;g.globalCompositeOperation='destination-out';const n=26,ry=H*k*.92,X=W*(.16+k*.55);for(let i=0;i<n;i++){const e=1+(n-1-i)*.016,y=ry*e+(n-1-i)*1.1,x=X+W*.5;g.fillStyle=i===n-1?'#000':'rgba(0,0,0,.1)';g.beginPath();g.moveTo(W/2-x,H/2);g.bezierCurveTo(W/2-x*.5,H/2-y*1.34,W/2+x*.5,H/2-y*1.34,W/2+x,H/2);g.bezierCurveTo(W/2+x*.5,H/2+y*1.22,W/2-x*.5,H/2+y*1.22,W/2-x,H/2);g.fill()}g.globalCompositeOperation='source-over'};
const vaho=(R,k)=>{let v=R.querySelector('.vh');if(!v){v=document.createElement('div');v.className='vh';v.style.cssText='position:absolute;inset:0;pointer-events:none';R.prepend(v)}const b=k<.98&&k>.01?'blur('+(12*(1-k)).toFixed(1)+'px)':'none';v.style.backdropFilter=v.style.webkitBackdropFilter=b};
const lienzo=R=>{const c=document.createElement('canvas'),g=c.getContext('2d'),m={W:0,H:0,g,c};m.mide=()=>{const D=min(2,devicePixelRatio||1);m.W=innerWidth;m.H=innerHeight;c.width=m.W*D;c.height=m.H*D;g.setTransform(D,0,0,D,0,0)};m.mide();R.prepend(c);return m};
const ojos=(R,m,pasos,cb)=>{const t0=performance.now();const f=n=>{const t=(n-t0)/1000;let a=pasos[0],b=pasos[pasos.length-1];for(let i=1;i<pasos.length;i++)if(t<=pasos[i][0]){a=pasos[i-1];b=pasos[i];break}else a=b=pasos[i];const k=a===b?a[1]:a[1]+(b[1]-a[1])*sv(tr(t,a[0],b[0]));parpado(m.g,m.W,m.H,k);vaho(R,k);if(t<pasos[pasos.length-1][0]&&R.isConnected)requestAnimationFrame(f);else cb()};requestAnimationFrame(f)};
const PT=[[-60,-22],[-42,-40],[-21,-51],[0,-56],[21,-51],[42,-40],[60,-22]];
const corona=(g,x,y,s,al,ro)=>{g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(ro);g.scale(s/100,s/100);const q=()=>{g.beginPath();g.moveTo(-38,38);PT.forEach(([a,b],i)=>{g.lineTo(a,b);if(i<6)g.lineTo((a+PT[i+1][0])*.36,(b+PT[i+1][1])*.5+27)});g.lineTo(38,38);g.closePath()};g.lineJoin='round';g.fillStyle=g.strokeStyle='#4a2c10';g.lineWidth=9;q();g.stroke();for(const[a,b]of PT){g.beginPath();g.arc(a,b-3,11,0,7);g.fill()}g.fillStyle='#ffd451';q();g.fill();for(const[a,b]of PT){g.beginPath();g.arc(a,b-3,7.5,0,7);g.fill()}g.fillStyle='#d99a1e';g.fillRect(-39,22,78,16);g.fillStyle='#c03a3a';for(const a of[-22,0,22]){g.beginPath();g.arc(a,30,4.6,0,7);g.fill()}g.restore()};
const tinte=(im,c)=>{const k=document.createElement('canvas');k.width=340;k.height=384;const g=k.getContext('2d');g.drawImage(im,9*340,0,340,384,0,0,340,384);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,340,384);return k};
let IM=null;const imgs=()=>IM||(IM=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok({o:i,n:tinte(i,'#070816'),r:tinte(i,'#ffd27a')});i.onerror=()=>{IM=null;no()};i.src='mapa/marble.webp'}));
window.SUENO=function(o){
 pon();const S=son(o),R=document.createElement('div');R.id='luna';R.className='sue';R.setAttribute('role','dialog');R.setAttribute('aria-label','¿Quieres seguir soñando o quieres despertar?');
 R.innerHTML='<div class="tx" aria-live="polite"></div><div class="bt"></div>';const m=lienzo(R),TX=R.querySelector('.tx'),BT=R.querySelector('.bt');let vivo=1,t0=0,raf=0,im=null,car=0,apagada=0,nota=0,hold=0,fase=0,ev=[];
 const luego=(f,ms)=>{const i=setTimeout(()=>vivo&&f(),ms);ev.push(i)};
 imgs().then(q=>{im=q}).catch(()=>{});
 const NT=[523,659,784,659,880,784,659,587,523,659,784,1047,880,784,659,0];
 const pinta=n=>{if(!vivo)return;raf=requestAnimationFrame(pinta);if(!t0)t0=n;const t=(n-t0)/1000,{g,W,H}=m,U=min(W/390,H/760),en=sv(tr(t,.5,2.2)),ap=apagada?sale(tr(n,apagada,apagada+700)):0;
  if(!fase&&t>1.2+nota*.62){const f=NT[nota++%16];if(f)S.caja(f)}
  if(hold){car=min(1,(n-hold)/1700);const b=BT.querySelector('.s i');b&&(b.style.transform='scaleX('+car+')');if(car>=1){hold=0;despierta();}}else if(car&&fase<2){car=max(0,car-.04);const b=BT.querySelector('.s i');b&&(b.style.transform='scaleX('+car+')')}
  g.fillStyle='#04040a';g.fillRect(0,0,W,H);const lu=en*(1-ap)*(1-car*.45*(1+sin(t*31)*.5)),cx=W/2,yS=H*.7,cy=H*.435+sin(t*1.5)*7*U,s=104*U;
  for(let i=0;i<54;i++){g.fillStyle=`rgba(200,214,255,${.5*en*(1-ap)*(.45+.55*sin(t*1.6+i*2.1))})`;g.beginPath();g.arc(az(i)*W,az(i+90)*H*.62,(.7+az(i+180))*U,0,7);g.fill()}
  g.save();g.translate(cx,yS);g.scale(1,.3);let q=g.createRadialGradient(0,0,0,0,0,210*U);q.addColorStop(0,`rgba(255,206,110,${.5*lu})`);q.addColorStop(.5,`rgba(200,130,60,${.17*lu})`);q.addColorStop(1,'rgba(160,90,40,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,210*U,0,7);g.fill();g.restore();
  q=g.createRadialGradient(cx,cy,0,cx,cy,230*U);q.addColorStop(0,`rgba(255,226,140,${.62*lu})`);q.addColorStop(.35,`rgba(240,170,70,${.24*lu})`);q.addColorStop(1,'rgba(200,120,40,0)');g.fillStyle=q;g.fillRect(cx-230*U,cy-230*U,460*U,460*U);
  for(let i=0;i<16;i++){const v=(t*.22+az(i+300))%1;g.fillStyle=`rgba(255,236,170,${.85*lu*sin(PI*v)})`;g.beginPath();g.arc(cx+(az(i+330)-.5)*190*U,cy+s*.4+v*120*U,(1+az(i+360)*1.6)*U,0,7);g.fill()}
  if(im){const re=1+sin(t*1.7)*.022,h=172*U,w=h*340/384;const d=(k,x,y,a)=>{g.save();g.globalAlpha=a;g.translate(cx+x,yS+9*U+y);g.scale(1/Math.sqrt(re),re);g.drawImage(k,-w/2,-h*.96,w,h);g.restore()};d(im.r,0,-2.2*U,lu);d(im.n,0,0,en);g.save();g.globalAlpha=.26*lu;g.translate(cx,yS+9*U);g.scale(1/Math.sqrt(re),re);g.drawImage(im.o,9*340,0,340,384,-w/2,-h*.96,w,h);g.restore()}
  corona(g,cx,cy,s,en*(1-ap),sin(t*1.1)*.07);
  if(!fase||fase===1)for(let i=0;i<3;i++){const v=(t*.28+i/3)%1;g.fillStyle=`rgba(207,216,255,${.75*en*sin(PI*v)})`;g.font=`700 ${(13+v*15)*U}px LeyAlmendra,Georgia,serif`;g.fillText('z',cx-62*U-v*40*U+sin(v*7)*6*U,yS-58*U-v*70*U)}
  if(car>0&&hold){const p=1+car*1.6;if(floor(t*p*1.25)!==R._l){R._l=floor(t*p*1.25);S.late(.12+car*.2);o.vib&&navigator.vibrate&&navigator.vibrate(12)}}};
 const di=(L,p)=>{TX.innerHTML=L.map(x=>'<span>'+x+'</span>').join('');[...TX.children].forEach((e,i)=>luego(()=>e.classList.add('on'),p[i]))};
 const boton=(t,c,f)=>{const b=document.createElement('button');b.type='button';if(c)b.className=c;b.innerHTML='<i></i><b>'+t+'</b>';if(f)b.onclick=f;return b};
 const muestra=ms=>{BT.classList.remove('on');luego(()=>BT.classList.add('on'),ms)};
 const pregunta=q=>{fase=0;car=0;hold=0;di(['¿Quieres seguir soñando…','…o quieres despertar?'],q?[60,700]:[1900,4100]);BT.replaceChildren(boton('Seguir soñando','',sigue),boton('Despertar','s',aviso));muestra(q?1100:5400)};
 const aviso=()=>{if(fase)return;fase=1;S.caja(392,.09);di(['Recuerda:','<small>cuando despiertes, no podrás volver aquí en un largo tiempo.</small>'],[80,800]);
  const b=boton('Mantén pulsado para despertar','s'),on=e=>{if(fase!==1||hold)return;e.preventDefault();hold=performance.now()-car*1700},off=()=>{hold=0};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave','blur'].forEach(k=>b.addEventListener(k,off));b.addEventListener('contextmenu',e=>e.preventDefault());
  b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)on(e)});b.addEventListener('keyup',off);
  BT.replaceChildren(boton('Mejor sigo soñando','',()=>pregunta(1)),b);muestra(1900)};
 const fin=()=>{vivo=0;cancelAnimationFrame(raf);ev.forEach(clearTimeout);removeEventListener('resize',m.mide);R.remove()};
 const sigue=()=>{if(fase>1)return;fase=3;BT.classList.remove('on');TX.style.opacity=0;S.nana();R.style.transition='opacity 1.1s';luego(()=>{R.style.opacity=0},500);luego(()=>{fin();o.sigue()},1650)};
 const despierta=()=>{fase=2;apagada=performance.now();BT.classList.remove('on');TX.style.opacity=0;S.apaga();let toca=0,lista=0;
  const abre=()=>{if(!toca||!lista||!vivo)return;cancelAnimationFrame(raf);raf=0;R.style.background='none';R.removeAttribute('id');parpado(m.g,m.W,m.H,0);o.musica&&o.musica();ojos(R,m,MRM()?[[0,0],[.8,1]]:[[0,0],[.45,.13],[.75,0],[1.15,0],[1.6,.3],[1.85,.05],[2.2,.05],[3.6,1]],()=>{fin();o.hecho&&o.hecho()})};
  luego(()=>o.despierta(()=>{lista=1;abre()}),900);luego(()=>{S.rin();o.vib&&navigator.vibrate&&navigator.vibrate([90,60,90,300,90,60,90])},1500);luego(()=>{toca=1;abre()},4100)};
 addEventListener('resize',m.mide);document.body.appendChild(R);pregunta(0);raf=requestAnimationFrame(pinta);return{el:R,fin}};
})();
