/* El final de la Pelicula: con la esfera en el proyector, la pantalla ensena el Jardin a color. El caballo sale del disfraz de Dibujo, cruza la pantalla
   y la pelicula se quema: por el agujero se ve ya el mapa de verdad. FINALC({raiz,ac,out,snd,mus,piel,monta,fin,ojos}) (ojos: sin quemar la pelicula) */
window.FINALC=function(o){
'use strict';const R_=o.raiz;R_.innerHTML='<canvas class="L-c"></canvas><div class="L-sal">saltar</div>';
const cv=R_.querySelector('.L-c'),sal=R_.querySelector('.L-sal'),x=cv.getContext('2d'),{sin,cos,PI,abs,floor,min,max,hypot,random:rnd}=Math;
/* ---------- sonido ---------- */
const SO=(()=>{const A=o.ac||null;let M,mus=null;if(A){M=A.createGain();M.gain.value=o.snd?.85:0;M.connect(o.out||A.destination)}
 const T=(f,d,v,q={})=>{if(!A)return;const n=A.currentTime+(q.r||0),s=A.createOscillator(),g=A.createGain();s.type=q.t||'sine';s.frequency.setValueAtTime(f,n);if(q.a)s.frequency.exponentialRampToValueAtTime(q.a,n+d);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+(q.at||.006));g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(g);g.connect(M);s.start(n);s.stop(n+d+.03)};
 let RU=null;const ru=()=>{if(RU)return RU;RU=A.createBuffer(1,A.sampleRate,A.sampleRate);const b=RU.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=rnd()*2-1;return RU};
 const N=(d,v,f,q=1,r=0,a,ty)=>{if(!A)return;const n=A.currentTime+r,s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=ru();s.loop=true;l.type=ty||'bandpass';l.frequency.setValueAtTime(f,n);if(a)l.frequency.exponentialRampToValueAtTime(a,n+d);l.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(l);l.connect(g);g.connect(M);s.start(n,rnd()*.5);s.stop(n+d+.02)};
 const hz=m=>440*Math.pow(2,(m-69)/12);
 // vals de despedida en do mayor
 const AC=[[48,[64,67]],[45,[60,64]],[41,[60,65]],[43,[59,65]]],ME=[76,0,79,84,0,83,81,0,77,79,0,74];
 const nota=(i,r)=>{const c=AC[floor(i/3)%4],b=i%3;if(b===0)T(hz(c[0]),.5,.2,{t:'triangle',r});else c[1].forEach(m=>T(hz(m),.22,.06,{t:'triangle',r}));const m=ME[i%12];if(m){T(hz(m),.75,.1,{r,at:.012});T(hz(m)*2,.4,.025,{r})}};
 return{
  aplauso:(d=2,v=.05)=>{for(let i=0;i<d*26;i++)N(.035,v*(.5+rnd()),1100+rnd()*1500,1.4,rnd()*d)},
  plop:()=>{T(240,.16,.34,{a:900});N(.12,.2,1800)},salto:()=>{T(260,.2,.2,{a:640});N(.1,.08,1500)},cae:()=>{T(150,.13,.36,{a:62});N(.08,.2,480)},
  ting:()=>[2093,2637,3136].forEach((f,i)=>T(f,.6,.06,{r:i*.06})),
  cruza:()=>{for(let i=0;i<16;i++)T(392*Math.pow(1.0595,[0,4,7,12,16,19,24,28][i%8]+(i>7?3:0)),.7,.075,{r:i*.04});N(1.1,.22,500,.6,0,5200);T(98,1,.3,{a:196})},
  fin:()=>[[60,64,67],[65,69,72],[67,71,74],[72,76,79,84]].forEach((c,i)=>c.forEach(m=>T(hz(m),i>2?1.8:.5,.1,{r:i*.3,t:'triangle',at:.02}))),
  atasca:()=>{for(let i=0;i<9;i++)N(.03,.5,900+i*60,1,i*.055);T(420,.7,.12,{t:'sawtooth',a:60,r:.1})},
  quema:()=>{N(1.7,.34,900,.4,0,3200);for(let i=0;i<38;i++)N(.02,.2+rnd()*.35,1800+rnd()*3000,1.2,rnd()*1.6);T(70,1.4,.28,{a:42})},
  musica(p){if(!!p===!!mus)return;clearInterval(mus);mus=null;if(!p||!A||!o.snd||!o.mus)return;let i=0,n=A.currentTime+.1;mus=setInterval(()=>{if(document.hidden){n=A.currentTime+.1;return}while(n<A.currentTime+.25){nota(i,max(0,n-A.currentTime));i++;n+=.23}},60)},
  corta(){clearInterval(mus);mus=null;if(M)try{M.gain.setTargetAtTime(0,A.currentTime,.12);setTimeout(()=>M.disconnect(),700)}catch(e){}}}})();
