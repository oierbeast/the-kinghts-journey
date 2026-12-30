/* Charlas de cerca: fondo propio, el personaje con cuatro poses, tu caballo delante y una voz de balbuceo distinta para cada uno.
   La abre habla() de ciudad/hd.js si alguno de los que hablan tiene ficha aqui; si no la tiene, o su dibujo no carga, siguen los bocadillos de siempre.
   CIUCHARLA({L,yo,snd}) -> promesa: true si se ha visto (o saltado), false si no se pudo abrir. L = [[personaje|'yo',texto,pose?],...]
   Imagenes: ciudad/charlas/<id>.webp (4 poses en fila, la peana en el centro de cada casilla) y f-<id>.webp (fondo). */
(()=>{'use strict';
/* n nombre · c color · h encoge (1 = normal) · w ancho de la casilla (alto 728) · x donde pisa (%) · g gesto de cada pose: ri rie, tb tiembla, no nada · v voz: f tono, o onda, t tamano de la boca (menos = mas grave), r ronquera, p prisa, s cuanto canta, vol volumen */
const V='?v=1',F={
potro:{n:'Rey Potro',c:'#b3372b',w:484,x:57,h:.8,g:['','ri','tb',''],v:{f:330,vol:.8,o:'triangle',t:1.34,r:0,p:24,s:5}},
salitre:{n:'Salitre',c:'#a5482b',w:538,x:58,g:['','','','ri'],v:{f:92,vol:1.7,o:'sawtooth',t:.86,r:.75,p:32,s:2}},
alba:{n:'Alba',c:'#4a79a8',w:466,x:58,g:['','','',''],v:{f:262,vol:0.7,o:'triangle',t:1.16,r:0,p:32,s:2.5}},
teo:{n:'Teo',c:'#b5830f',w:504,x:58,g:['','','',''],v:{f:124,o:'sawtooth',t:.9,r:.12,vol:1.3,p:34,s:1.5}},
hermano:{n:'Tu hermano',c:'#3e5068',w:414,x:58,g:['','','',''],v:{f:112,vol:1.35,o:'sawtooth',t:.98,r:0,p:28,s:.7}},
eusebio:{n:'Eusebio',c:'#4c6b34',w:406,x:58,g:['','','','ri'],v:{f:168,vol:1.5,o:'sawtooth',t:1,r:.45,p:33,s:3}},
nico:{n:'Nico',c:'#2c3d74',w:526,x:56,g:['tb','','tb',''],v:{f:310,vol:0.8,o:'square',t:1.28,r:0,p:20,s:5}},
rafa:{n:'Rafa',c:'#a92f2a',w:752,x:60,h:.86,g:['','','','ri'],v:{f:118,o:'square',t:.95,r:.25,p:22,s:2.5}},
aurora:{n:'Aurora',c:'#a8791c',w:450,x:56,g:['','','',''],v:{f:288,vol:0.6,o:'sine',t:1.2,r:0,p:32,s:4}},
bruno:{n:'Bruno',c:'#c2621a',w:488,x:58,g:['','','',''],v:{f:72,vol:1.5,o:'square',t:.78,r:.5,p:30,s:1}},
rosa:{n:'Rosa',c:'#86324f',w:428,x:58,g:['','','ri',''],v:{f:205,vol:1.15,o:'sawtooth',t:1.08,r:.1,p:25,s:3.5}}};
const YO={n:'Tú',c:'#c0562b',v:{f:215,o:'triangle',t:1.08,r:0,p:26,s:3}};
/* que pose lleva cada frase (1 a 4, de izquierda a derecha en la hoja). Una frase que no este aqui usa la 1, o la 2 si lleva exclamacion */
const PO={
'La isla no se mueve. Yo tampoco, hasta que aparezca esa llave.':1,'Veinte años con este mapa y no hay quien lo ande.':3,'En la isla hay una corona enterrada. Quien se la ponga, es rey.':3,'Mi mapa va a saltos raros. Veinte años y no hay quien lo ande.':1,'Y vas tú y entras por la puerta andando así.':4,'Veinte años. Y vas tú y lo lees andando.':4,'Yo pongo la barca. El tesoro para mí, la corona para ti.':2,'Solo me falta la llave del candado.':3,'¡Mi llave! Sube, que sopla bueno.':2,'¡Mi llave! Cuando sople bueno, te guardo sitio.':4,'La isla sigue ahí. Paciencia, majestad.':4,'Sopla bueno, majestad. ¿Zarpamos?':2,'Agárrate. Y si ves piedras con cara, tú mira al agua.':3,'Pues ya estamos. Huele igual que hace...':3,'Que huele a isla. Eso.':1,'Serán de un cangrejo.':1,'Un cangrejo grande. Tú síguelas, que yo cuido la barca.':2,'Date prisa. Aquí la marea sube a golpes.':3,'Esa escalera ya estaba. Digo yo. No sé. ¿Por qué me preguntas?':3,'Del mar. El mar trae de todo.':1,'...':3,'Sube tú. Yo tengo que vigilar la barca.':2,'Aquí te espero. Siempre espero.':1,'La isla sigue ahí. Paciencia, grumete.':2,
'Si parpadea dos veces, es que cena aquí.':3,'Si te vas, vuelve. O al menos manda una luz.':1,'Dijo que volvía antes de la marea. No dijo cuál.':3,'A veces creo que me lo inventé.':1,'¿Le llevas esta carta? Está en el faro.':2,'El puente es curvo. Tú puedes.':2,'¿Que encienda el farolillo? Por fin un plan.':4,'Dos destellos. Existe.':4,
'Las torres andamos en línea recta, y ese puente es curvo.':2,'Desde aquí se ve todo, menos lo de abajo.':1,'¿De Alba? Dile que encienda su farolillo.':3,'Yo contesto con el faro.':4,'Voy en cuanto pongan el puente recto.':1,
'Enciendo doce farolas. La del faro no me la dejan.':1,'De noche la ciudad hace menos ruido. Un poco.':3,
'Llevo un contenedor colgado desde el martes. No preguntes.':2,'¿Albarán? Sin albarán no hay caballo.':3,
'Castañas calientes. Queman, pero consuelan.':2,'Por esa escalera se baja a los pantalanes.':3,
'Los caballos bajaban por esa escalera antes de que hubiera taxis.':2,'Tú no andas como los demás. Eso es bueno.':4,'¿Una partida? La mesa cojea, pero aguanta.':3,'Los caballos siempre saltan por donde no miro.':2,
'Por debajo de la vía hay un paso. Yo no le he dicho nada.':3,'¿Se aloja con nosotros? Tenemos establo. Digo, suite.':1,
'En este barrio todo son escaleras. La propina es aparte.':2,'No me quites los pedidos y nos llevaremos bien.':3,
'Me ha llamado el Primo. Está preocupado.':4,'Nunca saliste de la ciudad. Yo te habría visto.':3,'Descansa. El lunes tienes un despacho a mi lado.':2,'Mi puerta sigue abierta. La de arriba, la del ascensor.':2,'Aquí ya eres alguien.':3,'Yo también soñé con irme.':1,'Yo también lo encontré. Yo no fui.':4,'Llega a tu sitio a la vez que yo al mío, y es tuyo.':2,'Si me ganas, te llevas la mesa coja.':4,'Por esta rendija entra viento. La tapo con un papel.':1,'Llega a la barca sin que te pille el haz, y es tuyo.':4};
const pose=(t,p)=>(p||PO[t]||(/¡/.test(t)?2:1))-1;
/* ---- voz: una silaba por vocal escrita, con las resonancias de esa vocal ---- */
const VO={a:[800,1250],e:[480,1900],i:[300,2300],o:[480,900],u:[330,780]},LISA={á:'a',é:'e',í:'i',ó:'o',ú:'u',ü:'u',y:'i'};
function silaba(ac,out,v,q,k,u,preg){const t=ac.currentTime+.005,d=.085,s=ac.createOscillator(),e=ac.createGain(),m=ac.createGain(),sube=preg&&u>.7?(u-.7)*16:-u*1.5,no=[0,2,-1,3,1,-2,2,0,-3,1][k%10]*v.s/3+sube,f=v.f*Math.pow(2,no/12),L=[s];
 s.type=v.o;s.frequency.setValueAtTime(f*1.05,t);s.frequency.exponentialRampToValueAtTime(f*.94,t+d);
 VO[q].forEach((h,i)=>{const b=ac.createBiquadFilter(),g=ac.createGain();b.type='bandpass';b.frequency.value=h*v.t;b.Q.value=i?7:4;g.gain.value=i?1.1:1.7;s.connect(b).connect(g).connect(m)});
 const g0=ac.createGain();g0.gain.value=v.o==='sine'||v.o==='triangle'?.55:.12;s.connect(g0).connect(m);
 if(v.r){const r=ac.createOscillator(),rg=ac.createGain();r.type='sawtooth';r.frequency.value=31;rg.gain.value=v.r*.5;m.gain.value=1-v.r*.4;r.connect(rg).connect(m.gain);L.push(r)}
 const vol=(v.vol||1)*.3;e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(vol,t+.014);e.gain.setValueAtTime(vol,t+d*.5);e.gain.exponentialRampToValueAtTime(.0006,t+d);m.connect(e);e.connect(out);
 for(const o of L){o.start(t);o.stop(t+d+.02)}s.onended=()=>e.disconnect()}
/* ---- imagenes ---- */
const IM=new Map,ima=u=>{if(!IM.has(u))IM.set(u,new Promise(r=>{const i=new Image();i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>r(i),()=>r(i));i.onerror=()=>{IM.delete(u);r(null)};i.src=u}));return IM.get(u)};
const DI='ciudad/charlas/',pre=(id,fo)=>F[id]?Promise.all([ima(DI+id+'.webp'+V),ima(DI+'f-'+(fo||id)+'.webp'+V)]):Promise.resolve([]);
const CSS=`#cha{position:fixed!important;inset:0;z-index:9000;background:#07060d;overflow:hidden;opacity:0;transition:opacity .2s;touch-action:manipulation;user-select:none;-webkit-user-select:none;cursor:pointer;font-family:Nunito,system-ui,sans-serif}#cha.on{opacity:1}
#cha .bo{position:absolute;inset:-30px;background-size:cover;background-position:50% 40%;filter:blur(20px) brightness(.45)}
#cha .es{position:absolute;top:0;bottom:0;left:50%;width:100%;max-width:max(62vh,330px);transform:translateX(-50%);overflow:hidden}
#cha .fo{position:absolute;inset:-2%;background-size:cover;background-position:50% 100%;animation:chF 14s ease-in-out infinite alternate}@keyframes chF{to{transform:scale(1.045) translateY(1%)}}
#cha .vi{position:absolute;inset:0;background:linear-gradient(#0000 55%,#05040cb0);pointer-events:none}
#cha .fi{position:absolute;transform-origin:50% 100%;transform:translateX(-50%);transition:filter .22s}#cha .fi::before{content:"";position:absolute;left:50%;bottom:-2.5%;width:var(--so);height:8%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,#000d,#0008 60%,#0000)}
#cha .fi div,#cha .fi i{position:absolute;inset:0;transform-origin:50% 100%;background-repeat:no-repeat}#cha .fi>div{animation:chR 3.1s ease-in-out infinite}@keyframes chR{50%{transform:scale(1.006,.986)}}
#cha .el{bottom:20%;height:min(calc(54%*var(--h)),calc(122vw*var(--h)));z-index:2}#cha .el i{background-size:400% 100%}#cha .tu{left:17%;bottom:16.5%;height:min(27%,60vw);z-index:3}#cha .tu i{background-size:contain;background-position:50% 100%}
#cha .fi.no{filter:brightness(.62) saturate(.85)}#cha .ha i{animation:chH .3s ease-in-out infinite}@keyframes chH{50%{transform:scale(1.012,.978)}}
#cha .ri i{animation:chJ .2s ease-in-out infinite}@keyframes chJ{0%{transform:rotate(-.7deg)}50%{transform:translateY(-1.6%) rotate(.9deg)}to{transform:rotate(-.7deg)}}#cha .tb i{animation:chT .11s linear infinite}@keyframes chT{0%{transform:translateX(-.5%)}50%{transform:translateX(.5%)}to{transform:translateX(-.5%)}}
#cha .ca{position:absolute;z-index:5;left:10px;right:10px;bottom:calc(12px + env(safe-area-inset-bottom,0px));min-height:108px;box-sizing:border-box;padding:22px 18px 24px;border-radius:16px;background:#fdf6e2;border:3px solid #3a2a1c;box-shadow:0 5px 0 #0007,inset 0 0 0 3px #e7c878;color:#2b2118;text-shadow:none;font:700 1.12rem/1.36 Nunito,system-ui,sans-serif;text-align:left}
#cha .ca b{position:absolute;top:-18px;right:16px;padding:4px 14px 5px;border-radius:10px;border:2.5px solid #3a2a1c;color:#fff;text-shadow:none;font:800 .95rem/1.2 Nunito,system-ui,sans-serif}#cha .ca.yo b{right:auto;left:16px}#cha .ca u{text-decoration:none;opacity:0}
#cha .ca s{position:absolute;right:14px;bottom:6px;text-decoration:none;color:#8a6a3a;font-size:.85rem;opacity:0}#cha .ca.ya s{opacity:1;animation:chS .6s ease-in-out infinite alternate}@keyframes chS{to{transform:translateY(3px)}}
#cha button{position:absolute;z-index:6;top:calc(12px + env(safe-area-inset-top,0px));right:12px;min-height:44px;padding:0 18px;border:0;border-radius:22px;background:#000a;color:#fff;font:700 .95rem Nunito,system-ui,sans-serif;cursor:pointer}
@media(prefers-reduced-motion:reduce){#cha *{animation:none!important}}`;
let abierta=0;
/* p.fondo cambia el fondo del personaje (Salitre en la playa: 'isla-playa') */
async function charla({L,yo,snd}){const q0=L.find(l=>F[l[0]&&l[0].id]);if(!q0||abierta)return false;const id=q0[0].id,f=F[id];abierta=1;
 const[im,fo]=await Promise.race([pre(id,q0[0].fondo),new Promise(r=>setTimeout(r,2500,[]))]);if(!im||!fo){abierta=0;return false}
 return new Promise(res=>{const R=document.createElement('div'),Q=matchMedia('(prefers-reduced-motion:reduce)').matches;R.id='cha';R.setAttribute('role','dialog');R.setAttribute('aria-label','Charla con '+f.n);
 R.innerHTML=`<style>${CSS}</style><div class="bo"></div><div class="es"><div class="fo"></div><div class="vi"></div><div class="fi el no" style="left:${f.x}%;aspect-ratio:${f.w}/728;--h:${f.h||1};--so:${Math.round(30000/f.w)}%"><div><i></i></div></div><div class="fi tu no" style="aspect-ratio:.72;--so:80%"><div><i></i></div></div><div class="ca" aria-live="polite"><b></b><span></span><s>▼</s></div><button type="button">Saltar</button></div>`;
 const $=s=>R.querySelector(s),u=`url("${fo.src}")`,el=$('.el'),tu=$('.tu'),ei=$('.el i'),ca=$('.ca'),tx=$('.ca span'),nb=$('.ca b');$('.bo').style.backgroundImage=$('.fo').style.backgroundImage=u;ei.style.backgroundImage=`url("${im.src}")`;if(yo)$('.tu i').style.backgroundImage=`url("${yo}")`;else tu.style.display='none';
 let k=-1,n=0,txt='',v=null,ult=0,sil=0,rel=0,quien=null,po=-1,fin=0,t0=performance.now();
 const bota=(e,a)=>{!Q&&e.firstChild.animate([{transform:'none'},{transform:`scale(${1+a},${1-a*1.3})`,offset:.25},{transform:`translateY(-${a*55}%) scale(${1-a*.5},${1+a*.7})`,offset:.55},{transform:'none'}],{duration:300,easing:'ease-out'})};
 const pinta=()=>{tx.textContent=txt.slice(0,n);const r=document.createElement('u');r.textContent=txt.slice(n);tx.appendChild(r)};
 const acaba=()=>{if(fin)return;fin=1;clearInterval(rel);removeEventListener('keydown',tec,true);R.classList.remove('on');setTimeout(()=>{R.remove();abierta=0;res(true)},200)};
 const calla=()=>{clearInterval(rel);rel=0;n=txt.length;pinta();ca.classList.add('ya');el.classList.remove('ha');tu.classList.remove('ha')};
 const sig=()=>{if(++k>=L.length)return acaba();const[q,t,p]=L[k],y=q==='yo',d=y?YO:f,e=y?tu:el;txt=t;n=0;v=d.v;sil=ult=0;nb.textContent=d.n;nb.style.background=d.c;ca.className='ca'+(y?' yo':'');el.classList.toggle('no',y);tu.classList.toggle('no',!y);
  if(!y){const z=pose(t,p);if(z!==po){po=z;ei.style.backgroundPosition=z/3*100+'% 0';el.classList.remove('ri','tb');f.g[z]&&el.classList.add(f.g[z])}}
  if(quien!==e||!y)bota(e,y?.05:.045);quien=e;e.classList.add('ha');const preg=/\?$/.test(t);pinta();let esp=0;
  rel=setInterval(()=>{if(esp>0){esp--;return}const c=txt[n++];pinta();if(n>=txt.length){calla();return}if('.,;:?!'.includes(c))esp=c===','?4:7;
   const a=c.toLowerCase(),w=VO[a]?a:LISA[a];if(w){const T=performance.now();if(T-ult>66){ult=T;const s=sil++,u=n/txt.length;snd&&snd.voz&&snd.voz((A,o)=>silaba(A,o,v,w,s,u,preg))}}},v.p)};
 const toca=e=>{if(performance.now()-t0<200||fin)return;if(rel)calla();else sig()};
 const tec=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();acaba()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toca()}else if(e.key.startsWith('Arrow')){e.preventDefault();e.stopImmediatePropagation()}};
 R.onclick=toca;$('button').onclick=e=>{e.stopPropagation();acaba()};addEventListener('keydown',tec,true);document.body.appendChild(R);R.offsetWidth;R.classList.add('on');sig()})}
charla.tiene=q=>!!(q&&F[q.id]);charla.pre=pre;charla.fichas=F;charla.silaba=silaba;Object.defineProperty(charla,'abierta',{get:()=>!!abierta});
window.CIUCHARLA=charla})();
