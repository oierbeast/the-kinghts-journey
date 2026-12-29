/* El tiroteo: evento escondido de la Pelicula antigua. Dos peones te lleva a un desierto donde tres bandidos le han robado su esfera.
   Se carga al tocar a Dos peones en el mapa. BANDIDOS({raiz,ac,out,snd,mus,nueva,gana,sale}) */
window.BANDIDOS=function(o){
'use strict';const R_=o.raiz;R_.innerHTML='<canvas class="L-c"></canvas><button class="L-atr" aria-label="Volver al mapa">‹</button><button class="L-ret">Reintentar</button><div class="L-neg"></div><div class="L-sal">saltar</div><div class="L-pre"><small></small><b>Dos peones</b><button class="L-seg">Continuar</button></div>';
const $=q=>R_.querySelector('.L-'+q),{sin,cos,PI,abs,floor,min,max,hypot,random:rnd}=Math,QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;$('pre').querySelector('small').textContent=o.nueva?'Skin nueva':'La esfera vuelve a casa';
/* ---------- sonido ---------- */
const SO=(()=>{const A=o.ac||null;let M,mus=null;if(A){M=A.createGain();M.gain.value=o.snd?.85:0;M.connect(o.out||A.destination)}
 const T=(f,d,v,q={})=>{if(!A)return;const n=A.currentTime+(q.r||0),s=A.createOscillator(),g=A.createGain();s.type=q.t||'sine';s.frequency.setValueAtTime(f,n);if(q.a)s.frequency.exponentialRampToValueAtTime(q.a,n+d*(q.p||1));if(q.vi){const l=A.createOscillator(),k=A.createGain();l.frequency.value=q.vi;k.gain.value=f*(q.vk||.02);l.connect(k);k.connect(s.frequency);l.start(n);l.stop(n+d)}g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+(q.at||.006));g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(g);g.connect(M);s.start(n);s.stop(n+d+.03)};
 let RU=null;const ru=()=>{if(RU)return RU;RU=A.createBuffer(1,A.sampleRate,A.sampleRate);const x=RU.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=rnd()*2-1;return RU};
 const N=(d,v,f,q=1,r=0,a,ty)=>{if(!A)return;const n=A.currentTime+r,s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=ru();s.loop=true;l.type=ty||'bandpass';l.frequency.setValueAtTime(f,n);if(a)l.frequency.exponentialRampToValueAtTime(a,n+d);l.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(l);l.connect(g);g.connect(M);s.start(n,rnd()*.5);s.stop(n+d+.02)};
 const hz=m=>440*Math.pow(2,(m-69)/12);
 // musica: galope del oeste en mi menor, con silbido
 const AC=[40,40,43,38,40,40,36,35],ME={0:[76,3],3:[74,1],4:[71,4],8:[67,2],10:[69,2],12:[71,4],16:[74,3],19:[71,1],20:[69,4],24:[66,3],27:[69,1],28:[62,4],32:[64,3],35:[67,1],36:[71,4],40:[76,3],43:[79,1],44:[78,4],48:[76,3],51:[74,1],52:[72,4],56:[71,3],59:[66,1],60:[71,4]};
 const nota=(i,r)=>{const p=i%64,b=p%4,c=AC[p>>3];if(b!==1){T(hz(c+(b===3?7:0)),.17,b?.13:.2,{t:'triangle',r});if(b)N(.03,.05,3600,1,r)}if(p%8===4){T(hz(c+12),.12,.05,{t:'square',r});T(hz(c+19),.12,.04,{t:'square',r});N(.09,.09,1500,.8,r)}const m=ME[p];if(m&&(i>>6)%3)T(hz(m[0]+((i>>6)%3===2?12:0)),m[1]*.15+.08,.075,{r,vi:5.5,at:.03,vk:.012})};
 const S={
  // disparo: chasquido, estampido grave y eco que rebota en las rocas
  pum:(k=1)=>{N(.05,1.5*k,3800,.5,0,1200);N(.3,1.35*k,900,.5,.004,110,'lowpass');T(165,.3,1.05*k,{a:34});T(900,.04,.4*k,{t:'square',a:180});[.16,.31,.5].forEach((r,i)=>N(.26,.26*k/(i+1),620-i*120,.6,r,160,'lowpass'))},
  clic:()=>{T(1900,.025,.2,{t:'square',a:900});N(.03,.3,4200,2);T(1300,.03,.2,{t:'square',a:600,r:.09});N(.03,.32,2600,2,.09)},
  rebota:()=>T(2300+rnd()*900,.42,.1,{a:520,vi:28,vk:.03}),
  silba:()=>{[[1319,.16],[1175,.12],[988,.3]].reduce((r,[f,d])=>(T(f,d+.08,.055,{r,vi:6,at:.03}),r+d),0)},
  salto:()=>{T(260,.2,.2,{a:640});N(.1,.08,1500)},cae:()=>{T(150,.13,.36,{a:62});N(.08,.2,480)},paso:()=>{T(210,.06,.1,{a:120,t:'triangle'});N(.05,.07,900)},
  pisa:()=>{T(420,.2,.36,{a:80,t:'square'});N(.22,.5,700,.8,0,180);[660,880,1180].forEach((f,i)=>T(f,.13,.14,{r:.1+i*.06,t:'triangle'}))},
  ay:()=>{T(620,.35,.3,{a:170,t:'sawtooth',vi:18,vk:.06});N(.12,.4,700)},risa:()=>{for(let i=0;i<6;i++)T(230-i*9,.09,.2,{t:'sawtooth',a:165,r:i*.12,vi:22,vk:.05})},
  no:()=>T(170,.12,.16,{t:'square',a:120}),orbe:()=>{for(let i=0;i<12;i++)T(523*Math.pow(1.122,[0,2,4,7,9,12,14,16,19,21,24,28][i]*.5),.5,.07,{r:i*.055})},brillo:()=>[2093,2637,3136].forEach((f,i)=>T(f,.7,.05,{r:i*.07})),
  tabla:i=>{T(300+i*9,.06,.1,{a:170,t:'triangle'});N(.04,.1,1100)},grito:()=>{T(700,.25,.18,{a:980,t:'triangle',vi:16,vk:.05});T(560,.25,.16,{a:760,t:'triangle',r:.1,vi:14,vk:.05})},
  aire:()=>N(1.6,.14,500,.7,0,1500),galope:()=>{for(let i=0;i<9;i++)[0,.07,.14].forEach(k=>T(180,.05,.2,{a:80,r:i*.24+k}))},tambor:()=>{for(let i=0;i<14;i++)N(.05,.07+i*.02,240,1,i*.055)},
  gana:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>T(f,.24,.19,{r:i*.105,t:'triangle'})),pierde:()=>[392,370,349,262].forEach((f,i)=>T(f,i>2?.7:.2,.22,{r:.25+i*.2,t:'triangle',vi:i>2?6:0}))};
 return{...S,musica(p){if(!!p===!!mus)return;clearInterval(mus);mus=null;if(!p||!A||!o.snd||!o.mus)return;let i=0,n=A.currentTime+.1;mus=setInterval(()=>{if(document.hidden){n=A.currentTime+.1;return}while(n<A.currentTime+.25){nota(i,max(0,n-A.currentTime));i++;n+=.15}},60)},
  fin(){clearInterval(mus);mus=null;if(M)try{M.gain.setTargetAtTime(0,A.currentTime,.1);setTimeout(()=>M.disconnect(),600)}catch(e){}}}})();
