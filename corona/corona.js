/* La corona de las 7 piezas (un secreto): cada mundo completado sin repetir casilla (todos sus niveles en dorado) da una pieza.
   Con las 7, el caballo principal (solo el, no las demas skins) la lleva puesta: en los niveles, en el mapa y en la pantalla principal.
   Con el traje de astronauta o el de la Pelicula no encaja: ahi flota encima de la cabeza.
   Los dibujos los corta editor/herramientas/corta_corona.py. Usa lo global de index.html (SET, LEVELS, knight, spr...), que la llama siempre con window.CORONA&& */
window.CORONA=(()=>{'use strict';
const MUN=[['Jardín',1,4,'#58c94a'],['Islas',5,8,'#2fb7e8'],['Desierto',9,12,'#ff9a2e'],['Nieve',13,16,'#cfeeff'],['Lava',17,20,'#f0382a'],['Espacio',21,25,'#9a5cff'],['Película',26,LEVELS.length,'#f4efe2']];
const hechos=z=>{let k=0;for(let i=MUN[z][1];i<=MUN[z][2];i++)k+=!!(SET.done&&SET.done[i]===1);return k},tiene=z=>hechos(z)===MUN[z][2]-MUN[z][1]+1;
const piezas=()=>MUN.map((_,z)=>z).filter(tiene),toda=()=>piezas().length===7;
// lo que ya estaba hecho antes de existir la corona cuenta, pero no se ensena pieza a pieza
if(!SET.cor7){SET.cor7=piezas();store()}
const nueva=()=>{const z=MUN.findIndex((_,i)=>tiene(i)&&!SET.cor7.includes(i));return z};

/* ---- los dibujos: entera (560x400), dos capas (detras y delante), las 7 piezas con su fantasma y la corona puesta en cada postura ---- */
const W=560,H=400,CEN=[[95,173],[168,123],[237,219],[355,138],[421,217],[167,327],[345,346]],POS='SCEWNJKGVLg';
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const D={};let lista=false,mal=false;Promise.all(['corona','capas','piezas','puesta'].map(n=>new Promise((o,x)=>{const i=D[n]=new Image();i.onload=o;i.onerror=x;i.src='corona/'+n+'.webp?v=3'}))).then(()=>lista=true,()=>mal=true);
const entera=()=>D.corona;
// el brillo: un halo calido que respira
let HAL=null;const halo=()=>{if(!HAL){HAL=lienzo(256,256);const c=HAL.getContext('2d'),g=c.createRadialGradient(128,128,8,128,128,126);g.addColorStop(0,'rgba(255,226,130,.85)');g.addColorStop(.45,'rgba(255,200,80,.32)');g.addColorStop(1,'rgba(255,190,60,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}return HAL};
const pieza=(c,i)=>c.drawImage(D.piezas,i*W,0,W,H,0,0,W,H),capa=(c,i)=>c.drawImage(D.capas,i*W,0,W,H,0,0,W,H);
// las que faltan se ven como un fantasma dorado
function puzle(c,tengo){pieza(c,7);tengo.forEach(i=>pieza(c,i))}
const mia=()=>baseSk()==='marble';
// que postura del marmol es este dibujo (''=ninguna: el astronauta y el de la Pelicula)
const CUAL={V1:'E',V4:'W',H:'S',Q:'C'},nom=k=>CUAL[k]||k;
function postura(t){for(const o of[ROP.marble&&ROP.marble.K,ROP.marble_b&&ROP.marble_b.K,KSK.marble,KSK.marble_b])for(const k in o)if(o[k]&&o[k].tex===t)return POS.includes(nom(k))?nom(k):'';return ''}
function posturaSrc(u){for(const o of[ROP.marble&&ROP.marble.src,ROP.marble_b&&ROP.marble_b.src,MAR,MARB])for(const k in o)if(o[k]&&(o[k]===u||u.endsWith('/'+o[k])))return POS.includes(nom(k))?nom(k):'';return ''}

/* ---- donde tiene la cabeza cada dibujo: [x de -.5 a .5, y de 0 a 1] del punto mas alto ---- */
const CAB=new Map();
function cabeza(im){const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=im.src||im;if(!w)return null;if(CAB.has(k))return CAB.get(k);let q=[0,.96];
 try{const A=100,B=Math.round(100*h/w),c=lienzo(A,B),x=c.getContext('2d');x.drawImage(im,0,0,A,B);const d=x.getImageData(0,0,A,B).data,op=(i,j)=>d[(j*A+i)*4+3]>120;let y=0;for(;y<B;y++){let n=0;for(let i=0;i<A;i++)n+=op(i,y);if(n>2)break}let s=0,n=0;for(let j=y;j<Math.min(B,y+B*.12);j++)for(let i=0;i<A;i++)if(op(i,j)){s+=i;n++}if(n)q=[s/n/A-.5,1-y/B]}catch(_){}
 CAB.set(k,q);return q}

/* ---- puesta en el tablero ---- */
let S=null,HS=null,suave=null,PT=null;const ON=(a,b,c)=>{if(S)S.visible=a;if(HS)HS.visible=b;if(PT)PT.visible=c};
function tablero(now){const si=toda()&&mia()&&knight.visible&&spr.visible&&spr.material.map&&spr.material.map.image;if(!si){ON(false,false,false);return}
 if(!S){const t=new THREE.Texture(entera());t.needsUpdate=true;t.anisotropy=4;S=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));S.renderOrder=12;HS=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(halo()),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));HS.renderOrder=11;const u=new THREE.Texture(D.puesta);u.needsUpdate=true;u.anisotropy=4;u.repeat.set(1/11,1);PT=new THREE.Sprite(new THREE.SpriteMaterial({map:u,transparent:true,depthWrite:false,fog:false}));PT.renderOrder=12;knight.add(HS,S,PT)}
 const a=spr.material.rotation,T=MRM()?0:now/1000,m=cam.matrixWorld.elements,ke=postura(spr.material.map);
 if(ke){ // encajada: es una lamina del mismo tamano que la postura, con sitio de mas (60 a los lados y 110 arriba)
  ON(false,true,true);suave=null;PT.material.map.offset.x=POS.indexOf(ke)/11;PT.material.depthTest=spr.material.depthTest;PT.material.opacity=spr.material.opacity;PT.material.rotation=a;PT.scale.set(spr.scale.x*460/340,spr.scale.y*494/384,1);PT.center.set((60+spr.center.x*340)/460,spr.center.y*384/494);PT.position.copy(spr.position);
  const L=ke==='L',dx=((L?66:170)/340-spr.center.x)*spr.scale.x,dy=((L?150:360)/384-spr.center.y)*spr.scale.y,x=dx*Math.cos(a)-dy*Math.sin(a),y=dx*Math.sin(a)+dy*Math.cos(a);HS.material.depthTest=spr.material.depthTest;HS.material.opacity=spr.material.opacity*(.3+.14*Math.sin(T*2.6));HS.scale.set(spr.scale.x*.95,spr.scale.y*.62,1);HS.position.set(spr.position.x+m[0]*x+m[4]*y,spr.position.y+m[1]*x+m[5]*y,spr.position.z+m[2]*x+m[6]*y);return}
 ON(true,true,false);
 const q=cabeza(spr.material.map.image);if(!q){ON(false,false,false);return}if(!suave)suave=q.slice();suave[0]+=(q[0]-suave[0])*.3;suave[1]+=(q[1]-suave[1])*.3;
 // el dibujo mira siempre a la camara: la corona se coloca con su derecha y su arriba, y se inclina con el caballo
 const z=KH*.3,dx=(suave[0]+.5-spr.center.x)*spr.scale.x,dy=(suave[1]-spr.center.y)*spr.scale.y+z*(.62+.09*Math.sin(T*2.2)),x=dx*Math.cos(a)-dy*Math.sin(a),y=dx*Math.sin(a)+dy*Math.cos(a);
 S.material.depthTest=spr.material.depthTest;S.material.opacity=spr.material.opacity;S.material.rotation=a+.05*Math.sin(T*1.5);HS.material.depthTest=S.material.depthTest;HS.material.opacity=spr.material.opacity*(.5+.18*Math.sin(T*2.8));HS.scale.set(z*2.5*spr.scale.y/KH,z*2.1*spr.scale.y/KH,1);S.scale.set(z*W/H*spr.scale.y/KH,z*spr.scale.y/KH,1);
 S.position.set(spr.position.x+m[0]*x+m[4]*y,spr.position.y+m[1]*x+m[5]*y,spr.position.z+m[2]*x+m[6]*y+.01);HS.position.copy(S.position)}

/* ---- puesta en el mapa y el boton con las piezas ---- */
const CSS=document.createElement('style');CSS.textContent=`.cr7{position:absolute;inset:0;pointer-events:none}.cr7 canvas{position:absolute;display:block}.cr7 canvas{animation:cr7f 2.9s ease-in-out infinite;filter:drop-shadow(0 0 5px #ffd76ad0) drop-shadow(0 0 13px #ffbe4680)}.cr7.pu canvas{animation-name:cr7p}@keyframes cr7p{50%{filter:drop-shadow(0 0 7px #ffe08af0) drop-shadow(0 0 17px #ffc850b0)}}@keyframes cr7f{50%{transform:translateY(-9%) rotate(2.5deg);filter:drop-shadow(0 0 8px #ffe08aff) drop-shadow(0 0 20px #ffc850c0)}}@media(prefers-reduced-motion:reduce){.cr7 canvas{animation:none}}.lvk.hop .cr7{animation:lvhop .42s ease-out}#tabLevels.w2 .cr7{filter:grayscale(1)}
#cor7b{display:flex;align-items:center;gap:6px;min-height:44px;margin-left:auto;padding:0 4px;border:0;background:none;color:#f6e7b8;font:700 .85rem system-ui,sans-serif;cursor:pointer;white-space:nowrap;flex:none;text-shadow:0 1px 3px #000}#cor7b canvas{width:38px;height:27px;filter:drop-shadow(0 2px 2px #000a)}#cor7b+#campPz{margin-left:4px}#cor7b:focus-visible{outline:3px solid #ffd76a}
#cor7{position:fixed!important;inset:0;z-index:9600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:20px;background:#050812e8;color:#fff;text-align:center;cursor:pointer;animation:movi .3s both}#cor7 canvas{width:min(86vw,430px,58vh);aspect-ratio:1}#cor7 h4{margin:0;font:700 2.1rem/1.1 'Cormorant Garamond',Georgia,serif;color:#ffd84d}#cor7 p{margin:0;max-width:26em;font:600 1rem/1.4 system-ui,sans-serif;color:#e9e4d4}#cor7 b{color:#ffd84d;font-size:1.15rem}`;document.head.appendChild(CSS);
function mapa(){const g=document.querySelector('.lvk');if(!g)return;let c=g.querySelector('.cr7');const im=g.querySelector('img');if(!toda()||!mia()||!im||!im.naturalWidth){if(c)c.remove();return}
 const ke=posturaSrc(im.src),q=ke?[0,1]:cabeza(im);if(!q)return;if(!c||c.dataset.k!==(ke||'-')){if(c)c.remove();c=document.createElement('div');c.className='cr7'+(ke?' pu':'');c.dataset.k=ke||'-';const v=ke?lienzo(460,494):lienzo(W/2,H/2),x=v.getContext('2d');ke?x.drawImage(D.puesta,POS.indexOf(ke)*460,0,460,494,0,0,460,494):x.drawImage(entera(),0,0,W/2,H/2);c.appendChild(v);g.appendChild(c)}
 const w=g.clientWidth,h=g.clientHeight,r=Math.min(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*r,ih=im.naturalHeight*r,v=c.firstChild;
 if(ke){const e=iw/340;v.style.width=460*e+'px';v.style.left=(w-iw)/2-60*e+'px';v.style.top=(h-ih)/2-110*e+'px'}
 else{const z=ih*.3*W/H;v.style.width=z+'px';v.style.left=w/2+q[0]*iw-z/2+'px';v.style.top=(h-ih)/2+(1-q[1])*ih-z*H/W*1.12+'px'}c.style.transform=im.style.transform;c.style.transformOrigin=im.style.transformOrigin||'50% 50%'}
function boton(){const e=$('campPz');if(!e)return;let b=$('cor7b');const P=piezas(),k=P.join();if(!P.length){if(b)b.remove();return}if(!b){b=document.createElement('button');b.id='cor7b';b.append(lienzo(W/4,H/4),document.createElement('span'));b.onclick=()=>{if(!lvBusy&&!LCH)ver(-1)};e.before(b)}
 if(b.dataset.k===k)return;b.dataset.k=k;const c=b.firstChild.getContext('2d');c.clearRect(0,0,W,H);c.save();c.scale(.25,.25);puzle(c,P);c.restore();b.lastChild.textContent=P.length+' / 7';b.setAttribute('aria-label','La corona: '+P.length+' de 7 piezas')}

/* ---- el aviso: la pieza nueva vuela y encaja; con la septima se sueldan y cae en la cabeza. z=-1: solo mirar ---- */
function ver(z,sigue){
 if($('cor7'))return;if(!lista){mal?sigue&&sigue():setTimeout(()=>ver(z,sigue),120);return}const antes=z<0?piezas():piezas().filter(i=>i!==z&&SET.cor7.includes(i));if(z>=0){SET.cor7.push(z);store()}
 const n=z<0?antes.length:antes.length+1,fin=n===7,o=document.createElement('div'),cv=lienzo(800,800),c=cv.getContext('2d'),h=document.createElement('h4'),p=document.createElement('p');o.id='cor7';o.setAttribute('role','dialog');
 const tit=()=>{h.textContent=fin?'¡Ya eres rey!':z<0?'La corona de los 7 mundos':'¡Una pieza de la corona!';if(z<0&&!fin){const f=MUN.map((m,i)=>i).filter(i=>!tiene(i));p.innerHTML='<b>'+n+' de 7</b><br>Cada mundo sin repetir casilla te da una pieza.<br>Te faltan: '+f.map(i=>i===6&&!SET.cine?'???':MUN[i][0]+' '+hechos(i)+'/'+(MUN[i][2]-MUN[i][1]+1)).join(' · ')}else p.innerHTML=fin?'Los 7 mundos sin repetir casilla.<br>Tu caballo de mármol ya la lleva puesta.':'<b>'+n+' de 7</b><br>'+MUN[z][0]+' completado sin repetir casilla.'};
 if(fin&&z>=0){h.textContent='¡La última pieza!';p.innerHTML='<b>7 de 7</b><br>'+MUN[z][0]+' completado sin repetir casilla.'}else tit();
 o.append(cv,h,p);document.body.appendChild(o);
 const cab=new Image();cab.src=MAR.S;const t0=performance.now(),Q=MRM()||z<0,E=u=>1-Math.pow(1-u,3),pi=(...a)=>{try{tone(...a)}catch(_){}};let vivo=true,enc=false,sol=false,pue=false;
 const cierra=()=>{if(!vivo)return;vivo=false;o.remove();boton();sigue&&sigue()};
 o.onclick=()=>{if(performance.now()-t0>(fin&&z>=0&&!Q?3600:600))cierra()};
 (function f(now){if(!vivo)return;const t=Q?9:Math.max(0,(now-t0)/1000);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,800,800);
  const baja=fin?E(Math.min(1,Math.max(0,(t-2.5)/.75))):0,glow=.35+.65*(enc?Math.exp(-(t-1)*1.5):0)+(sol?.4:0),g=c.createRadialGradient(400,380,20,400,380,390);g.addColorStop(0,'rgba(255,225,130,'+Math.min(.9,glow*.7)+')');g.addColorStop(1,'rgba(255,200,70,0)');c.fillStyle=g;c.fillRect(0,0,800,800);
  // de la corona grande del puzle a su sitio en la cabeza
  let cx=400,cy=380,k=1.25,puesta=false,y0=0;const e0=560/384,ax=400-170*e0;if(fin&&cab.naturalWidth&&baja>0){y0=225+(1-baja)*700;const K=.285*e0,tx=ax+170*e0+30*K,ty=y0+63*e0-130*K,u=Math.min(1,Math.max(0,(t-3)/.5)),b=t>3.5&&t<4.3&&!Q?Math.abs(Math.sin((t-3.5)*12))*Math.exp(-(t-3.5)*6)*40:0,alto=380-230*baja;
   cx=400+(tx-400)*u;cy=alto+(ty-alto)*u*u-b;k=1.25+(K-1.25)*Math.max(baja*.8,u);puesta=u>=1&&b<.6;if(u>=1&&!pue){pue=true;tit();pi(1047,1047,1.1,.1,'triangle');pi(1319,1319,1.1,.08,'triangle',.06);pi(1568,1568,1.2,.08,'triangle',.12);pi(110,55,.25,.3,'sine');SET.vib&&navigator.vibrate&&navigator.vibrate([30,40,60])}}
  const enCor=f=>{c.save();c.translate(cx,cy);c.scale(k,k);c.translate(-W/2,-H/2);f();c.restore()},cabDib=()=>{if(baja>0&&cab.naturalWidth)c.drawImage(cab,ax,y0,340*e0,384*e0)};
  if(fin&&t>1.9){const r=Math.min(395,k*W*(.8+.05*Math.sin(t*2.8)));c.globalAlpha=.75;c.drawImage(halo(),cx-r,cy-r*.8,r*2,r*1.6);c.globalAlpha=1;if(!sol){sol=true;[784,988,1175,1568].forEach((q,i)=>pi(q,q,.5,.07,'sine',i*.07))}
   // la cabeza va entre la capa de detras y la de delante; ya quieta, la lamina con su sombra
   if(puesta){cabDib();c.drawImage(D.puesta,0,0,460,494,ax-60*e0,y0-110*e0,460*e0,494*e0)}else{enCor(()=>capa(c,0));cabDib();enCor(()=>capa(c,1))}
   const u=t-1.9;if(u<.5)enCor(()=>{c.globalAlpha=1-u*2;c.globalCompositeOperation='lighter';c.drawImage(entera(),0,0);c.drawImage(entera(),0,0)})}
  else enCor(()=>{puzle(c,antes);if(z>=0){const u=Math.min(1,Math.max(0,(t-.35)/.65)),e=E(u),[mx,my]=CEN[z];c.save();c.translate(mx,my+(1-e)*420);c.rotate((1-e)*(mx<W/2?-2.4:2.4));const s=1+.7*Math.sin(u*Math.PI);c.scale(s,s);c.translate(-mx,-my);pieza(c,z);
   if(u>=1&&t-1<.35){c.globalAlpha=1-(t-1)/.35;c.globalCompositeOperation='lighter';pieza(c,z)}c.restore();if(u>=1&&!enc){enc=true;pi(1200,500,.07,.22,'square');pi(1319,1319,.5,.1,'sine',.06);pi(1976,1976,.6,.07,'sine',.13);SET.vib&&navigator.vibrate&&navigator.vibrate(35)}}});
  if(enc&&t<2.2||pue&&t<5)for(let i=0;i<22;i++){const t1=pue?t-3.5:t-1,a=i*2.4,r=t1*(190+i%5*60),s=9*Math.max(0,1-t1/1.2);c.fillStyle=MUN[i%7][3];c.fillRect(cx+Math.cos(a)*r,cy+Math.sin(a)*r+t1*t1*160,s,s)}
  requestAnimationFrame(f)})(t0)}

let ult=0;
return{MUN,piezas,toda,nueva,ver,mia,
 // si hay pieza sin ensenar, la ensena y luego sigue; devuelve true si se encarga
 paso(sigue){const z=nueva();if(z<0||$('cor7'))return false;ver(z,sigue);return true},
 tick(now){if(!lista)return;if(!document.body.classList.contains('in-menu')){tablero(now);return}if(mapOn()){mapa();if(now-ult>400){ult=now;boton()}}}}})();