/* ---------- dibujos ---------- */
const im=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
const gris=i=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const q=c.getContext('2d');q.drawImage(i,0,0);q.globalCompositeOperation='saturation';q.fillStyle='#808080';q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='destination-in';q.drawImage(i,0,0);return c};
let SA={},TO,JA,CO={},GR={};const pl=o.piel,TK='SENW12345678'.split('');
const sala=async a=>SA[a]||(SA[a]=await im('mapa/sala'+(a?'-w':'')+'.webp'));
// vistas del caballo: hoja de dibujos (k) o vistas sueltas (src)
const vista=k=>pl.k?(pl.k.includes(k)?k:'S'):({S:'S',E:'E',N:'N',W:'W',V:'S',G:'S',J:'E',L:'S'})[k]||'S';
const carga=Promise.all([im('mapa/toon.webp'),im('mapa/1-jardin.webp'),sala(innerWidth>innerHeight?1:0),pl.k?im(pl.u).then(i=>{CO.h=i;GR.h=gris(i)}):Promise.all(['S','E','N','W'].map(k=>im(pl.src[k]).then(i=>{CO[k]=i;GR[k]=gris(i)})))]).then(r=>{TO=r[0];JA=r[1];talla()});
/* ---------- sitio ---------- */
// p: pantalla [x,y,w,h]; h: [y,alto,y,alto] del muneco cerca y en el escenario
const SI=[{w:1080,h:1917,p:[347,349,381,249],a:[400,1140],b:[700,1160],m:[600,930],e:[540,706],al:[1140,440,706,215],z:[552,960]},
          {w:1600,h:896,p:[619,144,373,190],a:[660,655],b:[930,665],m:[840,520],e:[806,398],al:[655,262,398,130],z:[800,430]}];