/* ---------- dibujos ---------- */
const im=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
let BA,OR,TO,PE,PG,FO={};const TFK='SENW12345678'.split(''),PEK='SCEWNJKGVL'.split(''),BK={bol:0,fr:1,la:2,es:3,ko:4,or:5};
const gris=i=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(i,0,0);return c};
const fondo=async a=>FO[a]||(FO[a]=await im('cine/desierto'+(a?'-w':'')+'.webp'));
const carga=Promise.all([im('cine/bandidos.webp'),im('cine/orbe.webp'),im('mapa/toon.webp'),im('mapa/peones.webp'),fondo(innerWidth>innerHeight?1:0)]).then(r=>{[BA,OR,TO,PE]=r;PG=gris(PE);talla()});
/* ---------- sitio: el tablero va pintado sobre la explanada, con su perspectiva ---------- */
const cv=$('c'),x=cv.getContext('2d'),SI=[{w:1080,h:1920,q:[[195,800],[885,800],[1000,1470],[80,1470]],sol:[700,238,92],cy:1130},{w:1920,h:1080,q:[[690,452],[1230,452],[1338,938],[582,938]],sol:[1160,114,72],cy:600}];
let S=SI[0],an_=0,W=0,H=0,D=1,K=1,OX=0,OY=0,HM=null,fo=null;
const homo=q=>{const[[a,b],[c,d],[e,f],[g,h]]=q,sx=a-c+e-g,sy=b-d+f-h,dx1=c-e,dx2=g-e,dy1=d-f,dy2=h-f,z=dx1*dy2-dx2*dy1,G=(sx*dy2-dx2*sy)/z,I=(dx1*sy-sx*dy1)/z;return[c-a+G*c,g-a+I*g,a,d-b+G*d,h-b+I*h,b,G,I]};
const P=(c,f)=>{const u=c/6,v=f/6,m=HM,w=m[6]*u+m[7]*v+1;return[OX+K*(m[0]*u+m[1]*v+m[2])/w,OY+K*(m[3]*u+m[4]*v+m[5])/w]},TW=f=>P(3.5,f)[0]-P(2.5,f)[0];
function talla(){W=R_.clientWidth||innerWidth;H=R_.clientHeight||innerHeight;D=min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;const a=W>H?1:0;S=SI[a];an_=a;K=max(W/S.w,H/S.h);OX=(W-S.w*K)/2;OY=min(0,max(H-S.h*K,H*.55-S.cy*K));HM=homo(S.q);
 const im_=FO[a];if(!im_){fondo(a).then(()=>{if(vivo)talla()}).catch(()=>{});return}fo=document.createElement('canvas');fo.width=W*D;fo.height=H*D;const y=fo.getContext('2d');y.scale(D,D);y.drawImage(im_,OX,OY,S.w*K,S.h*K);y.fillStyle='rgba(20,18,16,.17)';y.fillRect(0,0,W,H);
 const g=y.createRadialGradient(W/2,H*.52,min(W,H)*.35,W/2,H*.52,hypot(W,H)*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');y.fillStyle=g;y.fillRect(0,0,W,H)}
addEventListener('resize',talla);
/* ---------- tiempo ---------- */
let vivo=true,T=0,AN=[],gen=0,tie=0,ZO={k:1,x:3,y:3};const an=(d,f)=>{const g=gen;return new Promise(r=>AN.push({t:0,d,f,r,g}))},esp=d=>an(d,()=>{}),su=t=>t*t*(3-2*t);
const zoom=(k,c,f,d)=>{const a={...ZO};return an(d,p=>{const e=su(p);ZO={k:a.k+(k-a.k)*e,x:a.x+(c-a.x)*e,y:a.y+(f-a.y)*e}})};
/* ---------- munecos ---------- */
let MU=[],BAL=[],PO=[],BR=[],esfera=null;
class Mu{constructor(t,k,c,f,al){Object.assign(this,{t,k,c,f,al,y:0,sx:1,sy:1,ro:0,op:1,fl:1,fa:rnd()*6,z:0,col:0,tem:0,fg:0});MU.push(this)}
 get x_(){return P(this.c,this.f)}
 quita(){const i=MU.indexOf(this);if(i>=0)MU.splice(i,1)}
 pinta(){const[X,Y]=P(this.c,this.f),w=TW(this.f),q=1+(this.quieto?0:sin(T*3.1+this.fa)*.012);
  x.save();x.translate(X+(this.tem?sin(T*70)*this.tem*w*.03:0),Y);
  if(!this.sinS){const a=min(.7,this.y*.25);x.globalAlpha=.42*this.op*(1-a);x.fillStyle='#000';x.beginPath();x.ellipse(0,0,w*.4*(1-a*.4)*(this.som||1),w*.13*(1-a*.4),0,0,7);x.fill()}
  x.globalAlpha=this.op;x.translate(0,-this.y*w*.72);x.rotate(this.ro);x.scale(this.sx*this.fl,this.sy*q);
  if(this.t==='b'){const s=w*this.al/330,i=BK[this.k];x.drawImage(BA,i*440,this.r*430,440,430,-190*s,-418*s,440*s,430*s);if(this.fg>0){const m={la:[[262,-216],[250,-206],[222,-158]],fr:[[0,-214],[0,-214],[0,-150]],es:[[111,-248],[108,-240],[88,-160]]}[this.k];if(m)fogo(m[this.r][0]*s,m[this.r][1]*s,w*(.34+.5*this.fg),this.k==='la'?0:null)}}
  else{const e=this.t==='toon',L=e?TFK:PEK,i=L.indexOf(this.k),h=w*this.al,ww=h*340/384;if(e)x.drawImage(TO,i*340,0,340,384,-ww/2,-h*.965,ww,h);else{if(this.col<1)x.drawImage(PG,i*340,0,340,384,-ww/2,-h*.965,ww,h);if(this.col>0){x.globalAlpha=this.op*this.col;x.drawImage(PE,i*340,0,340,384,-ww/2,-h*.965,ww,h)}}}
  x.restore()}}
// fogonazo de tebeo
function fogo(a,b,r,di){x.save();x.translate(a,b);if(di===0)x.scale(1.5,.85);x.lineJoin='round';for(const[k,c]of[[1,'#141414'],[.86,'#fff'],[.5,'#c9c9c9'],[.34,'#fff']]){x.fillStyle=c;x.beginPath();for(let i=0;i<18;i++){const q=i/18*2*PI,l=r*k*(i%2?.46:.85+.15*sin(i*7+floor(T*30)));x.lineTo((di===0?r*.45:0)+cos(q)*l,sin(q)*l)}x.closePath();x.fill()}x.restore()}
const polvo=(c,f,n=6,v=1)=>{for(let i=0;i<n;i++)PO.push({c,f,a:rnd()*6.283,v:(.5+rnd())*v,t:0,l:.4+rnd()*.35,s:.1+rnd()*.13})};
const brinca=(m,c,f,al=.9,d=.34)=>{const a=[m.c,m.f];return an(d,p=>{m.c=a[0]+(c-a[0])*p;m.f=a[1]+(f-a[1])*p;m.y=sin(p*PI)*al;m.sy=p<.15?.88:1.06;m.sx=p<.15?1.1:.96}).then(()=>{m.y=0;an(.13,p=>{m.sy=1-.16*sin(p*PI);m.sx=1+.12*sin(p*PI)}).then(()=>{m.sx=m.sy=1})})};
/* ---------- tablero ---------- */
let TA=Array(36).fill(0),tab=0;const quad=(c,f,g=.03)=>[P(c+g,f+g),P(c+1-g,f+g),P(c+1-g,f+1-g),P(c+g,f+1-g)],cam=q=>{x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.closePath()};
function tablero(){if(!TA.some(v=>v>0))return;const w=TW(6),al=w*.42,v=TA.reduce((a,b)=>a+b,0)/36;
 {const a=P(0,6),b=P(6,6),c=P(6,0),d=P(0,0);x.globalAlpha=.34*v;x.fillStyle='#000';cam([[d[0]-w*.1,d[1]+w*.2],[c[0]+w*.42,c[1]+w*.2],[b[0]+w*.5,b[1]+al*1.15],[a[0]-w*.08,a[1]+al*1.25]]);x.fill();x.globalAlpha=1}
 for(let f=0;f<6;f++)for(let c=0;c<6;c++){const e=TA[f*6+c];if(e<=0)continue;const q=quad(c,f),d=(1-e)*w*1.2,cl=(c+f)%2;x.globalAlpha=min(1,e*1.6);q.forEach(p=>p[1]-=d);
  if(f===5||e<1){x.fillStyle=cl?'#4e4b45':'#2b2926';cam([q[3],q[2],[q[2][0],q[2][1]+al],[q[3][0],q[3][1]+al]]);x.fill()}
  x.fillStyle=cl?'#f6f3ea':'#8d877b';cam(q);x.fill();x.lineWidth=max(1,w*.018);x.strokeStyle='#191714';x.stroke()}
 x.globalAlpha=1}
/* ---------- partida ---------- */
let esta='carga',CA,DP,BD=[],vidas=3,cola=null,saltando=0,inv=0,sue=0,sg=0;const DIR={S:[0,1],N:[0,-1],E:[1,0],W:[-1,0]},DEN=(c,f)=>c>=0&&f>=0&&c<6&&f<6;
const L8=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],saltos=()=>L8.map(d=>[CA.g[0]+d[0],CA.g[1]+d[1]]).filter(q=>DEN(...q));
const en=(c,f,no)=>BD.find(b=>b!==no&&!b.fuera&&b.g[0]===c&&b.g[1]===f);
const FI=[{al:2.05,vi:4,sa:.74,re:[.55,1]},{al:2.05,vi:2,sa:.68,re:[.45,.9]},{al:2.05,vi:1,sa:.6,re:[.35,.75]}];
function bandido(r,c,f){const b=new Mu('b','bol',c+.5,f+.62,FI[r].al);Object.assign(b,{r,g:[c,f],vi:FI[r].vi,e:'mira',te:.8+rnd()*1.2,d:'S',som:r===0?1.15:.95});BD.push(b);return b}
const pose=b=>{b.fl=1;if(b.d==='S')b.k='fr';else if(b.d==='N')b.k='es';else{b.k='la';b.fl=b.d==='E'?1:-1}};
const linea=b=>{const dc=CA.g[0]-b.g[0],df=CA.g[1]-b.g[1];return dc===0&&df?df>0?'S':'N':df===0&&dc?dc>0?'E':'W':null};
const apuntan=()=>BD.filter(b=>b.e==='saca').length;
function piensa(b,dt){ // manos en los bolsillos -> camina -> saca -> dispara
 b.te-=dt;if(b.te>0)return;const j=BD.length&&BD.some(z=>z.r===0),prisa=(b.r===0?(4-b.vi)*.09:0)+min(.18,sg*.004);
 if(b.e==='mira'){const l=linea(b),mx=BD.length>2?2:3;
  if((l&&rnd()<.72||b.pa<=0)&&apuntan()<mx&&sg>1){b.d=l||['S','N','E','W'].filter(d=>{const[u,v]=DIR[d];return DEN(b.g[0]+u*2,b.g[1]+v*2)})[floor(rnd()*3)]||'S';pose(b);b.e='saca';b.te=max(.46,FI[b.r].sa-prisa);b.tiros=b.r===0&&b.vi<3?2:1;SO.clic();an(.16,p=>{b.sy=1+.09*sin(p*PI)});return}
  // un paso: hacia donde te tenga en linea, o al azar
  const o_=[];for(const d in DIR){const c=b.g[0]+DIR[d][0],f=b.g[1]+DIR[d][1];if(!DEN(c,f)||en(c,f,b)||c===CA.g[0]&&f===CA.g[1])continue;const al=c===CA.g[0]||f===CA.g[1],am=L8.some(z=>CA.g[0]+z[0]===c&&CA.g[1]+z[1]===f);o_.push([rnd()+(al?.7:0)-(am?.45:0),c,f])}
  if(!o_.length){b.te=.3;return}o_.sort((a,c)=>c[0]-a[0]);const[,c,f]=o_[0];b.pa=(b.pa===undefined||b.pa<=0?1+floor(rnd()*3):b.pa)-1;b.k='bol';b.fl=1;b.g=[c,f];b.e='anda';b.te=.34;SO.paso();brinca(b,c+.5,f+.62,.28,.28);return}
 if(b.e==='anda'){b.e='mira';b.te=b.pa>0?.12:FI[b.r].re[0]*.35;if(rnd()<.06)SO.silba();return}
 if(b.e==='saca'){dispara(b);b.tiros--;b.e=b.tiros?'saca':'guarda';b.te=b.tiros?.5:.34;if(b.tiros)esp(.2).then(()=>{if(b.e==='saca'&&!b.fuera){const l=linea(b);if(l&&l!==b.d){b.d=l;pose(b);SO.clic()}}});return}
 if(b.e==='guarda'){b.k='bol';b.fl=1;b.e='mira';b.pa=1+floor(rnd()*2);const r=FI[b.r].re;b.te=max(.2,r[0]+rnd()*(r[1]-r[0])-prisa*1.6);return}
 if(b.e==='ko'){b.k='bol';b.e='mira';b.te=.4}}
function dispara(b){SO.pum();tie=max(tie,.12);an(.15,p=>{b.fg=1-p}).then(()=>{b.fg=0});const[u,v]=DIR[b.d];an(.16,p=>{b.c=b.g[0]+.5-u*.12*sin(p*PI);b.f=b.g[1]+.62-v*.1*sin(p*PI)});BAL.push({c:b.g[0]+.5+u*.55,f:b.g[1]+.5+v*.55,u,v,de:b,t:0})}
function balas(dt){for(const q of[...BAL]){q.t+=dt;const pa=8.2*dt,n=Math.ceil(pa/.2);let fin=0;for(let i=0;i<n&&!fin;i++){q.c+=q.u*pa/n;q.f+=q.v*pa/n;
   if(!saltando&&inv<=0&&esta==='juego'&&abs(q.c-CA.c)<.36&&abs(q.f-(CA.g[1]+.5))<.36){fin=1;herido(q)}
   const b=!fin&&en(floor(q.c),floor(q.f),q.de);if(b&&b.y<.3&&abs(q.c-b.g[0]-.5)<.3&&abs(q.f-b.g[1]-.5)<.3){fin=1;b.k='ko';b.fl=1;b.e='ko';b.te=1.5;b.fg=0;SO.ay();polvo(b.c,b.f,7)}
   if(!fin&&!(q.c>-.1&&q.f>-.1&&q.c<6.1&&q.f<6.1)){fin=1;polvo(q.c,q.f,4,.7);SO.rebota()}}
  if(fin)BAL.splice(BAL.indexOf(q),1)}}
function herido(q){vidas--;inv=1.7;tie=.32;SO.ay();CA.k='8';polvo(CA.c,CA.f,8);const a=CA.c;an(.3,p=>{CA.ro=q.u*.35*sin(p*PI);CA.y=.35*sin(p*PI)}).then(()=>{CA.ro=0;CA.y=0});DP.k='G';esp(.8).then(()=>{if(esta==='juego'){if(CA.k==='8')CA.k='S';DP.k='S'}});if(vidas<=0)pierde()}
async function pierde(){const g=gen;esta='pierde';SO.musica(0);SO.pierde();CA.k='8';CA.sy=1;DP.k='L';BD.forEach(b=>{b.k=b.r===0?'or':'bol';b.fl=1;b.fg=0});BAL=[];SO.risa();an(1.4,p=>{BD.forEach((b,i)=>{b.y=abs(sin(p*PI*4+i))*.22})});await esp(1.6);if(g!==gen)return;await corte(partida)}
async function corte(f){const g=gen;$('neg').classList.add('on');await esp(.42);if(g!==gen)return;f();$('neg').classList.remove('on')}
async function mueve(c,f){if(esta!=='juego')return;if(saltando){cola=[c,f];return}const d=[c-CA.g[0],f-CA.g[1]];if(abs(d[0]*d[1])!==2||!DEN(c,f)){SO.no();const a=CA.c;an(.22,p=>{if(!saltando)CA.c=a+sin(p*PI*4)*.06}).then(()=>{if(!saltando)CA.c=CA.g[0]+.5});return}
 const g=gen;saltando=1;cola=null;CA.g=[c,f];CA.k='6';CA.fl=1;SO.salto();await brinca(CA,c+.5,f+.62,1.5,.33);if(g!==gen)return;saltando=0;CA.k='7';SO.cae();polvo(CA.c,CA.f,5,.7);const b=en(c,f);if(b)pisa(b);inv=max(inv,.12);esp(.14).then(()=>{if(g===gen&&!saltando&&CA.k==='7')CA.k=inv>1?'8':'S'});if(cola&&esta==='juego'){const q=cola;cola=null;mueve(...q)}}
function pisa(b){SO.pisa();tie=.22;b.vi--;b.fg=0;BAL=BAL.filter(q=>q.de!==b);polvo(b.c,b.f,10,1.2);CA.k='5';DP.k='V';esp(.6).then(()=>{if(esta==='juego'){DP.k='S';if(CA.k==='5')CA.k='S'}});
 if(b.vi>0){ // el que aguanta sale rebotado a la otra punta y se cabrea
  b.k='ko';b.e='ko';b.te=1.25;b.fl=1;const L=[];for(let c=0;c<6;c++)for(let f=0;f<6;f++)if(!en(c,f,b)){const d=abs(c-CA.g[0])+abs(f-CA.g[1]);if(d>4)L.push([d+rnd()*3,c,f])}L.sort((a,c)=>c[0]-a[0]);const[,c,f]=L[0]||[0,5-CA.g[0],5-CA.g[1]];b.g=[c,f];brinca(b,c+.5,f+.62,2,.5).then(()=>polvo(b.c,b.f,8));
  if(b.r===0&&b.vi===2){const g=gen;esp(1).then(()=>{if(g!==gen||esta!=='juego'||BD.some(z=>z.r===2))return;SO.silba();const s=[0,5].filter(c=>!en(c,0)&&!(CA.g[0]===c&&CA.g[1]===0))[0];if(s===undefined)return;const n=bandido(2,s,0);n.f=-1.6;n.te=1.3;n.e='anda';brinca(n,s+.5,.62,1.1,.5)})}return}
 b.fuera=1;b.k='ko';b.fl=1;BD.splice(BD.indexOf(b),1);b.z=-1;const dc=b.c<3?-1:1,a=[b.c,b.f];
 if(b.r===0){gana(b);return}
 esp(.45).then(()=>an(.5,p=>{b.c=a[0]+dc*3.4*p;b.f=a[1]-.5*p;b.y=sin(p*PI)*1.4;b.ro=dc*p*9;b.op=1-p*p})).then(()=>b.quita())}
/* ---------- escenas ---------- */
const limpia=()=>{gen++;AN=[];MU=[];BD=[];BAL=[];PO=[];esfera=null;saltando=0;cola=null;inv=0;tie=0;sg=0;tab=0};
const INI=[[2,1],[4,0],[0,2]];
const reto=()=>window.RETO&&RETO(R_,'b','¡ESQUIVA|Y PÍSALOS!','Cáeles encima')||cartel('¡Esquiva y písalos!',2.6);
function partida(){limpia();ZO={k:1,x:3,y:3};TA.fill(1);R_.classList.add('jg');$('sal').classList.remove('on');vidas=3;esta='juego';CA=new Mu('toon','S',3.5,5.62,1.95);CA.g=[3,5];DP=amigo();INI.forEach((q,r)=>bandido(r,...q));esfera={de:BD[0]};SO.musica(1)}
function amigo(){const p=an_?[-1.1,4.2]:[.95,7.2];const m=new Mu('dp','S',p[0],p[1],an_?1.9:1.6);m.tem=.5;return m}
let txt=null;const cartel=(t,d)=>{txt={t,a:T,d}};
async function intro(){limpia();const g=gen,ok=()=>{if(g!==gen)throw 0};esta='intro';R_.classList.remove('jg');$('sal').classList.add('on');TA.fill(0);vidas=3;const po=!an_;
 const f0=po?-.55:-.45,J=bandido(0,2,0),F=bandido(1,4,0),C=bandido(2,0,0);[[J,3],[F,4.35],[C,1.75]].forEach(([b,c])=>{b.c=c;b.f=f0+(b===J?.12:0);b.k='bol'});
 CA=new Mu('toon','N',3.9,8.6,1.95);CA.g=[3,5];DP=new Mu('dp','N',2.2,8.2,2.2);DP.tem=0;ZO={k:1.12,x:3,y:5.2};
 try{SO.aire();SO.galope();zoom(1,3,3,1.7);
  // llegan al galope desde abajo
  const llega=async(m,c,f,n)=>{const a=[m.c,m.f];for(let i=1;i<=n;i++){await brinca(m,a[0]+(c-a[0])*i/n,a[1]+(f-a[1])*i/n,.45,.26);polvo(m.c,m.f,3,.6)}};
  await Promise.all([llega(DP,2.1,4.4,5),llega(CA,4,4.9,5)]);ok();SO.cae();DP.k='S';await esp(.25);ok();SO.silba();
  // la camara va a los bandidos: el Jefe ensena la esfera
  await zoom(po?1.75:1.7,3,f0-.7,.9);ok();await esp(.35);ok();J.k='or';esfera={de:J,mano:1};SO.orbe();an(.3,p=>{J.sy=1+.08*sin(p*PI)});await esp(.45);ok();SO.risa();an(.75,p=>{J.y=abs(sin(p*PI*3))*.14});await esp(.95);ok();
  // Dos peones la reconoce: es suya
  DP.k='N';await zoom(po?1.6:1.55,2.4,4.1,.55);ok();DP.k='G';DP.tem=1;SO.grito();an(.7,p=>{DP.y=abs(sin(p*PI*3))*.4});await esp(.8);ok();DP.tem=.4;CA.k='N';
  // se levanta el tablero y sacan las armas
  zoom(1,3,3,.7);SO.tambor();for(let i=0;i<36;i++){const c=i%6,f=floor(i/6);esp(.05*(5-f)+.035*abs(c-2.5)).then(()=>{if(!(c%2))SO.tabla(i);return an(.3,p=>{TA[i]=max(.01,1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2))})}).then(()=>{TA[i]=1})}
  esfera.mano=0;J.k='bol';await esp(.75);ok();const am=amigo(),ax=am.c,af=am.f,aa=am.al;am.quita();
  await Promise.all([J,F,C].map((b,r)=>esp(r*.09).then(()=>brinca(b,INI[r][0]+.5,INI[r][1]+.62,1.2,.42)).then(()=>{b.g=[...INI[r]];SO.cae();polvo(b.c,b.f,5,.7)})).concat([brinca(CA,3.5,5.62,.8,.4).then(()=>{CA.k='S'}),brinca(DP,ax,af,1,.45).then(()=>{DP.k='S'}),an(.45,p=>{DP.al=2.2+(aa-2.2)*p})]));ok();
  [J,F,C].forEach(b=>{b.d='S';pose(b)});SO.clic();await esp(.55);ok();J.fg=0;SO.pum(1.1);tie=.4;an(.2,p=>{[J,F,C].forEach(b=>{b.fg=1-p})});await esp(.3);ok();[J,F,C].forEach(b=>{b.k='bol';b.fg=0;b.e='mira';b.te=.5+rnd()*.7});$('sal').classList.remove('on');R_.classList.add('jg');esta='juego';sg=0;reto();SO.musica(1)
 }catch(e){if(e!==0)throw e}}
