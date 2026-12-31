/* Tras el final, la primera vez: el Jardin se deshace alrededor del caballo, le entra sueño y se desmaya; en negro, una voz le llama. Despues sale la pregunta (cine/sueno.js).
   DESMAYO({tone,nz,vib,voz,negro}) sobre el mapa ya puesto (#lvGrid, .lvk) -> {el,quita}. negro(): todo esta en negro (para cambiar lo de debajo); quita(): fuera.
   DESMAYO.vuelve({tone}) -> promesa: el Jardin reaparece casilla a casilla y el caballo se levanta (si eliges seguir soñando). Un toque salta la escena. */
(()=>{'use strict';
const{sin,cos,PI,min,max,abs,hypot,floor,round}=Math,cl=v=>v<0?0:v>1?1:v,tr=(t,a,b)=>cl((t-a)/(b-a)),sv=k=>k*k*(3-2*k),hs=(i,k=0)=>{const v=sin(i*127.1+k*74.7+3.1)*43758.5453;return v-floor(v)};
const carga=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
const lienzo=()=>{const c=document.createElement('canvas'),D=min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*D;c.height=H*D;c.style.cssText='position:absolute;inset:0;width:100%;height:100%';const g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);return{c,g,D,W,H}};
const cosas=()=>[...document.querySelectorAll('#lvGrid>*')].filter(e=>!e.matches('.lvk,.mz,.ms,.tramo,.zs')&&e.getBoundingClientRect().height>0).filter(e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});
/* titulo, avisos y carteles de zona */
const fuera=()=>[...document.querySelectorAll('#tabLevels .lvh,#lvHint,#lvGrid .zs')];
/* el cielo que queda detras */
const cielo=(g,W,H,t,a)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#04040e');q.addColorStop(.6,'#0b0c26');q.addColorStop(1,'#050510');g.globalAlpha=a;g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<70;i++){g.globalAlpha=a*(.25+.6*abs(sin(t*.9+i*2.1)));g.fillStyle='#dfe6ff';g.beginPath();g.arc(hs(i)*W,hs(i,2)*H,.6+hs(i,4)*1.1,0,7);g.fill()}g.globalAlpha=1};
const cuadros=(W,H,cx,cy)=>{const l=W<H?W/6:H/6,nc=Math.ceil(W/l),nf=Math.ceil(H/l)+1,L=[];for(let j=0;j<nf;j++)for(let i=0;i<nc;i++){const x=i*l,y=j*l;L.push({x,y,d:hypot(x+l/2-cx,y+l/2-cy),i,j,k:i+j*nc})}const m=max(...L.map(q=>q.d));L.forEach(q=>q.u=cl(q.d/m*.86+hs(q.k,7)*.14));return{l,L}};
const DUR=17.4;
window.DESMAYO=function(o){
 const R=document.createElement('div');R.style.cssText='position:fixed;inset:0;z-index:99960;overflow:hidden;touch-action:none;cursor:pointer';R.innerHTML='<div class="gr" style="position:absolute;inset:0"></div>';const m=lienzo(),{g}=m;let{W,H,D}=m;R.appendChild(m.c);
 const sal=document.createElement('small');sal.textContent='Toca para saltar';sal.style.cssText='position:absolute;left:0;right:0;bottom:calc(16px + env(safe-area-inset-bottom,0px));text-align:center;font:600 13px system-ui,sans-serif;color:#fff;opacity:0;transition:opacity .6s;pointer-events:none;text-shadow:0 1px 4px #000';R.appendChild(sal);document.body.appendChild(R);
 const gr=R.firstChild,so=(...a)=>{try{o.tone(...a)}catch(_){}},ru=(...a)=>{try{o.nz(...a)}catch(_){}};let vivo=1,raf=0,t0=0,foto=null,I={},nego=0;
 const kk=document.querySelector('.lvk'),im=kk.querySelector('img');let r=im.getBoundingClientRect(),cx=0,h=0,pie=0,C=null;const situa=()=>{cx=r.left+r.width/2;h=min(r.height,r.width*384/340);pie=r.top+r.height/2+h*.485;C=cuadros(W,H,cx,pie-h*.2);C.L.forEach(q=>{q.t=5.6+(1-q.u)*3.6})};situa();
 /* cambia la pantalla a mitad (pantalla completa, girar el movil): se vuelve a medir todo, tambien la foto del mapa. Un fotograma despues, con el mapa ya en su sitio */
 const mide=()=>requestAnimationFrame(()=>{if(!vivo)return;W=innerWidth;H=innerHeight;D=min(2,devicePixelRatio||1);m.c.width=W*D;m.c.height=H*D;g.setTransform(D,0,0,D,0,0);r=im.getBoundingClientRect();situa();foto=null;m.P=null});addEventListener('resize',mide);
 const CO=cosas().map(e=>{const q=e.getBoundingClientRect();return[e,hypot(q.left+q.width/2-cx,q.top+q.height/2-pie)]}).filter(q=>q[1]>r.width*.5).sort((a,b)=>b[1]-a[1]);
 const FU=fuera(),AF=[];let fu=0;let ico=0,ult=-1;
 /* despertador, muy lejos, cada vez un poco mas cerca */
 const rin=v=>{for(let k=0;k<2;k++)for(let i=0;i<4;i++)so(i%2?1760:2093,i%2?1760:2093,.07,v,'square',k*.55+i*.075)};
 const SO=[[.7,()=>rin(.008)],[2.5,()=>{rin(.013);so(300,260,.5,.05,'sine')}],[5.1,()=>rin(.018)],[7.6,()=>{so(420,190,1.1,.06,'sine')}],[8.6,()=>rin(.012)],[11.35,()=>{so(120,42,.4,.32,'sine');ru(.3,600,140,.2);o.vib&&o.vib(50)}],[11.75,()=>so(90,50,.2,.14,'sine')],[14.6,()=>o.voz&&o.voz(1)],[15.9,()=>o.voz&&o.voz(2)]];let si=0;
 const cap=()=>{/* foto del mapa, ya sin nada encima, para que se caiga a trozos */const c=document.createElement('canvas');c.width=W*D;c.height=H*D;const q=c.getContext('2d');q.setTransform(D,0,0,D,0,0);q.fillStyle='#04040e';q.fillRect(0,0,W,H);document.querySelectorAll('#lvGrid img.ms,#lvGrid img.mz').forEach(i=>{const z=i.getBoundingClientRect();if(z.bottom<0||z.top>H||!i.naturalWidth)return;q.drawImage(i,z.left,z.top,z.width,z.height)});q.globalCompositeOperation='saturation';q.fillStyle='#808080';q.fillRect(0,0,W,H);q.globalCompositeOperation='source-over';return c};
 /* que cara pone: [desde, hoja, casilla] */
 const CARA=[[0,'m',0],[.9,'c',5],[2.7,'c',0],[4.6,'c',5],[6.3,'c',6],[11.33,'m',9]];
 const bocadillo=(s,a,b,t,y)=>{if(t<a||t>b)return;const k=sv(tr(t,a,a+.25))*(1-tr(t,b-.3,b));g.save();g.globalAlpha=k;g.font='800 19px Nunito,system-ui,sans-serif';const w=g.measureText(s).width+34,x=min(W-w/2-10,max(w/2+10,cx+w*.12));g.translate(x,y+8*(1-k));g.fillStyle='#fffdf4';g.strokeStyle='#1c1722';g.lineWidth=2.5;g.beginPath();g.roundRect(-w/2,-42,w,42,16);g.fill();g.stroke();g.beginPath();const p=max(-w/2+18,min(w/2-18,cx-x));g.moveTo(p-8,-1.5);g.lineTo(p,12);g.lineTo(p+8,-1.5);g.fill();g.stroke();g.fillRect(p-7,-4,14,4);g.fillStyle='#1c1722';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,-20);g.restore()};
 const pinta=t=>{g.clearRect(0,0,W,H);
  const gs=sv(tr(t,1.6,5.2));gr.style.backdropFilter=gr.style.webkitBackdropFilter=t<5.5&&gs>.01?'grayscale('+gs.toFixed(2)+') brightness('+(1-.12*gs).toFixed(2)+')':'none';
  if(!fu&&t>3.6){fu=1;FU.forEach(e=>{try{AF.push(e.animate([{opacity:1},{opacity:0}],{duration:1300,fill:'forwards'}))}catch(_){}})}
  while(ico<CO.length&&t>2+ico/CO.length*3){const e=CO[ico][0];ico++;try{e.animate([{transform:'none',opacity:1},{transform:'translateY(-8px) scale(1.08)',opacity:1,offset:.35},{transform:'translateY(26px) scale(.2)',opacity:0}],{duration:520,easing:'ease-in',fill:'forwards'})}catch(_){e.style.opacity=0}so(700-ico*14,420-ico*8,.13,.05,'triangle')}
  if(t>=5.4){if(!foto)foto=cap();
   /* se caen las casillas, de lejos a cerca; detras, el cielo */
   cielo(g,W,H,t,1);const q=C.l;for(const c of C.L){if(t<c.t){g.drawImage(foto,c.x*D,c.y*D,q*D,q*D,c.x,c.y,q+.6,q+.6)}}
   for(const c of C.L){const u=tr(t,c.t,c.t+.75);if(u<=0||u>=1)continue;const e=1-u*u*.75;g.save();g.globalAlpha=1-u*u;g.translate(c.x+q/2,c.y+q/2+u*u*q*2.1);g.rotate((hs(c.k,3)-.5)*2.4*u);g.scale(e,e);g.drawImage(foto,c.x*D,c.y*D,q*D,q*D,-q/2,-q/2,q,q);g.restore()}
   const n=C.L.filter(c=>t>=c.t).length;if(n!==ult&&n%4===0){ult=n;so(190-n*.9,90,.12,.05,'sine')}ult=n}
  const re=sv(tr(t,8.4,9.8));if(re>0){/* solo queda el, con un poco de luz */const z=g.createRadialGradient(cx,pie,0,cx,pie,h*1.25);z.addColorStop(0,'rgba(214,222,255,'+.34*re+')');z.addColorStop(1,'rgba(150,160,230,0)');g.save();g.translate(0,pie*.68);g.scale(1,.32);g.fillStyle=z;g.fillRect(cx-h*1.3,pie-h*1.3,h*2.6,h*2.6);g.restore()}
  /* el caballo: duda, se tambalea, bosteza y cae de lado, despacio */
  let c=CARA[0];for(const q of CARA)if(t>=q[0])c=q;const A=(1-tr(t,9.6,10))*(.03*tr(t,2.5,4)+.075*tr(t,5.5,9)),ca=tr(t,9.9,11.35),fa=ca*ca*(1.5-.5*ca),reb=t>11.35?sin(tr(t,11.35,11.8)*PI)*.07:0,ro=sin(t*2.3)*A+sin(t*1.31)*A*.6+0-fa*1.2,ba=1+sin(t*(t>9?1.4:2.4))*.018,w=h*340/384,al=t<.001?1:1;
  g.save();g.globalAlpha=.36*al;g.fillStyle='#050414';g.beginPath();g.ellipse(cx-fa*h*.32,pie-h*.01,w*(.27+fa*.3),h*.055,0,0,7);g.fill();g.globalAlpha=1;const caido=t>=11.33;if(caido)g.translate(cx-h*.3,pie+h*.02-abs(reb)*h*.8);else{const a=w*.25*tr(-ro,0,.5);g.translate(cx-a,pie-h*.02);g.rotate(ro);g.translate(a,0);if(c[1]==='c'&&c[2]===6)g.scale(-1,1)}g.scale(2-ba,ba);const i=I[c[1]];i&&g.drawImage(i,c[2]*340,0,340,384,-w/2,-h*.985,w,h);g.restore();
  if(t>11.9&&t<14.2)for(let i=0;i<3;i++){const v=(t*.35+i/3)%1;g.globalAlpha=.8*sin(PI*v);g.fillStyle='#dfe4ff';g.font='800 '+(14+v*14)+'px Nunito,system-ui,sans-serif';g.fillText('z',cx-h*.62-v*24,pie-h*.5-v*60)}g.globalAlpha=1;
  bocadillo('Qué raro…',3,5.3,t,pie-h*1.12);bocadillo('Tengo sueño…',6.3,8.6,t,pie-h*1.12);
  /* los parpados */
  if(t>11.9){const P=[[11.9,1],[12.4,.22],[12.8,.72],[13.3,.12],[13.7,.46],[14.3,0]];let k=0;for(let i=1;i<P.length;i++)if(t<=P[i][0]){const a=P[i-1],b=P[i];k=a[1]+(b[1]-a[1])*sv(tr(t,a[0],b[0]));break}
   if(k<=.004){g.fillStyle='#04040a';g.fillRect(0,0,W,H);if(!nego){nego=1;sal.style.opacity=0;AF.forEach(a=>a.cancel());o.negro&&o.negro()}}
   else{const e=m.P||(m.P=lienzo());window.SUENO.parpado(e.g,W,H,k);g.drawImage(e.c,0,0,W,H)}}
  if(t>14.4){const vo=(s,a,b)=>{if(t<a||t>b)return;const k=sv(tr(t,a,a+.35))*(1-tr(t,b-.45,b));g.save();g.globalAlpha=k*.92;g.fillStyle='#cfd6f2';g.textAlign='center';g.textBaseline='middle';g.font='italic 700 '+min(38,W*.088)+'px LeyAlmendra,Georgia,serif';g.fillText(s,W/2,H*.45);g.restore()};vo('«Eh…»',14.6,15.8);vo('«Eh. Despierta.»',15.9,17.3)}};
 const quita=()=>{vivo=0;removeEventListener('resize',mide);cancelAnimationFrame(raf);R.remove()},acaba=()=>{if(!vivo)return;vivo=0;removeEventListener('resize',mide);cancelAnimationFrame(raf);if(!nego){nego=1;AF.forEach(a=>a.cancel());o.negro&&o.negro()}g.setTransform(D,0,0,D,0,0);g.globalAlpha=1;g.fillStyle='#04040a';g.fillRect(0,0,W,H);gr.style.backdropFilter=gr.style.webkitBackdropFilter='none';sal.remove();o.fin&&o.fin()};
 const f=n=>{if(!vivo)return;if(!t0)t0=n;const t=(n-t0)/1000;while(si<SO.length&&t>=SO[si][0])SO[si++][1]();pinta(min(t,DUR));if(t>=DUR)return acaba();raf=requestAnimationFrame(f)};
 Promise.all([carga('mapa/marble.webp'),carga('mapa/marble-caras.webp')]).then(([a,b])=>{I={m:a,c:b};if(!vivo)return;kk.style.visibility='hidden';raf=requestAnimationFrame(f);setTimeout(()=>{sal.style.opacity=.7},5600)}).catch(()=>acaba());
 R.addEventListener('pointerdown',e=>{e.stopPropagation();if(t0&&performance.now()-t0>700)acaba()});return{el:R,quita,dbg:{pon:t=>{t0=performance.now()-t*1000;while(si<SO.length&&t>=SO[si][0])si++}}}};