let S=SI[0],W=0,H=0,D=1,K=1,CA={k:1,x:540,y:960};
function talla(){W=R_.clientWidth||innerWidth;H=R_.clientHeight||innerHeight;D=min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;const a=W>H?1:0,c=S!==SI[a];S=SI[a];K=max(W/S.w,H/S.h);if(!SA[a])sala(a).catch(()=>{});if(c&&A){A.c=S.a[0];A.f=S.a[1]}}
let A=null,B=null;S=SI[innerWidth>innerHeight?1:0];addEventListener('resize',talla);
const alto=y=>{const h=S.al;return h[3]+(h[1]-h[3])*(y-h[2])/(h[0]-h[2])};
const cen=()=>{const z=K*CA.k,a=W/2/z,b=H/2/z;return[a*2>=S.w?S.w/2:max(a,min(S.w-a,CA.x)),b*2>=S.h?S.h/2:max(b,min(S.h-b,CA.y)),z]};
const P=(a,b)=>{const[c,d,z]=cen();return[(a-c)*z+W/2,(b-d)*z+H/2]};
/* ---------- tiempo ---------- */
let vivo=true,T=0,AN=[],gen=0,esta='carga',tie=0;const su=t=>t*t*(3-2*t),an=(d,f)=>new Promise(r=>AN.push({t:0,d,f,r})),esp=d=>an(d,()=>{});
const cam=(k,c,f,d)=>{const a={...CA};return an(d,p=>{const e=su(p);CA={k:a.k*Math.pow(k/a.k,e),x:a.x+(c-a.x)*e,y:a.y+(f-a.y)*e}})};
let PO=[],luz=1,den=0,anillo=0,gema=0,txt=0,atas=0,que=0,dentro=null,nieve=0;
const polvo=(c,f,n=7,col='#f4f0e6')=>{const w=alto(f)*.42;for(let i=0;i<n;i++)PO.push({c,f,a:rnd()*6.28,v:w*(.5+rnd()),t:0,l:.4+rnd()*.35,s:w*(.12+rnd()*.14),col})};
const mu=(t,k,c,f)=>({t,k,c,f,y:0,sx:1,sy:1,ro:0,op:1,tem:0,es:1});
const brinca=(m,c,f,al=.4,d=.32)=>{const a=[m.c,m.f];return an(d,p=>{m.c=a[0]+(c-a[0])*p;m.f=a[1]+(f-a[1])*p;m.y=sin(p*PI)*al;m.sy=p<.15?.88:1.05;m.sx=p<.15?1.1:.97}).then(()=>{m.y=0;m.sx=m.sy=1;an(.14,p=>{m.sy=1-.15*sin(p*PI);m.sx=1+.12*sin(p*PI)})})};
/* ---------- guion ---------- */
async function guion(){const g=gen,ok=()=>{if(g!==gen)throw 0};esta='va';sal.classList.add('on');const p=S.p,cx=p[0]+p[2]/2,cy=p[1]+p[3]/2;
 A=mu('toon','N',...S.a);A.c=S.z[0];CA={k:2.5,x:cx,y:cy};
 try{SO.musica(1);SO.aplauso(1.6,.04);await cam(1,S.z[0],S.z[1],1.9);ok();
  // el caballo sale del disfraz de Dibujo
  A.k='S';await esp(.35);ok();A.k='7';A.tem=1;SO.salto();await esp(.55);ok();A.tem=0;SO.plop();tie=.15;polvo(A.c,A.f-alto(A.f)*.3,16);
  B=mu('yo','S',A.c,A.f);B.op=1;brinca(A,S.a[0],S.a[1],.3,.36);await brinca(B,S.b[0],S.b[1],.55,.46);ok();SO.cae();polvo(B.c,B.f,6);A.k='S';await esp(.3);ok();
  // se despiden: el Dibujo se queda con la corona
  A.k='E';B.k='W';await esp(.5);ok();A.k='8';await esp(.75);ok();B.k='V';SO.salto();an(.6,p=>{B.y=abs(sin(p*PI*2))*.16;if(p>=1&&B.k==='V')B.k='W'});await esp(.45);ok();A.k='1';an(.7,p=>{gema=sin(p*PI)});SO.ting();await esp(.6);ok();A.k='5';await esp(.55);ok();
  // corre hacia la pantalla
  B.k='N';A.k='2';SO.aplauso(3,.05);cam(1.25,cx,S.e[1]-20,1.5);
  const m=[(S.b[0]+S.m[0])/2,(S.b[1]+S.m[1])/2];for(const[c,f]of[m,S.m,[(S.m[0]+S.e[0])/2,(S.m[1]+S.e[1])/2],S.e]){SO.salto();await brinca(B,c,f,.34,.29);ok();SO.cae();polvo(c,f,4)}
  A.k='6';an(.22,p=>{B.sy=1-.24*sin(p*PI/2);B.sx=1+.18*sin(p*PI/2)});await esp(.26);ok();
  const y1=(S.e[1]-cy)/alto(S.e[1])-.32;an(.5,p=>{B.sx=.92;B.sy=1.1;B.c=S.e[0]+(cx-S.e[0])*p;B.y=y1*(1-(1-p)*(1-p));B.es=1-.42*p*p});await esp(.44);ok();
  // cruza: vuelve el color
  SO.musica(0);SO.cruza();tie=.2;an(.9,p=>{anillo=p});an(.3,p=>{B.col=p});await esp(.08);ok();dentro={t:0};A.k='2';
  an(1.5,p=>{dentro.t=su(p)});an(1.15,p=>{dentro.s=p});await esp(1.12);ok();SO.cae();dentro.pof=T;dentro.k='S';an(.3,p=>{dentro.q=sin(p*PI)});await esp(.45);ok();dentro.k='E';await esp(.32);dentro.k='W';await esp(.32);ok();dentro.k='V';SO.salto();an(.7,p=>{dentro.b=abs(sin(p*PI*2));if(p>=1)dentro.k='S'});await esp(.4);ok();
  SO.fin();an(.9,p=>{txt=p});SO.aplauso(2.2,.035);await esp(2.5);ok();sal.classList.remove('on');
  // la primera vez no se quema: se cierran los ojos sobre «The End» (cine/sueno.js)
  if(o.ojos){acaba();return}
  // la pelicula se atasca y se quema
  esta='quema';SO.atasca();an(.62,p=>{atas=p});await esp(.62);ok();o.monta();SO.quema();await an(1.75,p=>{que=p});ok();acaba()
 }catch(e){if(e!==0)throw e}}