async function gana(J){const g=gen,ok=()=>{if(g!==gen)throw 0};esta='final';SO.musica(0);BAL=[];R_.classList.remove('jg');const po=!an_;
 try{ // los que queden salen corriendo
  BD.splice(0).forEach(b=>{b.k='la';const s=b.c<3?-1:1;b.fl=s;an(1,p=>{b.c+=s*.09;b.y=abs(sin(p*PI*5))*.25;b.op=1-max(0,p-.6)/.4}).then(()=>b.quita())});
  // la esfera sale por los aires y cae despacio en el centro
  const w=[J.c,J.f];esfera={c:w[0],f:w[1],y:2,k:1};SO.orbe();an(.9,p=>{esfera.c=w[0]+(3-w[0])*su(p);esfera.f=w[1]+(3.1-w[1])*su(p);esfera.y=2+3*sin(p*PI)*(1-p*.3)-1*p});zoom(po?1.3:1.35,3,2.7,1);await esp(1);ok();SO.brillo();
  const s=J.c<3?-1:1;J.k='ko';an(.8,p=>{J.c=w[0]+s*4*p;J.y=sin(p*PI)*1.6;J.ro=s*p*8;J.op=1-p*p}).then(()=>J.quita());SO.ay();
  // Dos peones va a por ella
  CA.k='N';CA.fl=1;DP.k=DP.c<3?'E':'W';brinca(CA,4.7,4,.7,.35).then(()=>{CA.k='3'});const d0=[DP.c,DP.f,DP.al];DP.tem=0;an(1.05,p=>{DP.al=d0[2]+(2.5-d0[2])*p});for(let i=1;i<=3;i++){SO.paso();await brinca(DP,d0[0]+(3-d0[0])*i/3,d0[1]+(3.6-d0[1])*i/3,.6,.32);polvo(DP.c,DP.f,4,.6);ok()}DP.k='S';await esp(.25);ok();
  // la toca y recupera el color
  const y0=esfera.y,f0=esfera.f;SO.gana();DP.k='V';an(.5,p=>{esfera.y=y0+(3.05-y0)*su(p);esfera.f=f0+(3.6-f0)*p});an(1.1,p=>{esfera.on=p;DP.col=su(p);DP.y=abs(sin(p*PI*3))*.4});CA.k='2';tie=.12;polvo(3,3.6,14,1.6);await esp(1.25);ok();esfera.on=0;SO.brillo();DP.y=0;zoom(po?1.9:1.8,3,2.7,1);await an(1,p=>{tab=su(p)});ok();$('pre').classList.add('on');esta='premio';SO.brillo();
  let k=0;(async()=>{while(vivo&&g===gen){await esp(.55);if(g!==gen||!vivo)return;k++;DP.k=k%4===3?'S':'V';CA.k=k%2?'3':'4'}})();try{$('seg').focus({preventScroll:true})}catch(_){}
 }catch(e){if(e!==0)throw e}}
