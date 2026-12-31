/* Las escenas de la historia de la ciudad: CIUESCENA(nombre,{snd}) pinta encima de todo y devuelve una promesa que acaba con la escena.
   cuarto1 (el despertar, por planos: ver despierta), cuarto2 y 3 (picado cenital), calle (en primera persona, a contracorriente), oficina (se juega), pelicula y zarpar (grua). */
window.CIUESCENA=(n,o={})=>new Promise(fin=>{'use strict';
const {sin,cos,min,max,abs,floor,PI,random:rnd,hypot,exp}=Math,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,su=u=>{u=cl(u);return u*u*(3-2*u)},S=o.snd||{},s_=k=>{try{S[k]&&S[k]()}catch(_){}};
const R=document.createElement('div');R.id='ciesc';R.style.cssText='position:fixed;inset:0;z-index:9000;background:#05050d;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none';
R.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><p style="position:absolute;left:50%;bottom:calc(74px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);margin:0;width:min(86vw,560px);text-align:center;color:#f4ead0;font:700 clamp(18px,2.4vw,25px)/1.3 \'Cormorant Garamond\',Georgia,serif;text-shadow:0 2px 8px #000,0 0 3px #000;opacity:0;transition:opacity .35s;pointer-events:none"></p><button style="position:absolute;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));padding:10px 17px;border-radius:20px;border:1px solid #e6c878;background:#0a0a0ad8;color:#f0d794;font:700 15px Nunito,system-ui,sans-serif;cursor:pointer">Saltar</button>';
document.body.appendChild(R);const cv=R.querySelector('canvas'),x=cv.getContext('2d'),P=R.querySelector('p');let W=1,H=1,D=1;const mide=()=>{W=innerWidth;H=innerHeight;D=min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D};mide();addEventListener('resize',mide);
let tx=null;const dice=t=>{if(t===tx)return;tx=t;P.style.opacity=0;if(t)setTimeout(()=>{if(tx===t){P.textContent=t;P.style.opacity=1}},P.textContent&&P.style.opacity!=='0'?180:0)};
let vivo=1;const acaba=()=>{if(!vivo)return;vivo=0;removeEventListener('resize',mide);removeEventListener('keydown',tec);const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;background:#05050d;opacity:0;transition:opacity .28s';R.appendChild(d);requestAnimationFrame(()=>d.style.opacity=1);setTimeout(()=>{fin();R.style.transition='opacity .35s';R.style.opacity=0;setTimeout(()=>R.remove(),360)},300)};
R.querySelector('button').onclick=e=>{e.stopPropagation();acaba()};const tec=e=>{if(e.key==='Escape')acaba()};addEventListener('keydown',tec);
const img=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}),E='ciudad/escenas/',V='.webp?v=1';
/* seguido (cuarto1 con o.sigue): la escena acaba con el primer fotograma del traveling y se queda puesta hasta que CIUINTRO pinta el suyo (CIUPASO) */
const enlaza=()=>{if(!vivo)return;vivo=0;removeEventListener('resize',mide);removeEventListener('keydown',tec);R.querySelector('button').remove();P.remove();let q=0;const f=()=>{if(q)return;q=1;window.CIUPASO=null;R.remove()};window.CIUPASO=f;setTimeout(f,5000);fin()};
/* pinta un fondo con su punto (cx,cy) en el centro de la pantalla */
const fondo=(i,cx,cy,z,g=0,e0)=>{const e=(e0||max(W/i.width,H/i.height))*z,a=W/2/(i.width*e),b=H/2/(i.height*e);if(!g){cx=a<.5?cl(cx,a,1-a):.5;cy=b<.5?cl(cy,b,1-b):.5}x.setTransform(D,0,0,D,0,0);x.translate(W/2,H/2);x.rotate(g);x.scale(e,e);x.drawImage(i,-cx*i.width,-cy*i.height);return e};
const limpia=()=>{x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.filter='none'},velo=a=>{limpia();x.fillStyle='rgba(5,5,13,'+cl(a)+')';x.fillRect(0,0,W,H)},vin=(f=.6)=>{limpia();const g=x.createRadialGradient(W/2,H/2,min(W,H)*.35,W/2,H/2,hypot(W,H)*.56);g.addColorStop(0,'rgba(5,5,13,0)');g.addColorStop(1,'rgba(5,5,13,'+f+')');x.fillStyle=g;x.fillRect(0,0,W,H)};
const una={};const ya=(k,f)=>{if(!una[k]){una[k]=1;f()}};
const ESC={
/* ---- el despertar, en planos cortos: duerme, suena, se sobresalta, bosteza, se enfada, aplasta el despertador, se asoma a la ventana y la camara
   sale por ella hasta el primer fotograma del traveling (ciudad/intro/intro.js). Todo sale de t, en segundos. Los dibujos miden 1920x1080. ---- */
despierta:async()=>{const mv=W<700,[dor,des,lec,man,ven,rel,car,mar,ciu]=await Promise.all([...['dormido','cuarto-1','lecho','manta','ventana','reloj'].map(n=>img(E+n+V)),img('mapa/marble-caras.webp'),img('mapa/marble.webp'),img('ciudad/intro/intro'+(mv?'-m':'')+'.webp?v=1')]);
 if(!dor||!des||!lec||!man||!ven||!rel||!car||!mar)return ESC.cuarto(1);
 const T={abre:1.05,reloj:1.3,susto:1.9,boste:2.55,furia:3.45,salta:3.85,pisa:4,vent:4.75,mira:5.6,corona:6,otra:6.6,sale:7.1,fin:8},RX=1440,RY=688,HU={x:.4996,y:.5026,w:373,h:336};
 /* la camara, en coordenadas del dibujo; devuelve la escala */
 const cam=(cx,cy,z,g=0,sx=0,sy=0)=>{const e=max(W/1920,H/1080)*z,a=W/2/(1920*e),b=H/2/(1080*e);if(!g){cx=a<.5?cl(cx,a,1-a):.5;cy=b<.5?cl(cy,b,1-b):.5}x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.translate(W/2+sx,H/2+sy);x.rotate(g);x.scale(e,e);x.translate(-cx*1920,-cy*1080);return e};
 /* una pieza apoyada en (bx,by): casilla de 340x384, alto h, estirada, girada o en espejo */
 const pz=(i,c,bx,by,h,o={})=>{const w=h*340/384;x.save();x.translate(bx,by);x.rotate(o.g||0);x.scale((o.e?-1:1)*(o.sx||1),o.sy||1);x.drawImage(i,c*340,0,340,384,-w/2,-h*.985,w,h);x.restore()};
 const mue=(u,a=1)=>u<=0?0:a*exp(-5*u)*cos(u*24),luz=(bx,by,r,a)=>{x.fillStyle='rgba(8,8,20,'+a+')';x.beginPath();x.ellipse(bx,by,r,r*.2,0,0,7);x.fill()};
 const rayos=(cx,cy,r0,r1,u,n=11)=>{if(u<=0||u>=1)return;x.save();x.translate(cx,cy);x.strokeStyle='rgba(255,244,214,'+(1-u)+')';x.lineWidth=9*(1-u)+2;x.lineCap='round';for(let k=0;k<n;k++){const a=k/n*2*PI+.2,r=r0+(r1-r0)*u;x.beginPath();x.moveTo(cos(a)*r,sin(a)*r);x.lineTo(cos(a)*(r+(r1-r0)*.45*(1-u)),sin(a)*(r+(r1-r0)*.45*(1-u)));x.stroke()}x.restore()};
 const despertador=(t,rot)=>{const h=132,w=h*447/524,b=t>T.abre&&!rot,q=rot?mue(t-T.pisa,.5):0;luz(RX,RY-3,w*.42,.35);x.save();x.translate(RX+(b?sin(t*95)*2.6:0),RY-(b?abs(sin(t*31))*7:0));x.rotate(b?sin(t*61)*.07:0);x.scale(1+q,1-q);x.drawImage(rel,rot?447:0,0,447,524,-w/2,-h,w,h);x.restore()};
 const timbre=t=>{if(t>T.abre&&t<T.pisa)ya('r'+floor(t*9),()=>S.voz&&S.voz((ac,out)=>{const n=ac.currentTime,g=ac.createGain();g.gain.setValueAtTime(.05,n);g.gain.exponentialRampToValueAtTime(.001,n+.1);g.connect(out);for(const f of floor(t*9)%2?[1870,2490]:[2090,2790]){const q=ac.createOscillator();q.type='triangle';q.frequency.value=f;q.connect(g);q.start(n);q.stop(n+.11)}}))};
 const porrazo=()=>S.voz&&S.voz((ac,out)=>{const n=ac.currentTime,h=(t,a,b,d,v,r)=>{const q=ac.createOscillator(),g=ac.createGain();q.type=t;q.frequency.setValueAtTime(a,n+r);q.frequency.exponentialRampToValueAtTime(b,n+r+d);g.gain.setValueAtTime(v,n+r);g.gain.exponentialRampToValueAtTime(.001,n+r+d);q.connect(g);g.connect(out);q.start(n+r);q.stop(n+r+d+.02)};h('sine',170,42,.28,.3,0);h('square',900,260,.09,.05,0);for(let k=0;k<4;k++)h('triangle',260+k*70,520+k*90,.09,.05*(1-k*.2),.1+k*.09)});
 return t=>{timbre(t);
  if(t<T.reloj){/* 1. duerme; suena y abre los ojos de golpe */
   const u=su(t/T.abre),a=t>T.abre,p=a?1-exp(-14*(t-T.abre)):0;cam(.5,.36-.03*u,1.62+.4*u+.5*p+.012*sin(t*3),(1-u)*.2+(a?0:.0001),a?sin(t*90)*4:0,a?cos(t*77)*3:0);x.drawImage(a?des:dor,0,0,1920,1080);
   /* en el dibujo marcaba otra hora: las seis y media */x.save();x.translate(1235,295);x.rotate(.12);x.fillStyle='#e8dab0';x.beginPath();x.ellipse(0,-.8,15.4,17.2,-.35,0,7);x.fill();x.strokeStyle='#1d1512';x.lineCap='round';x.lineWidth=1.7;x.beginPath();x.moveTo(0,0);x.lineTo(0,14);x.stroke();x.lineWidth=2.5;x.beginPath();x.moveTo(0,0);x.lineTo(-2.7,8.6);x.stroke();x.restore();
   if(!a){x.fillStyle='#f4ead0';x.font="700 34px 'Cormorant Garamond',Georgia,serif";for(let k=0;k<3;k++){const q=(t*.75+k/3)%1;x.globalAlpha=sin(q*PI)*.85;x.save();x.translate(1040+q*70+sin(q*7)*9,235-q*95);x.scale(.6+q*.9,.6+q*.9);x.fillText('z',0,0);x.restore()}}
   vin(.7);velo(1-t*2.6);dice('')}
  else if(t<T.susto){/* 2. el despertador, de cerca */
   const u=(t-T.reloj)/(T.susto-T.reloj);cam(.75,.578,3+.5*su(u),0,sin(t*83)*3,cos(t*71)*3);x.drawImage(lec,0,0,1920,1080);despertador(t);rayos(RX,RY-70,74,120,(u*3)%1,13);vin(.6);dice('Las seis y media.')}
  else if(t<T.salta){/* 3. en la cama: susto, bostezo y enfado */
   const a=t-T.susto,b=t-T.boste,c=t-T.furia,sus=b<0,bos=!sus&&c<0,y0=885,h=530;cam(.5+(c>0?.07*su(c/.3):0),.52-(sus?.05*exp(-5*a):0),1.3+.1*su(a/2)+(sus?.25*exp(-7*a):0),0,sus?sin(t*88)*9*exp(-5*a):0,0);x.drawImage(lec,0,0,1920,1080);despertador(t);
   if(sus){const v=1-exp(-13*a),q=mue(a,.2);pz(car,0,960+sin(t*70)*5*exp(-3*a),y0+430*(1-v)-90*sin(cl(a/.42)*PI),h,{sx:1-q-.1*exp(-6*a),sy:1+q+.16*exp(-6*a)});rayos(960,560,250,430,a/.4)}
   else if(bos){const u=b/(T.furia-T.boste),q=sin(cl(u*1.25)*PI);pz(u<.78?car:mar,u<.78?6:7,960-14*q,y0+8*(1-q),h,{sy:1+.1*q,sx:1-.05*q,g:-.07*q})}
   else{const u=c/(T.salta-T.furia),agacha=su(cl((u-.35)/.3)),sube=cl((u-.72)/.28);pz(car,4,960+26*agacha,y0+46*agacha-900*sube*sube,h,{e:1,sy:1-.14*agacha+.35*sube,sx:1+.1*agacha-.12*sube,g:.05*agacha});if(u>.7)ya('sa',()=>s_('salto'))}
   x.drawImage(man,0,700);vin(.55);dice(b<.5?'Las seis y media.':'')}
  else if(t<T.vent){/* 4. cae encima del despertador, como una pieza */
   const a=t-T.pisa,u=su(a/.4),k=a>0?exp(-9*a):0;cam(.75,.578-.215*u,3.1-1.2*u,0,sin(t*97)*16*k,cos(t*83)*16*k);x.drawImage(lec,0,0,1920,1080);despertador(t,a>0);
   if(a<=0){const q=cl(1+a/(T.pisa-T.salta));pz(mar,0,RX,RY-105-620*(1-q),500,{sy:1.18,sx:.9})}
   else{const q=mue(a,.24);pz(a<.3?car:car,a<.26?4:7,RX,RY-66,500,{e:a<.26,sx:1+q,sy:1-q});rayos(RX,RY-60,90,260,a/.35,14);ya('po',()=>{porrazo();s_('cae')});
    for(let i=0;i<7;i++){const an=-PI*(.12+.76*i/6),v=330+i%3*90;x.save();x.translate(RX+cos(an)*v*a*1.5,RY-40+sin(an)*v*a*1.7+900*a*a);x.rotate(a*(9+i));x.globalAlpha=cl(2.4-a*3.4);x.strokeStyle='#2b1d16';x.fillStyle=i%2?'#b98350':'#cfc7b4';x.lineWidth=2.5;x.beginPath();x.arc(0,0,i%3?4:6,0,7);x.fill();x.stroke();x.restore()}x.globalAlpha=1}
   vin(.55);dice('')}
  else{/* 5. a saltos hasta la ventana, mira la corona del perchero, mira fuera y la camara sale */
   const a=t-T.vent,u=cl(a/(T.mira-T.vent)),n=min(2,floor(u*3)),f=u*3-n,X=q=>600+120*q,bx=u<1?X(n+su(f)):960,al=u<1?sin(f*PI)*105:0,by=1012,h=450,p=cl((t-T.sale)/(T.fin-T.sale)),pe=p*p*(3-2*p)*.35+p*p*p*.65,b0=max(W/1920,H/1080),z0=1.1+.12*su(a/2),z1=max(W/HU.w,H/HU.h)/b0*1.12,z=z0*Math.pow(z1/z0,pe),cx=.36+(HU.x-.36)*su(a/1.05);
   const cor=t>T.corona&&t<T.otra,mc=cor||t>=T.otra?su((t-T.corona)/.18)*(1-su((t-T.otra)/.25)):0,cxx=cx-(W<H?.135:.07)*mc,A=W/2/(1920*b0*z),cX=A<.5?cl(cxx,A,1-A):.5,e=b0*z;
   /* la ciudad, por el hueco: es el primer fotograma del traveling, y acaba llenando la pantalla */
   limpia();x.fillStyle='#0d1730';x.fillRect(0,0,W,H);const hx=W/2+(HU.x-cX)*1920*e,B=H/2/(1080*e),cY=B<.5?cl(HU.y,B,1-B):.5,hy=H/2+(HU.y-cY)*1080*e,kk=min(1,max(HU.w*e/W,HU.h*e/H)*1.05);
   if(ciu){const k=mv?.5:1,s0=max(W/2688,H/2000);x.imageSmoothingQuality='high';x.drawImage(ciu,(1344-W/2/s0)*k,0,W/s0*k,H/s0*k,(kk<1?hx:W/2)-W*kk/2,(kk<1?hy:H/2)-H*kk/2,W*kk,H*kk)}
   cam(cxx,HU.y,z);x.drawImage(ven,0,0,1920,1080);
   {const g=cl(mc*1.3);if(g>.02){x.globalCompositeOperation='lighter';const q=x.createRadialGradient(498,446,0,498,446,120);q.addColorStop(0,'rgba(255,205,90,'+.5*g+')');q.addColorStop(1,'rgba(255,205,90,0)');x.fillStyle=q;x.fillRect(370,320,260,260);x.globalCompositeOperation='source-over'}}
   if(p<.85){const q=u<1?0:mue(t-T.mira,.09),alza=su((t-T.otra)/.35),c=u<1?2:cor?3:4,su_=u<1&&f<.16?.12*(1-f/.16):0,m=1+pe*3.2;x.translate(bx,by+pe*2300);x.scale(m,m);luz(0,0,h*.2*(1-al/320),.34);pz(mar,c,0,-al,h,{sx:1+q+su_-.03*alza,sy:1-q-su_+.05*alza+.008*sin(t*3.4),g:u<1?.07*sin(f*PI):0});x.globalAlpha=1}
   if(u<1)ya('h'+n,()=>s_(n?'salto':'cae'));else ya('hf',()=>s_('cae'));if(cor)ya('co',()=>s_('mone'));
   vin(.55*(1-pe));if(p>=1&&ciu){limpia()}if(P.style.top!=='9%'){P.style.bottom='auto';P.style.top='9%'}dice(t>T.mira+.1&&t<T.sale+.25?'Otra vez ese sueño. El de la corona.':'');if(t>=T.fin)return ciu&&o.sigue?2:1}}},
/* ---- picado: entramos por la claraboya girando y acabamos en su cara ---- */
cuarto:async k=>{const i=await img(E+'cuarto-'+k+V);if(!i)return null;const T=[['Las seis y media.','Otra vez ese sueño. El de la corona.'],['He vuelto a dibujarlo dormido.','Todo sale en L. Siempre en L.'],['La cama está vacía.','Ya no hace falta despertador.']][k-1],vac=k===3;
 return t=>{const u=1-Math.pow(1-cl(t/3.1),3),su_=t>3&&t<4.5&&!vac?sin(t*70)*.0016:0;fondo(i,.5+su_,vac?.45-.2*su(t/6):.46-.15*u,1+1.05*u+.1*su((t-3)/4),(1-u)*.75);vin(.72);velo(1-t*2.2);
  if(!vac&&t>3&&t<4.5)ya('al'+floor(t*3),()=>s_('pita'));if(t>3.1)dice(t<5.4?T[0]:T[1]);if(t>8)return 1}},
/* ---- en primera persona: todos vienen de frente y tu vas al reves ---- */
calle:async()=>{const[i,...I]=await Promise.all([img(E+'calle'+V),img('ciudad/pers/oficinista.webp'),img('ciudad/vec/1.webp'),img('ciudad/vec/3.webp'),img('ciudad/vec/8.webp')]);if(!i)return null;const G=I.filter(Boolean),L=[],VP=.665,N=54;for(let k=0;k<N;k++)L.push({X:(k%9-4)*.82+(rnd()-.5)*.3,Z:.8+k*.36+rnd()*.2,i:G[rnd()<.74?0:1+floor(rnd()*(G.length-1))]||G[0],h:1.18+rnd()*.14});let cx=0,ca=0,t0=0,go=0;
 return t=>{const dt=min(.05,t-t0);t0=t;const sal=t>5.6&&t<7.6,a=t<5.6?0:t<6.1?-su((t-5.6)/.5)*.9:t<6.9?-.9:-.9+su((t-6.9)/.6)*.9;cx=a;const paso=abs(sin(t*5.4)),v=(sal?3.4:1.55);ca+=dt*v;go*=Math.pow(.02,dt);
  const z=1.02+.018*t,e=fondo(i,.5+cx*.035,.5+.012*paso,z,sin(t*2.7)*.006+go*.02),f=min(W,H)*.95+max(W,H)*.12,hx=W/2-cx*18,hy=H/2+(VP-.5-.012*paso)*i.height*e;limpia();
  for(const p of L){p.Z-=dt*v;if(p.Z<.28){p.Z+=N*.36;p.X=(floor(rnd()*9)-4)*.82+(rnd()-.5)*.3}}
  L.sort((a,b)=>b.Z-a.Z);for(const p of L){let X=p.X-cx*1.1;if(p.Z<2.1&&abs(X)<.62){X=X<0?-.62-(2.1-p.Z)*.16:.62+(2.1-p.Z)*.16;if(p.Z<.75&&!p.c){p.c=1;go=X<0?1:-1;if(rnd()<.5)s_('uy')}}else if(p.Z>3)p.c=0;
   const q=f/p.Z,h=p.h*q,w=h*p.i.width/p.i.height,b=abs(sin(t*4.2+(p.X>0?0:.1)))*.035*q,px=hx+X*q,py=hy+1.12*q-b;if(px+w<0||px-w>W)continue;x.globalAlpha=cl((p.Z-.3)*2.4)*cl((14-p.Z)/4);x.drawImage(p.i,px-w/2,py-h,w,h);if(p.Z>3){x.globalAlpha*=cl((p.Z-3)/12)*.0}}
  x.globalAlpha=1;vin(.6);velo(max(1-t*2.4,(t-8.6)/.5));dice(t<.7?'':t<3?'Todos en la misma dirección.':t<5.4?'Todos al mismo paso.':t<8.3?'Yo ya no sé andar recto.':'');if(sal)ya('s',()=>s_('salto'));if(t>9.1)return 1}},
/* ---- la oficina: hay que rellenar casillas, y salen en L ---- */
oficina:async()=>{const[i,pr]=await Promise.all([img(E+'oficina'+V),img('mapa/primo-s.webp')]);if(!i)return null;const X0=694,Y0=326,C=106.6,M=[],SE=o.sellada;let tf=0,la=-1,e=1;
 /* sellada = reglas del Formulario 27-B: la hoja sale con sus numeros y los seis sellos ya puestos, y entra directamente el Primo */
 if(SE){SE.cam.forEach(q=>M.push([...q,-9]));tf=.01}
 if(o.hecho&&!SE){M.push(...[[0,0],[2,1],[1,3],[3,4],[4,2],[3,0]].map(q=>[...q,0]));tf=.01}
 const cel=(a,b)=>[(a-W/2)/e+i.width*.5,(b-H/2)/e+i.height*.545],L=(p,q)=>{const a=abs(p[0]-q[0]),b=abs(p[1]-q[1]);return a*b===2};
 R.addEventListener('pointerdown',ev=>{if(M.length>=6||la<0)return;const[a,b]=cel(ev.clientX,ev.clientY),c=(a-X0)/C-.5,f=(b-Y0)/C-.5;if(c<-1||f<-1||c>5||f>5)return;let m=null,d=9;for(let u=0;u<5;u++)for(let w=0;w<5;w++){if(M.some(q=>q[0]===u&&q[1]===w)||M.length&&!L(M[M.length-1],[u,w]))continue;const g=hypot(u-c,w-f);if(g<d){d=g;m=[u,w,la]}}if(m){M.push(m);s_('cae');if(M.length===6)tf=la}});
 return t=>{la=t;const e0=min(max(W/i.width,H/i.height),W*.94/590,SE?(H-190)/(i.height*.545):9);x.setTransform(D,0,0,D,0,0);x.fillStyle='#1b1512';x.fillRect(0,0,W,H);e=fondo(i,.5,.545,1,0,e0);if(SE||e0<max(W/i.width,H/i.height)){e=e0;x.setTransform(D,0,0,D,0,0);x.fillStyle='#1b1512';x.fillRect(0,0,W,H);x.translate(W/2,H/2);x.scale(e,e);x.drawImage(i,-.5*i.width,-.545*i.height)}else e=e0;
  limpia();x.translate(W/2,H/2);x.scale(e,e);x.translate(-.5*i.width,-.545*i.height);const ce=q=>[X0+(q[0]+.5)*C,Y0+(q[1]+.5)*C];if(SE){x.textAlign='center';x.textBaseline='middle';x.fillStyle='#3b2f22';x.font='700 53px "Courier New",monospace';SE.num.forEach((F,w)=>F.forEach((v,u)=>x.fillText(v,...ce([u,w]))))}x.lineCap=x.lineJoin='round';
  for(let k=1;k<M.length;k++){const a=ce(M[k-1]),b=ce(M[k]),u=cl((t-M[k][2])/.35),lar=abs(a[0]-b[0])>abs(a[1]-b[1]),c=lar?[b[0],a[1]]:[a[0],b[1]],l1=2,l=u*3;x.strokeStyle='rgba(178,46,40,.75)';x.lineWidth=7;x.beginPath();x.moveTo(...a);const v=cl(l/l1);x.lineTo(a[0]+(c[0]-a[0])*v,a[1]+(c[1]-a[1])*v);if(l>l1)x.lineTo(c[0]+(b[0]-c[0])*(l-l1),c[1]+(b[1]-c[1])*(l-l1));x.stroke()}
  for(const m of M){const[a,b]=ce(m),u=cl((t-m[2])/.16),q=2.1-1.1*u;x.save();x.translate(a,b);x.rotate(-.12+m[0]*.05);x.scale(q,q);x.globalAlpha=u*.88;x.strokeStyle='#b22e28';x.fillStyle='#b22e28';x.lineWidth=5;x.beginPath();x.arc(0,0,SE?40:35,0,7);x.stroke();x.font='52px serif';x.textAlign='center';x.textBaseline='middle';if(!SE)x.fillText('\u265E',0,3);x.restore()}
  if(M.length&&M.length<6){const p=M[M.length-1];x.globalAlpha=.16+.12*sin(t*5);x.fillStyle='#b22e28';for(let u=0;u<5;u++)for(let w=0;w<5;w++)if(L(p,[u,w])&&!M.some(q=>q[0]===u&&q[1]===w))x.fillRect(X0+u*C+5,Y0+w*C+5,C-10,C-10);x.globalAlpha=1}
  const q=tf?t-tf:0;if(tf){velo(.42*su((q-.8)/.6));if(pr){const h=min(H*.44,W*.8),w=h*pr.width/pr.height,y=H-(h*.93)*su((q-1)/.5)+4*sin(t*5)*(q>1.5);limpia();x.drawImage(pr,W/2-w/2,y-H*.0,w,h)}P.style.bottom='auto';P.style.top='7%'}
  else vin(.35);velo(max(1-t*2.2,(q-10.2)/.5));
  dice(!tf?(!M.length?'Formulario 27-B. Marca seis casillas.':M.length<3?'Seis casillas. Las que quieras.':M.length<6?'¿Por qué me salen en L?':''):q<1.3?'':q<4?'«¿Otra vez con lo del viaje, primo?»':q<7?'«Si estuviste tres semanas con fiebre.»':q<10?'«Anda, vete al cine. Echan una antigua.»':'');if(tf&&q>1.2)ya('p',()=>s_('hola'));if(q>10.8)return 1}},
/* ---- la pelicula antigua ---- */
pelicula:async()=>{const[f,b,t_,ve]=await Promise.all([img('cine/desierto-w.webp'),img('cine/bandidos.webp'),img('mapa/toon.webp'),img('ciudad/pers/vera.webp')]);if(!f)return null;const ru=[];for(let k=0;k<60;k++)ru.push([rnd(),rnd(),rnd()]);
 return t0=>{const t=floor(t0*12)/12;limpia();x.fillStyle='#07070c';x.fillRect(0,0,W,H);const pw=min(W*.94,H*1.05),ph=pw*.62,px=(W-pw)/2,py=H*.4-ph/2+(rnd()<.06?2:0);x.save();x.beginPath();x.roundRect(px,py,pw,ph,10);x.clip();x.filter='grayscale(1) contrast(1.08)';
  const fh=ph*1.5,fw=fh*f.width/f.height,de=cl(t/15);x.drawImage(f,px-(fw-pw)*de,py-ph*.42,fw,fh);
  const su0=py+ph*.9,z=1+.9*su((t-6.2)/2.4),cxx=px+pw*.27;x.translate(cxx,su0-ph*.2);x.scale(z,z);x.translate(-cxx,-(su0-ph*.2));
  if(b)[[0,.64,0],[1,.79,.3],[2,.92,.7]].forEach(([r,u,d])=>{const h=ph*.5,w=h*440/430,y=su0-h*.94-abs(sin(t*9+d*4))*ph*.035;x.drawImage(b,880,r*430,440,430,px+pw*(u+.012*sin(t*3+d*7))-w/2,y,w,h)});
  if(t_){const h=ph*.5,w=h*340/384,y=su0-h*.97-abs(sin(t*7))*ph*.07;x.drawImage(t_,340,0,340,384,px+pw*(.27+.02*sin(t*2))-w/2,y,w,h)}
  x.restore();x.save();x.beginPath();x.roundRect(px,py,pw,ph,10);x.clip();x.globalAlpha=.1+.07*rnd();x.fillStyle='#000';x.fillRect(px,py,pw,ph);x.globalAlpha=.3;x.fillStyle='#e9e4d6';for(let k=0;k<9;k++)x.fillRect(px+rnd()*pw,py+rnd()*ph,1.6,1.6);x.globalAlpha=.18;for(let k=0;k<2;k++)x.fillRect(px+((ru[k][0]+floor(t*3)*ru[k+5][1])%1)*pw,py,1,ph);const g=x.createRadialGradient(W/2,py+ph/2,ph*.3,W/2,py+ph/2,pw*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.75)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(px,py,pw,ph);x.restore();
  /* resplandor y butacas */limpia();x.globalCompositeOperation='lighter';const q=x.createRadialGradient(W/2,py+ph,0,W/2,py+ph,pw*.8);q.addColorStop(0,'rgba(150,150,165,'+(.13+.03*rnd())+')');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,W,H);limpia();
  const n=W<700?5:9,bw=W/n;for(let r=0;r<2;r++)for(let k=-1;k<=n;k++){const X=(k+.5+(r?.5:0))*bw,Y=H*(.79+r*.12);x.fillStyle=r?'#08080e':'#101019';x.beginPath();x.roundRect(X-bw*.42,Y,bw*.84,H*.3,bw*.2);x.fill()}
  {const h=min(H*.2,170);x.fillStyle='#05050a';x.save();x.translate(W/2,H*.84);x.beginPath();x.moveTo(-h*.2,0);x.quadraticCurveTo(-h*.24,-h*.5,-h*.17,-h*.62);x.lineTo(-h*.2,-h*.86);x.lineTo(-h*.06,-h*.7);x.lineTo(h*.06,-h*.7);x.lineTo(h*.2,-h*.86);x.lineTo(h*.17,-h*.62);x.quadraticCurveTo(h*.24,-h*.5,h*.2,0);x.fill();x.restore()}
  if(ve&&t0>10){const h=min(H*.3,250),w=h*ve.width/ve.height;x.globalAlpha=su((t0-10)/.5);x.drawImage(ve,W-w-W*.05,H*.9-h,w,h);x.globalAlpha=1}
  velo(max(1-t0*1.4,(t0-14.4)/.6));dice(t0<1.5?'':t0<4?'Los bandidos. El desierto.':t0<6.4?'Un momento.':t0<9.6?'Ese caballo soy yo.':t0<10.4?'':t0<14.2?'«Esa película tiene cien años, cielo.»':'');if(t0>10.4)ya('v',()=>s_('hola'));if(t0>15)return 1}},
/* ---- la grua del final ---- */
zarpar:async()=>{const i=await img(E+'zarpar'+V);if(!i)return null;return t=>{const u=su(t/7),w=su((t-6.5)/5);fondo(i,.19+(.5-.19)*u,(.72-.2*u)-(.3)*w,2.5-1.0*u-.35*w);
  {const a=max(0,sin(t*3.1))*((t>1.2&&t<1.9)||(t>2.4&&t<3.1)?1:0);if(a>.02&&t<4){velo(0);x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,190,90,'+a*.13+')';x.fillRect(0,0,W,H)}}
  vin(.6);velo(max(1-t*1.2,(t-15.2)/1));dice(t<.8?'':t<3.8?'El faro parpadea dos veces.':t<7?'En la madera de la barca hay una L tallada. Es de mi herradura.':t<10.4?'Yo ya había estado aquí.':'');
  if(t>11){limpia();x.globalAlpha=su((t-11)/1.2)*(1-cl((t-15)/.8));x.fillStyle='#f0dfb4';x.textAlign='center';x.shadowColor='#000';x.shadowBlur=14;x.font='700 '+min(64,W*.13)+"px 'Cormorant Garamond',Georgia,serif";x.fillText('La Isla',W/2,H*.36);x.font='600 '+min(24,W*.05)+"px 'Cormorant Garamond',Georgia,serif";x.fillText('Continuará',W/2,H*.36+min(44,W*.1));x.shadowBlur=0}
  if(t>16.4)return 1}}
};
const k=/^cuarto(\d)$/.exec(n);(n==='cuarto1'?ESC.despierta():k?ESC.cuarto(+k[1]):ESC[n]()).then(f=>{if(!f){acaba();return}const t0=performance.now(),b=t=>{if(!vivo)return;let r;try{r=f(o.t!==undefined?o.t:max(0,(t-t0)/1000))}catch(e){console.error(e);r=1}if(r===2)enlaza();else if(r)acaba();else requestAnimationFrame(b)};window.CIESC=window.CIESC||{};CIESC.f=f;requestAnimationFrame(b)}).catch(e=>{console.error(e);acaba()})});