function acaba(){if(esta==='fin')return;esta='fin';o.fin(true)}
function salta(){if(esta!=='va')return;gen++;AN=[];esta='corta';sal.classList.remove('on');SO.musica(0);if(!dentro){dentro={t:1,s:1,k:'S'}}dentro.t=1;dentro.s=1;if(o.ojos){acaba();return}SO.atasca();an(.25,p=>{atas=p*.6}).then(()=>{o.monta();SO.quema();return an(1.1,p=>{que=p})}).then(acaba)}
/* ---------- pintar ---------- */
function yo(k,col,X,Y,h,sx,sy,ro){const v=vista(k);x.save();x.translate(X,Y);x.rotate(ro||0);x.scale(sx,sy);const f=(q,a)=>{if(a<=0)return;x.globalAlpha=a;if(pl.k)x.drawImage(q.h,pl.k.indexOf(v)*340,0,340,384,-h*.443,-h*.965,h*.885,h);else{const i=q[v],w=h*(i.width/i.height);x.drawImage(i,-w/2,-h*.965,w,h)}};if(col<1)f(GR,1);f(CO,col);x.restore()}
function pintaM(m){const[X,Y]=P(m.c,m.f),z=cen()[2],h=alto(m.f)*z*m.es*(m.t==='toon'?1.1:.84),q=1+sin(T*3.1+(m.t==='yo'))*.01,s=min(.7,m.y*.5);x.save();x.globalAlpha=.42*(1-s);x.fillStyle='#000';x.beginPath();x.ellipse(X,Y,h*.24*(1-s*.4),h*.07*(1-s*.4),0,0,7);x.fill();x.restore();
 const X1=X+(m.tem?sin(T*70)*h*.02:0),Y1=Y-m.y*alto(m.f)*z;if(m.t==='toon'){const i=TK.indexOf(m.k);x.save();x.translate(X1,Y1);x.scale(m.sx,m.sy*q);x.drawImage(TO,i*340,0,340,384,-h*.443,-h*.965,h*.885,h);x.restore();
   if(gema>0){const a=X1+h*.03,b=Y1-h*.88,r=h*.13*gema;x.save();x.translate(a,b);x.rotate(T*2);x.fillStyle='#fff';x.beginPath();for(let j=0;j<8;j++){const l=j%2?r*.2:r,u=j*PI/4;x.lineTo(cos(u)*l,sin(u)*l)}x.fill();x.restore()}}
 else yo(m.k,m.col||0,X1,Y1,h*(pl.k?1:.86),m.sx,m.sy*q,m.ro)}