/* ---------- pintar ---------- */
function orbeEn(){const e=esfera;if(!e)return null;if(e.de){const b=e.de,[X,Y]=P(b.c,b.f),w=TW(b.f),s=w*b.al/330;return b.k==='or'?[X+(72*b.fl)*s,Y-b.y*w*.72-351*s*b.sy,w*.215,w,X,Y]:[X-b.fl*w*.52,Y-b.y*w*.72-w*(1.32+.06*sin(T*4)),w*.23,w,X,Y]}const[X,Y]=P(e.c,e.f),w=TW(e.f);return[X,Y-e.y*w*.72,w*.3,w,X,Y]}
function brilla(o_,k=1){const[X,Y,r]=o_,q=1+.08*sin(T*5);x.save();for(let i=0;i<14;i++){const h=i/14*360+T*70,a0=i/14*2*PI-T*.3,g=x.createRadialGradient(X,Y,r*.8,X,Y,r*4.4*q);g.addColorStop(0,'hsla('+h+',100%,62%,'+.62*k+')');g.addColorStop(.4,'hsla('+h+',100%,60%,'+.28*k+')');g.addColorStop(1,'hsla('+h+',100%,60%,0)');x.fillStyle=g;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,r*4.4*q,a0,a0+2*PI/14+.02);x.fill()}
 x.lineCap='round';x.lineWidth=max(1.4,r*.11);for(let i=0;i<8;i++){const a=i*PI/4+T*.5,l=1.45+.16*sin(T*6+i*2);x.strokeStyle='hsla('+(i*45+T*70)+',100%,66%,.95)';x.beginPath();x.moveTo(X+cos(a)*r*1.24,Y+sin(a)*r*1.24);x.lineTo(X+cos(a)*r*l,Y+sin(a)*r*l);x.stroke()}x.drawImage(OR,X-r,Y-r,r*2,r*2);x.restore()}
