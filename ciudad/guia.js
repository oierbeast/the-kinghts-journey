/* A donde hay que ir en la ciudad: una tarjeta abajo que lo dice, una flecha dorada encima del sitio y, si no se ve en pantalla, una flecha en el borde que apunta hacia alli.
   Al tocar la tarjeta o la flecha del borde, el caballo va solo. Vale para todos los mapas (hd.js, El Centro y el selector de zonas): se pone encima de #cium y lee window.CIMAP.dbg y CIUH.st.
   Lo que dice cada zona sale de su A.objetivo(texto) y A.meta({x,y} o {id: personaje}); lo que pasa en otra zona, de las tablas de aqui. */
(()=>{'use strict';
const ZO={1:'distrito',2:'centro',3:'parque',4:'distrito',5:'distrito',6:'puerto',7:'puerto',8:'puerto'},NO={distrito:'El Distrito',centro:'El Centro',parque:'El Parque',puerto:'El Puerto'},
/* lo que se dice en el selector de zonas y en las zonas donde no toca nada */
QUE={1:'Te esperan en la oficina',2:'Ve al cine',3:'Alguien juega al ajedrez',4:'Sube al ático de la torre',5:'Vuelve a casa',6:'El faro guarda algo',7:'Salitre te espera',8:'Salitre te espera en su barca'},
/* carteles del selector (como ZN en mapa.js) y donde queda el hueco de la flecha */
CE={distrito:[2040,1200],centro:[2040,2170],parque:[2040,2900],puerto:[2040,4430]};
const CSS=`#cium .gu{position:absolute;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:7;box-sizing:border-box;width:min(calc(100% - 28px),440px);min-height:60px;margin:0;padding:8px 14px 9px 10px;transform:translate(-50%,0);display:flex;align-items:center;gap:11px;border-radius:20px;border:2px solid #e6c878;background:linear-gradient(#1d2350f5,#11152ff5);box-shadow:0 8px 26px #000b;color:#fff;text-align:left;font-family:Nunito,system-ui,sans-serif;cursor:pointer;transition:opacity .3s,transform .3s;-webkit-tap-highlight-color:transparent}
#cium .gu:active{transform:translate(-50%,2px)}#cium .gu:focus-visible,#cium .gb:focus-visible{outline:3px solid #fff;outline-offset:2px}#cium .gu i{flex:none;width:42px;height:42px;border-radius:50%;background:#ffc21e;display:grid;place-items:center;box-shadow:inset 0 -3px 0 #0003}#cium .gu svg,#cium .gb svg{width:26px;height:26px;display:block}
#cium .gu b{display:block;font:800 16.5px/1.2 Nunito,system-ui,sans-serif}#cium .gu small{display:block;margin-top:2px;font:700 12.5px/1.2 Nunito,system-ui,sans-serif;color:#ffd86a}
#cium .gf{position:absolute;left:0;top:0;z-index:5;width:46px;height:54px;margin:-54px 0 0 -23px;pointer-events:none;will-change:transform}#cium .gf::before{content:'';position:absolute;inset:0;background:#4a2606;clip-path:polygon(28% 0,72% 0,72% 46%,100% 46%,50% 100%,0 46%,28% 46%);transform:scale(1.16,1.13)}#cium .gf::after{content:'';position:absolute;inset:0;background:linear-gradient(#fff6b8,#ffc21e);clip-path:polygon(32% 3%,68% 3%,68% 49%,95% 49%,50% 95%,5% 49%,32% 49%)}#cium .gf>*{display:none}
#cium .gb{position:absolute;left:0;top:0;z-index:6;width:56px;height:56px;margin:-28px 0 0 -28px;padding:0;border-radius:50%;border:3px solid #4a2606;background:linear-gradient(#fff6b8,#ffc21e);box-shadow:0 0 0 2px #fff3c4,0 5px 16px #000b;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}
#cium .no{opacity:0!important;pointer-events:none!important}#cium.cgu .pis{display:none}#cium.cgu .metro{bottom:calc(90px + env(safe-area-inset-bottom,0px))!important}#cium.cgu .dic{bottom:calc(92px + env(safe-area-inset-bottom,0px))}#cium.ens .gu,#cium.ens .gf,#cium.ens .gb{opacity:0!important;pointer-events:none!important}
@media(min-width:900px){#cium.eli .gu{left:28px;bottom:28px;transform:none;width:360px}}
@media(prefers-reduced-motion:reduce){#cium .gu{transition:none}}`;
const FL='<svg viewBox="0 0 24 24" fill="none" stroke="#4a2606" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 5.5 19.5 12 13 18.5"/></svg>',Q=matchMedia('(prefers-reduced-motion:reduce)').matches;
const on=()=>{const h=window.CIUH;return!!h&&h.on({fin:SET.fin,dev:SET.dev})&&(SET.desp||SET.dev||h.st>0)};
/* que hay que hacer en el mapa abierto: {t: texto, s: linea pequena, x,y: sitio en el mapa, el: boton de la pantalla, ir: lo que pasa al tocar} */
function meta(M){const z=window.CIUZONA||'',d=M.dbg,h=window.CIUH,st=on()?h.st:-1,fin=st>=8&&h.d.pl,R=M.el;if(!d)return null;
 if(!z){if(st<0||fin)return null;const k=ZO[st]||'distrito',c=CE[k];return{t:QUE[st]||'Tu historia empieza aquí',s:'Toca '+NO[k],x:c[0],y:c[1],sub:26,ir:()=>d.toca(c[0],c[1])}}
 const g=d.guia?d.guia():null,A=d.API;
 if(g&&g.t){let m=g.m,p=null;if(m&&m.id){p=A.p(m.id);m=p?{x:p.x,y:p.y-(p.h||80)*1.06}:null}
  if(m){const D=p?[]:A.C.puertas||[],en=e=>D.find(({r})=>m.x>r[0]-e&&m.x<r[2]+e&&m.y>r[1]-e&&m.y<r[3]+e),pu=m.p?D[0]:en(0)||en(60);return{t:g.t,x:m.x,y:m.y,ir:()=>{if(p){d.vaA(p);return}const q=pu,e=d.destino(q?q.x:m.x,q?q.y:m.y);if(e)A.ve(...e,q?()=>{A.cara('N');q.f(A,q)}:()=>{})}}}
  return fuera(z,st,R,g.t)}
 if(z==='centro'&&st===2){return{t:'Ve al cine',x:259,y:1165,ir:()=>d.entraC()}}
 /* sin historia que seguir aqui: el siguiente nivel de la zona */
 if(st>=1&&!fin&&(NO[z]||/^(of|atico|casa)/.test(z)))return fuera(z,st,R);
 const pl=(d.PL||[]).find(p=>!(SET.done&&SET.done[p.k])&&!(A&&A.o.hecho(p.k)));if(pl&&(z==='parque'||z==='centro'))return{t:'Nivel '+pl.n+(pl.t?' · '+pl.t:NP[pl.k]?' · '+NP[pl.k]:''),x:pl.x,y:pl.y-14,ir:()=>d.toca(pl.x,pl.y)};
 return null}
const NP={nenufares:'Los nenúfares',flores:'Las flores',tiovivo:'El tiovivo',perro:'El perro',turno:'Cambio de turno',111:'La manzana',112:'El dónut',113:'El taxi',114:'El rascacielos'};
/* la historia sigue en otra zona: en metro, o por la puerta si estas dentro de un sitio */
function fuera(z,st,R,t){const k=NO[z]||/^(of|atico|casa)/.test(z)?ZO[st]:0,b=R.querySelector('.metro')||R.querySelector('.atr');if(!k||!b)return t?{t}:null;const me=b.classList.contains('metro');if(k===z)return t?{t}:null;return{t:t||QUE[st]+(me?'':'. Sal a la calle'),s:me?'Toca para ir en metro a '+NO[k]:'Toca para salir',el:b,ir:()=>b.click()}}
let U=null;
function monta(R){if(!document.getElementById('cgucss')){const s=document.createElement('style');s.id='cgucss';s.textContent=CSS;document.head.appendChild(s)}
 const b=document.createElement('button');b.className='gu no';b.innerHTML='<i>'+FL+'</i><span><b></b><small></small></span>';const f=document.createElement('div');f.className='gf no';f.setAttribute('aria-hidden','true');const e=document.createElement('button');e.className='gb no';e.setAttribute('aria-label','Ir al objetivo');e.innerHTML=FL;R.append(f,e,b);
 const u={R,b,f,e,m:null,t:0,tx:''};b.onclick=e.onclick=v=>{v.stopPropagation();const M=window.CIMAP;if(!u.m||!u.m.ir||!M||M.dbg&&M.dbg.est&&M.dbg.est().ocup)return;R.classList.add('ya');u.m.ir()};return u}
function cuadro(t){requestAnimationFrame(cuadro);const M=window.CIMAP,R=M&&M.el;if(!R||!R.isConnected||R.hidden||document.hidden){return}
 if(!U||U.R!==R)U=monta(R);if(t-U.t>220){U.t=t;let m=null;try{m=meta(M)}catch(_){}U.m=m;const oc=M.dbg&&M.dbg.est&&M.dbg.est().ocup;U.oc=oc;const v=!!m&&!oc;U.b.classList.toggle('no',!v);if(m)R.classList.add('cgu');else R.classList.remove('cgu');
  if(m){const s=m.s||(m.ir?'Toca aquí y tu caballo va solo':''),x=m.t+'|'+s;if(U.tx!==x){U.tx=x;U.b.querySelector('b').textContent=m.t;U.b.querySelector('small').textContent=s}}}
 const m=U.m;if(!m||U.oc||m.x===undefined&&!m.el){U.f.classList.add('no');U.e.classList.add('no');return}
 const W=innerWidth,H=innerHeight,bo=Q?0:Math.abs(Math.sin(t*.0044))*11;let a,b;
 if(m.el){const r=m.el.getBoundingClientRect();a=r.left+r.width/2;b=r.top-6;if(b<70){/* boton de arriba: no cabe la flecha encima */U.f.classList.add('no');U.e.classList.add('no');return}}else{[a,b]=M.dbg.PA(m.x,m.y);b-=m.sub||0}
 const de=!m.el&&(a<22||a>W-22||b<118||b>H-96);U.f.classList.toggle('no',de);U.e.classList.toggle('no',!de);
 if(!de)U.f.style.transform='translate('+a+'px,'+(b-4-bo)+'px)';
 else{const cx=W/2,cy=(150+H-130)/2,dx=a-cx,dy=b-cy,k=Math.min((W/2-40)/Math.max(1,Math.abs(dx)),((H-130)-150)/2/Math.max(1,Math.abs(dy))),g=Math.atan2(dy,dx),p=1+(Q?0:Math.sin(t*.006)*.07);U.e.style.transform='translate('+(cx+dx*k)+'px,'+(cy+dy*k)+'px) scale('+p+')';U.e.firstChild.style.transform='rotate('+g+'rad)'}}
requestAnimationFrame(cuadro);window.CIUGUIA={meta}})();