const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
// el Jardin dentro de la pantalla: al cruzar, la pantalla crece hasta llenarlo todo
function jardin(){const t=dentro?dentro.t:0,p=S.p,q0=P(p[0],p[1]),z=cen()[2],r0=[q0[0],q0[1],p[2]*z,p[3]*z],e=t,m=30,r=[r0[0]+(-m-r0[0])*e,r0[1]+(-m-r0[1])*e,r0[2]+(W+m*2-r0[2])*e,r0[3]+(H+m*2-r0[3])*e],cu=max(W/1080,H/1816)*(W>H?.92:1);
 const lim=W>H?max(W/1080,H/1816):cu,s=min(max(r[2]/1080,r[3]/1816),lim);let X=r[0]+r[2]/2-540*s,Y=r[1]+r[3]/2-1389*s;X=min(r[0],max(r[0]+r[2]-1080*s,X));const Y0=r[1]+r[3]*.56-1389*s;Y=min(r[1],max(r[1]+r[3]-1816*s,Y0));
 x.save();rr(r[0],r[1],r[2],r[3],12*z*(1-e)+.1);x.clip();x.fillStyle='#a6c565';x.fillRect(r[0],r[1],r[2],r[3]);x.drawImage(JA,X,Y,1080*s,1816*s);
 if(e<1){const g=x.createRadialGradient(r[0]+r[2]/2,r[1]+r[3]/2,r[3]*.3,r[0]+r[2]/2,r[1]+r[3]/2,r[2]*.62);g.addColorStop(0,'rgba(255,246,200,'+.16*(1-e)+')');g.addColorStop(1,'rgba(40,24,0,'+.42*(1-e)+')');x.fillStyle=g;x.fillRect(r[0],r[1],r[2],r[3])}
 if(dentro){ // el caballo cae sobre el circulo del nivel 1
  const u=dentro.s||0,dx=X+348*s,dy=Y+1392*s,[ax,ay]=P(p[0]+p[2]/2,p[1]+p[3]/2),h1=355*s,sx=ax+(dx-ax)*u,v=u<1?-(H*.22)*4*u*(1-u):0,sy=(ay+h1*.4)+(dy-ay-h1*.4)*u+v,h=h1,a=min(1,u*3);
  if(u>.4){x.globalAlpha=.4*(u-.4)/.6;x.fillStyle='#1b2a10';x.beginPath();x.ellipse(dx,dy,h*.24*u,h*.075*u,0,0,7);x.fill();x.globalAlpha=1}
  const q=dentro.q||0;yo(dentro.k||(u<1?'J':'S'),1,sx,sy-(dentro.b||0)*h*.16,h*(pl.k?1:.86),1+.2*q,1-.22*q,u<1&&u>.05?sin(u*PI)*.25:0);
  if(dentro.pof!==undefined){const w=(T-dentro.pof)/.5;if(w<1)for(let i=0;i<10;i++){const b=i/10*6.28;x.globalAlpha=.8*(1-w);x.fillStyle='#fffbe6';x.beginPath();x.arc(dx+cos(b)*h*.42*w,dy+sin(b)*h*.13*w-h*.06*w,h*.05*(1+w),0,7);x.fill()}x.globalAlpha=1}}
 x.restore();return r}
function haz(){const[a,b]=P(S.w*.5,S.h*1.06),p=S.p,q=[P(p[0],p[1]),P(p[0]+p[2],p[1]),P(p[0]+p[2],p[1]+p[3]),P(p[0],p[1]+p[3])],v=max(0,1-(dentro?dentro.t*3.5:0))*(.85+.15*sin(floor(T*12)*7.3));if(v<=0)return;x.save();x.beginPath();x.rect(-9,-9,W+18,H+18);x.moveTo(...q[0]);x.lineTo(...q[3]);x.lineTo(...q[2]);x.lineTo(...q[1]);x.closePath();x.clip('evenodd');x.globalCompositeOperation='lighter';
 for(let i=0;i<7;i++){const h=[352,30,54,130,190,228,284][i],m=(p,o,k)=>[p[0]+(o[0]-p[0])*k,p[1]+(o[1]-p[1])*k],k=i/7,l=(i+1)/7,g=x.createLinearGradient(0,b,0,q[0][1]);g.addColorStop(0,'hsla('+h+',100%,62%,'+.46*v+')');g.addColorStop(1,'hsla('+h+',100%,64%,'+.24*v+')');x.fillStyle=g;x.beginPath();x.moveTo(a-14+28*k,b);x.lineTo(...m(q[3],q[2],k));x.lineTo(...m(q[0],q[1],k));x.lineTo(...m(q[0],q[1],l));x.lineTo(...m(q[3],q[2],l));x.lineTo(a-14+28*l,b);x.fill()}
 // motas en la luz
 for(let i=0;i<34;i++){const h=n=>{const e=sin(i*78.2+n*12.9)*43758.5;return e-floor(e)},u=(h(1)+T*.03*(1+h(2)))%1,w=(h(3)-.5)*.9+.05*sin(T+i),X=a+(q[0][0]+(q[1][0]-q[0][0])*(w+.5)-a)*u,Y=b+(q[3][1]-b)*u;x.fillStyle='hsla('+i*37+',100%,78%,'+.8*v*sin(u*PI)*(.5+.5*sin(T*2+i))+')';x.beginPath();x.arc(X,Y,1.1+h(4)*1.6,0,7);x.fill()}
 const c=[(q[0][0]+q[1][0])/2,(q[0][1]+q[3][1])/2],r=(q[1][0]-q[0][0]),k=x.createRadialGradient(c[0],c[1],r*.3,c[0],c[1],r*1.25);k.addColorStop(0,'rgba(255,200,80,'+.34*v+')');k.addColorStop(1,'rgba(255,180,40,0)');x.fillStyle=k;x.fillRect(c[0]-r*1.3,c[1]-r*1.3,r*2.6,r*2.6);x.restore()}