function pinta(){if(!fo||!BA){x.fillStyle='#000';x.fillRect(0,0,cv.width,cv.height);return}x.setTransform(D,0,0,D,0,0);const s=tie>0&&!QUIETO?tie*18:0,[zx,zy]=P(ZO.x,ZO.y),mx=W/2+(zx-W/2)*(1/ZO.k),my=H/2+(zy-H/2)*(1/ZO.k);x.fillStyle='#000';x.fillRect(0,0,W,H);
 // el zoom acerca el punto al centro sin salirse del dibujo
 const k=ZO.k,tx=min(0,max(W-W*k,W/2-zx*k)),ty=min(0,max(H-H*k,H/2-zy*k));x.translate((k>1?tx:0)+(rnd()-.5)*s,(k>1?ty:0)+(rnd()-.5)*s);x.scale(max(1,k),max(1,k));x.drawImage(fo,0,0,W,H);
 // pega el sol: rayos que giran y calor
 {const X=OX+S.sol[0]*K,Y=OY+S.sol[1]*K,r=S.sol[2]*K;x.save();x.translate(X,Y);x.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<12;i++){const a=i*PI/6+T*.12,l=r*(5.5+1.2*sin(T*1.3+i*1.7));x.beginPath();x.moveTo(cos(a-.05)*r*1.5,sin(a-.05)*r*1.5);x.lineTo(cos(a-.1)*l,sin(a-.1)*l);x.lineTo(cos(a+.1)*l,sin(a+.1)*l);x.lineTo(cos(a+.05)*r*1.5,sin(a+.05)*r*1.5);x.fill()}const g=x.createRadialGradient(0,0,r*.8,0,0,r*3.4);g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.globalAlpha=.75+.25*sin(T*2);x.beginPath();x.arc(0,0,r*3.4,0,7);x.fill();x.restore()}
 tablero();
 const O=orbeEn();if(O&&TA[0]>0){const g=x.createRadialGradient(O[4],O[5],0,O[4],O[5],O[3]*1.5);g.addColorStop(0,'hsla('+T*90%360+',95%,62%,.42)');g.addColorStop(1,'hsla('+T*90%360+',95%,62%,0)');x.save();x.translate(O[4],O[5]);x.scale(1,.5);x.translate(-O[4],-O[5]);x.fillStyle=g;x.beginPath();x.arc(O[4],O[5],O[3]*1.5,0,7);x.fill();x.restore()}
 if(esta==='juego'&&CA)for(const[c,f]of saltos()){const b=en(c,f),[X,Y]=P(c+.5,f+.5),w=TW(f+.5),q=1+.07*sin(T*5);if(b){cam(quad(c,f,.07));x.lineWidth=w*.07;x.strokeStyle='#fff';x.stroke();x.lineWidth=w*.03;x.strokeStyle='#111';x.stroke()}else{x.beginPath();x.ellipse(X,Y,w*.15*q,w*.1*q,0,0,7);x.fillStyle='#161412';x.fill();x.lineWidth=w*.03;x.strokeStyle='#fff';x.stroke()}}
 PO.forEach(p=>{const u=p.t/p.l,[X,Y]=P(p.c+cos(p.a)*p.v*u*.7,p.f+sin(p.a)*p.v*u*.4),w=TW(p.f);x.globalAlpha=.75*(1-u);x.fillStyle='#fbf8f0';x.strokeStyle='#4a463e';x.lineWidth=1;x.beginPath();x.arc(X,Y-u*w*.25,w*p.s*(1+u),0,7);x.fill();x.stroke()});x.globalAlpha=1;
 const L=[...MU].sort((a,b)=>(a.f+a.z*.01)-(b.f+b.z*.01));let ob=0;const bal=q=>{const[X,Y0]=P(q.c,q.f),w=TW(q.f),Y=Y0-w*.55,[ax,ay]=P(q.c-q.u*min(1.1,q.t*8.2),q.f-q.v*min(1.1,q.t*8.2));x.globalAlpha=.3;x.fillStyle='#000';x.beginPath();x.ellipse(X,Y0,w*.13,w*.05,0,0,7);x.fill();x.globalAlpha=1;x.lineCap='round';x.strokeStyle='#fff';x.lineWidth=w*.1;x.beginPath();x.moveTo(ax,ay-w*.55);x.lineTo(X,Y);x.stroke();x.strokeStyle='#2a2824';x.lineWidth=w*.035;x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X,Y,w*.15,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(X,Y,w*.11,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X-w*.035,Y-w*.04,w*.03,0,7);x.fill()};
 const B=[...BAL].sort((a,b)=>a.f-b.f);for(const m of L){while(B.length&&B[0].f<m.f-.1)bal(B.shift());if(m===CA&&inv>.2&&floor(T*14)%2&&esta==='juego')continue;if(esfera&&esfera.de===m&&O&&m.k!=='or'){brilla(O);ob=1}m.pinta();if(esfera&&esfera.de===m&&O&&m.k==='or'){brilla(O,.9);ob=1}}B.forEach(bal);
 if(O&&!ob){if(esfera.on){x.save();x.translate(O[0],O[1]);for(let i=0;i<12;i++){const a=i*PI/6+T*.6;x.fillStyle='hsla('+i*30+',100%,60%,'+.36*sin(esfera.on*PI)+')';x.beginPath();x.moveTo(0,0);x.lineTo(cos(a-.1)*W*1.4,sin(a-.1)*W*1.4);x.lineTo(cos(a+.1)*W*1.4,sin(a+.1)*W*1.4);x.fill()}x.restore()}brilla(O)}
 x.setTransform(D,0,0,D,0,0);
 // vidas: tres herraduras
 if(esta==='juego'||esta==='pierde'){const e=parseFloat(getComputedStyle(R_).getPropertyValue('--sa'))||0;for(let i=0;i<3;i++){const X=W/2+(i-1)*40,Y=48+e,v=i<vidas;x.save();x.translate(X,Y);x.lineCap='butt';for(const[l,c]of[[11,'#111'],[6.5,v?'#fff':'#55514a']]){x.lineWidth=l;x.strokeStyle=c;x.beginPath();x.arc(0,-1,10,PI*.72,PI*.28);x.stroke()}x.fillStyle=v?'#111':'#2a2824';for(let j=0;j<5;j++){const a=PI*(.86+j*.32);x.beginPath();x.arc(cos(a)*10,-1+sin(a)*10,1.3,0,7);x.fill()}x.restore()}}
 if(txt){const u=(T-txt.a)/txt.d;if(u>1)txt=null;else{const k=min(1,u*9),z=1+.25*(1-k)*(1-k);x.globalAlpha=min(k,(1-u)*6,1);x.save();x.translate(W/2,H*(an_?.2:.17)-(u>.85?(u-.85)*60:0));x.scale(z,z);x.font='700 '+min(38,W*.088)+"px 'Cormorant Garamond',Georgia,serif";x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=8;x.strokeStyle='#111';x.strokeText(txt.t,0,0);x.fillStyle='#fff';x.fillText(txt.t,0,0);x.restore();x.globalAlpha=1}}
 // circulo negro sobre la skin nueva
 if(tab>0&&DP){const q=P(DP.c,DP.f),w=TW(DP.f)*k,cx=q[0]*k+(k>1?tx:0),cy=q[1]*k+(k>1?ty:0)-w*1.22,r=hypot(W,H)*(1-tab)+min(W*.46,H*.3,w*1.95)*tab;x.fillStyle='#05050a';x.beginPath();x.rect(0,0,W,H);x.moveTo(cx+r,cy);x.arc(cx,cy,r,0,2*PI,true);x.fill()}
 // pelicula vieja: rayas y motas
 if(!QUIETO){const n=floor(T*12),h=i=>{const e=sin(n*12.9+i*78.2)*43758.5;return e-floor(e)};x.fillStyle='rgba(255,255,255,.16)';if(h(1)<.35)x.fillRect(h(2)*W,0,1,H);x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<3;i++)if(h(3+i)<.3)x.fillRect(h(6+i)*W,h(9+i)*H,2,2+h(12+i)*5);x.fillStyle='rgba(0,0,0,'+.05*h(20)+')';x.fillRect(0,0,W,H)}}