/* seguir soñando: el Jardin vuelve casilla a casilla, de cerca a lejos; el caballo, tumbado, se levanta */
window.DESMAYO.vuelve=function(o){return new Promise(ok=>{const so=(...a)=>{try{o.tone(...a)}catch(_){}},kk=document.querySelector('.lvk'),P=document.querySelector('#lvGrid');if(!kk||!P){ok();return}
 P.style.visibility='hidden';kk.style.zIndex=9;/* renderLevels coloca el mapa un poco despues */setTimeout(()=>{P.style.visibility='';
 const im=kk.querySelector('img');kk.style.animation='none';kk.style.opacity=1;const r=im.getBoundingClientRect(),cx=r.left+r.width/2,pie=r.bottom,R=document.createElement('div'),m=lienzo(),{g,W,H}=m,C=cuadros(W,H,cx,pie),CO=cosas().map(e=>{const q=e.getBoundingClientRect();return[e,hypot(q.left+q.width/2-cx,q.top+q.height/2-pie)]}).sort((a,b)=>a[1]-b[1]);
 R.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:8';const pr=P.getBoundingClientRect();m.c.style.cssText='position:absolute;left:'+(-pr.left)+'px;top:'+(-pr.top)+'px;width:'+W+'px;height:'+H+'px';R.appendChild(m.c);P.appendChild(R);
 CO.forEach(([e])=>{e.style.visibility='hidden'});im.style.transformOrigin='50% 97%';im.style.transform='rotate(-86deg)';let t0=0,k=0,n0=0,pie_=0;C.L.forEach(q=>q.t=1.1+q.u*1.9);
 const f=n=>{if(!t0)t0=n;const t=(n-t0)/1000;g.clearRect(0,0,W,H);
  g.save();g.beginPath();let hay=0;for(const c of C.L){const u=tr(t,c.t,c.t+.32);if(u>=1)continue;hay=1;const l=C.l*(1-u)+.8,d=(C.l+.8-l)/2;g.rect(c.x+d,c.y+d,l,l)}if(hay){g.clip();cielo(g,W,H,t,1)}g.restore();
  const v=C.L.filter(c=>t>c.t).length;if(v>n0+3){n0=v;so(330+v*7,340+v*7,.1,.045,'triangle')}
  while(k<CO.length&&t>1.7+k/CO.length*1.6){const e=CO[k++][0];e.style.visibility='';try{e.animate([{scale:'0'},{scale:'1.18',offset:.7},{scale:'1'}],{duration:320,easing:'ease-out'})}catch(_){}so(520+k*22,780+k*26,.1,.05,'sine')}
  if(t>3&&!pie_){pie_=1;im.animate([{transform:'rotate(-86deg)'},{transform:'rotate(-74deg)',offset:.18},{transform:'rotate(12deg) translateY(-8%)',offset:.62},{transform:'rotate(-5deg)',offset:.82},{transform:'none'}],{duration:850,easing:'ease-in-out'});im.style.transform='';so(262,523,.3,.1,'triangle');so(523,784,.35,.08,'triangle',.35)}
  if(t<4)requestAnimationFrame(f);else{R.remove();im.style.transformOrigin='';kk.style.zIndex='';ok()}};requestAnimationFrame(f)},140)})};
})();