function letras(){if(txt<=0)return;const f=min(W*.2,H*.17,150),X=W*(W>H?.64:.5),Y=H*(W>H?.38:.24);x.save();x.globalAlpha=min(1,txt*2.2);x.translate(X,Y);const z=1.35-.35*su(min(1,txt*1.4));x.scale(z,z);x.rotate(-.045);x.font='italic 700 '+f+"px 'Cormorant Garamond',Georgia,serif";x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=f*.16;x.shadowOffsetY=f*.05*D;x.lineWidth=f*.13;x.strokeStyle='#2a1a08';x.strokeText('The End',0,0);x.shadowColor='transparent';x.fillStyle='#fff6dc';x.fillText('The End',0,0);
 const u=su(max(0,txt*1.6-.6));x.lineCap='round';for(const[l,c]of[[f*.1,'#2a1a08'],[f*.045,'#ffd35a']]){x.lineWidth=l;x.strokeStyle=c;x.beginPath();x.moveTo(-f*1.45,f*.62);x.bezierCurveTo(-f*.7+0,f*.5,-f*.2,f*.78,-f*1.45+f*2.9*u,f*.6);x.stroke()}x.restore()}
// el agujero de la quemadura: borde con dientes, brasa y ceniza
const borde=(cx,cy,r,s)=>{x.beginPath();for(let i=0;i<=72;i++){const a=i/72*2*PI,n=1+.1*sin(a*3+s)+.07*sin(a*7+s*2.3)+.045*sin(a*13-s*1.7)+.025*sin(a*23+s);x[i?'lineTo':'moveTo'](cx+cos(a)*r*n,cy+sin(a)*r*n)}x.closePath()};
function quemado(){if(que<=0)return;const L=hypot(W,H)*.72,F=[[.56,.5,1,0,1],[.2,.28,.62,.16,4],[.82,.78,.66,.24,7]];const R=F.map(q=>{const u=max(0,(que-q[3])/(1-q[3]));return[q[0]*W,q[1]*H,L*q[2]*Math.pow(u,1.7)*1.15,q[4]]});
 for(const[m,ad,c]of[[1.3,46,'rgba(60,26,4,.5)'],[1.16,28,'rgba(30,12,2,.8)'],[1.07,14,'#140a03'],[1.035,8,'#ff7a12'],[1.014,4,'#ffe08a']]){x.fillStyle=c;for(const[a,b,r,s]of R)if(r>0){borde(a,b,r*(m*.5+.5)+ad*min(1,que*4),s);x.fill()}}
 x.globalCompositeOperation='destination-out';x.fillStyle='#000';for(const[a,b,r,s]of R)if(r>0){borde(a,b,r,s);x.fill()}x.globalCompositeOperation='source-over';
 for(let i=0;i<26;i++){const h=n=>{const e=sin(i*78.2+n*12.9)*43758.5;return e-floor(e)},r=R[i%3];if(r[2]<=0)continue;const a=h(1)*6.28,u=(T*1.1+h(2))%1,l=r[2]*1.02;x.globalAlpha=(1-u)*(1-que*.7);x.fillStyle=i%3?'#ff9a2e':'#ffe08a';x.beginPath();x.arc(r[0]+cos(a)*l+sin(T*5+i)*6,r[1]+sin(a)*l-u*70,1.3+h(3)*2,0,7);x.fill()}x.globalAlpha=1}