/* ---------- bucle ---------- */
let ul=performance.now();function paso(dt){T+=dt;tie=max(0,tie-dt);for(const a of[...AN]){if(!AN.includes(a))continue;a.t+=dt;const p=min(1,a.t/a.d);a.f(p);if(p>=1){const i=AN.indexOf(a);if(i>=0)AN.splice(i,1);a.r()}}
 PO=PO.filter(p=>(p.t+=dt)<p.l);if(esta==='juego'){sg+=dt;inv-=dt;for(const b of[...BD])if(!b.fuera)piensa(b,dt);balas(dt)}}
function cuadro(n){if(!vivo)return;const dt=min(.05,(n-ul)/1000);ul=n;if(!window.BANDMANO){if(!document.hidden&&!window.RETON)paso(max(0,dt));pinta()}requestAnimationFrame(cuadro)}
/* ---------- mandos ---------- */
const alTocar=e=>{if(e.target.closest('button'))return;if(esta==='intro'){if(T-t0>.6)salta();return}if(esta!=='juego'||!CA)return;const r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top,de=saltando?null:CA.g;let m=null,d=1e9;
 // el salto valido mas cercano al dedo; si tocas lejos de todos, no salta
 for(const q of saltos()){const[X,Y]=P(q[0]+.5,q[1]+.5),w=TW(q[1]+.5),o_=en(...q),k=min(hypot((a-X)/w,(b-Y)/(w*.8)),o_?hypot((a-X)/w,(b-Y+w*.8)/(w*1.2)):9);if(k<d){d=k;m=q}}
 if(m&&d<.85)mueve(...m);else if(!saltando)SO.no()};