function pinta(){const a=W>H?1:0,I=SA[a];x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);if(!I||!JA||!TO){x.fillStyle='#05050a';x.fillRect(0,0,W,H);return}
 const s=tie>0?tie*22:0;let jy=0,jx=(rnd()-.5)*s;if(atas>0&&que<=0){jy=(floor(T*24)%2?1:-1)*H*.02*atas+(floor(T*11)%3===0?H*.12*atas:0);jx+=(rnd()-.5)*8}
 x.fillStyle='#050505';x.fillRect(0,0,W,H);x.save();x.translate(jx,jy+(rnd()-.5)*s);
 const t=dentro?dentro.t:0;if(t<1){const q=P(0,0),z=cen()[2];x.drawImage(I,q[0],q[1],S.w*z,S.h*z)}
 const r=jardin();
 if(t<1){haz();PO.forEach(p=>{const u=p.t/p.l,[X,Y]=P(p.c+cos(p.a)*p.v*u,p.f+sin(p.a)*p.v*u*.45),z=cen()[2];x.globalAlpha=.8*(1-u);x.fillStyle=p.col;x.strokeStyle='#3a362e';x.lineWidth=1;x.beginPath();x.arc(X,Y-u*18*z,p.s*z*(1+u),0,7);x.fill();x.stroke()});x.globalAlpha=1;
  x.save();x.globalAlpha=max(0,1-t*2.2);const L=[A,!dentro&&B].filter(Boolean).sort((a,b)=>a.f-b.f);if(x.globalAlpha>0)L.forEach(pintaM);x.restore()}
 if(anillo>0&&anillo<1){const c=[r[0]+r[2]/2,r[1]+r[3]/2],R=hypot(W,H)*.6*su(anillo);x.save();x.globalCompositeOperation='lighter';['255,214,90','255,120,120','120,220,255'].forEach((q,i)=>{x.strokeStyle='rgba('+q+','+.6*(1-anillo)+')';x.lineWidth=max(2,18*(1-anillo));x.beginPath();x.arc(c[0],c[1],max(0,R-i*16),0,7);x.stroke()});x.fillStyle='rgba(255,240,190,'+.75*max(0,1-anillo*2.6)+')';x.fillRect(-40,-40,W+80,H+80);x.restore()}
 if(t>=1){const g=x.createRadialGradient(W/2,H/2,min(W,H)*.45,W/2,H/2,hypot(W,H)*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(30,14,0,.55)');x.fillStyle=g;x.fillRect(-30,-H*.2,W+60,H*1.4)}
 letras();
 if(atas>0){x.fillStyle='#050505';x.fillRect(0,-H,W,H);x.fillRect(0,H,W,H);x.fillStyle='rgba(255,170,60,'+.22*atas+')';x.fillRect(-20,-20,W+40,H+40)}
 x.restore();
 {const n=floor(T*12),h=i=>{const e=sin(n*12.9+i*78.2)*43758.5;return e-floor(e)};x.fillStyle='rgba(255,255,255,.15)';if(h(1)<.35)x.fillRect(h(2)*W,0,1,H);x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<3;i++)if(h(3+i)<.3)x.fillRect(h(6+i)*W,h(9+i)*H,2,2+h(12+i)*5)}
 quemado()}
/* ---------- bucle ---------- */
let ul=performance.now();function paso(dt){T+=dt;tie=max(0,tie-dt);for(const a of[...AN]){if(!AN.includes(a))continue;a.t+=dt;const p=min(1,a.t/a.d);a.f(p);if(p>=1){const i=AN.indexOf(a);if(i>=0)AN.splice(i,1);a.r()}}PO=PO.filter(p=>(p.t+=dt)<p.l)}
function cuadro(n){if(!vivo)return;const dt=min(.05,(n-ul)/1000);ul=n;if(!window.FINMANO){if(!document.hidden)paso(max(0,dt));pinta()}requestAnimationFrame(cuadro)}
let t0=0;const toca=()=>{if(T-t0>.7)salta()},tecla=e=>{if(e.key==='Escape'||e.key===' ')toca()};R_.addEventListener('pointerdown',toca);addEventListener('keydown',tecla);
return{carga,empieza(){t0=T;ul=performance.now();requestAnimationFrame(cuadro);guion()},quita(){vivo=false;gen++;AN=[];removeEventListener('resize',talla);removeEventListener('keydown',tecla);SO.corta()},dbg:{paso,pinta,v:()=>JSON.stringify([W,H,D,K,CA,cen(),S.w,S.p,P(1,1)]),salta,est:()=>({esta,T,que})}}};