let t0=0;function salta(){if(esta!=='intro')return;const g=gen;esta='corta';gen++;AN=[];corte(()=>{partida();reto()})}
R_.addEventListener('pointerdown',alTocar);
const tecla=e=>{if(e.key==='Escape'){if(esta==='intro')salta();else if(esta!=='premio')o.sale()}};addEventListener('keydown',tecla);
$('atr').onclick=()=>{if(esta==='juego'||esta==='pierde'){esta='sale';SO.musica(0);o.sale()}};$('ret').onclick=()=>{if(esta==='juego'){SO.musica(0);partida()}};
$('seg').onclick=()=>{if(esta==='premio'){esta='sale';o.gana()}};
return{carga:carga.then(()=>{t0=T;requestAnimationFrame(cuadro);if(QUIETO){partida();reto()}else intro()}),fin(){vivo=false;gen++;AN=[];removeEventListener('resize',talla);removeEventListener('keydown',tecla);SO.fin()},
 // para las pruebas
 dbg:{paso,pinta,mueve,saltos,partida,salta,est:()=>({esta,vidas,sg,g:CA&&CA.g,saltando,inv,b:BD.map(b=>({r:b.r,g:b.g,e:b.e,d:b.d,te:b.te,vi:b.vi,k:b.k})),bal:BAL.map(q=>[q.c,q.f,q.u,q.v]),T}),set:v=>{vidas=v}}}};
