/* La Galaxia por capas: cada objeto es un dibujo suelto en mapa/gal/, colocado donde estaba en el dibujo de siempre.
   Orden de la lista = orden de las capas: espacio, cometas y agujeros negros, planetas, la luna y lo que tiene encima, estacion, piezas flotando,
   nubes, satelites y, por encima de todo, el camino y las plataformas de los niveles.
   x,y,ancho,alto en px del mapa (el centro mide 1080 de ancho; x negativa = lado izquierdo). Para mover algo, cambia su x o su y. */
(()=>{'use strict';
const ALTO=2447,L=[
['remolino',462,190,730,630,1],
['cometa',-908,190,660,240],
['fugaz1',102,2140,180,130],
['fugaz2',702,1990,270,170],
['fugaz3',1322,2110,510,270],
['agujero2',1162,60,810,520],
['agujero1',722,230,365,240,1],
['trozos1',918.7,451.1,144.4,286.9,1],
['trozos2',693.7,536.4,238.6,205,1],
['tablero1',901.1,547.2,151.1,127.2,1],
['tablero2',827.2,643.3,96.9,109,1],
['colores',58.6,383.5,378.2,211.8],
['polvo',1362,560,856,400],
['rojo',1612,545,400,400],
['rocas1',1361.6,630.3,335.4,349.7],
['rocas2',1932.3,494.5,278.4,479.4],
['luna',302,960,1860,840],
['base',1092.9,1040.6,462.2,273.3],
['cupula1',945.8,999.3,105.1,81.9],
['cupula2',964.8,1093.3,106.4,88],
['cupula3',1439.2,1125.5,134,97],
['rover',1324,1299.4,157.1,124.2],
['palo',876.7,930.3,92.2,140.8],
['tela',897,930.3,71.8,72.5],
['tierra',202,1190,250,220],
['estacion',-553,1180,855,470],
['a-1',-1035.6,582.3,313.4,268.8],
['a-2',-576.5,598.8,325.8,173.9],
['a-3',-1072.7,1034.7,582.2,186.3],
['a-4',-296,904.1,84.5,73.6],
['a-5',116.2,681.2,427,420.2],
['a-6',93.1,1586,99.6,96.1],
['p-peon1',-978.5,547.9,196.6,235.1],
['p-torre',-823.9,583,346.4,442.1],
['p-rey1',-513.2,552.1,142.3,205.6],
['p-peon2',-349.6,712.9,125.8,158.8],
['p-peon3',-1138,756.2,203.4,254.4],
['p-rey2',-536.6,782.4,239.2,339.6],
['p-alfil',-984.7,876.6,246.7,305.2],
['p-torre2',93.8,663.6,108.4,133.3],
['p-caballo',-34.3,746.2,151.1,175.3],
['p-alfil2',71.5,849.1,164.7,209.1],
['p-peon4',524.9,775.3,96.9,120.5],
['astronauta',744.5,848.4,104.4,138.7],
['nubes-izq',-1138,1562.7,1481.6,455.5],
['nubes-der',759.4,1565.5,1458.6,449],
['nubecita1',221.9,1784.9,147.5,47],
['nubecita2',700.4,1809.8,129.1,42.4],
['nubecita3',-1138,1440,190,120],
['nubecita4',2084,1440,134,105],
['sat1',-814.3,1533.8,219.3,138.2],
['sat2',-250.7,1608.8,157.4,125.1],
['sat3',773,1588.7,229.1,153.3],
['sat4',1179.1,1612.1,153.4,119.4],
['sat5',1526.6,1558.8,170.4,102.4],
['sat6',857,2260,140,115],
['portal',292,0,500,420,1],
['camino2',442,170,380,280,1],
['camino',122,370,800,1690],
['plataforma',437.5,585,210,179.2]];
// que se mueve y como: [clase, segundos, --y (px), --r (grados)]
const V={cometa:['com',3.2],agujero1:['lat',5],agujero2:['lat',7],remolino:['rem',16],portal:['lat',4],colores:['flo',11,7,1.6],astronauta:['flo',9,12,8],tierra:['flo',14,3,.6],estacion:['flo',13,6,.5],
 rocas1:['roc',2.6,-9,5],rocas2:['roc',2.6,9,-5],rover:['tem',.5],fugaz1:['fug',6],fugaz2:['fug',7.5],fugaz3:['fug',9],
 'nubes-izq':['nub',26,-22],'nubes-der':['nub',30,22],nubecita1:['nub',17,-26],nubecita2:['nub',19,24],nubecita3:['nub',21,-14],nubecita4:['nub',23,14]};
const R=n=>{let h=7;for(const c of n)h=(h*31+c.charCodeAt(0))%997;return h/997},
 mueve=n=>V[n]||(/^p-/.test(n)?['flo',6+R(n)*4,9,1.8]:/^a-/.test(n)?['flo',9+R(n)*5,7,1.2]:/^t(ab|ro)/.test(n)?['flo',7+R(n)*4,8,3]:/^sat/.test(n)?['flo',7+R(n)*3,9,5]:null);
const CSS=`.gal{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;user-select:none;-webkit-user-select:none}
.gal>*{position:absolute;display:block;max-width:none}.gal img{-webkit-user-drag:none}
.gal .flo{animation:gFlo var(--d) ease-in-out infinite alternate}@keyframes gFlo{from{transform:translateY(calc(var(--y)*-1)) rotate(calc(var(--r)*-1))}to{transform:translateY(var(--y)) rotate(var(--r))}}
.gal .com{transform-origin:94% 84%;animation:gCom var(--d) ease-in-out infinite alternate}@keyframes gCom{from{transform:scale(.97,.95);opacity:.88}to{transform:scale(1.05,1.05) rotate(-.7deg)}}
.gal .lat{animation:gLat var(--d) ease-in-out infinite alternate}@keyframes gLat{from{transform:scale(.985);opacity:.82}to{transform:scale(1.02)}}
.gal .rem{transform-origin:61% 25%;animation:gRem var(--d) ease-in-out infinite alternate}@keyframes gRem{from{transform:rotate(-2.5deg);opacity:.7}to{transform:rotate(2.5deg)}}
.gal .roc{animation:gRoc var(--d) ease-in-out infinite alternate}@keyframes gRoc{from{transform:none}to{transform:translateX(var(--y)) rotate(var(--r))}}
.gal .tem{animation:gTem var(--d) steps(2) infinite}@keyframes gTem{50%{transform:translateY(-1.2px) rotate(.4deg)}}
.gal .fug{animation:gFug var(--d) ease-in-out infinite alternate}@keyframes gFug{from{opacity:.35;transform:translate(5px,-4px)}to{opacity:1;transform:translate(-5px,4px)}}
.gal .nub{animation:gNub var(--d) ease-in-out infinite alternate}@keyframes gNub{to{transform:translate(var(--y),3px)}}
.gal .luz{border-radius:50%;background:radial-gradient(#ffb347 0,#ff4a1cc0 34%,#ff1e0a55 56%,#ff1e0a00 71%);animation:gLuz 2.6s ease-in-out infinite}@keyframes gLuz{0%,100%{transform:scale(.94);opacity:.62}50%{transform:scale(1.07);opacity:1}}
.gal .pla{animation:gPla 5.2s linear infinite}@keyframes gPla{0%,62%,100%{transform:none}25%{transform:scale(1.012)}50%{transform:scale(.996)}66%{transform:translate(-3px,1px) scale(1.012)}69%{transform:translate(3px,-2px) scale(1.018)}72%{transform:translate(-3px,-2px) scale(1.024)}75%{transform:translate(3px,2px) scale(1.03)}78%{transform:translate(-2px,2px) scale(1.034)}82%{transform:scale(1.038)}90%{transform:scale(.99)}}
.gal .pla img{position:absolute;inset:0;width:100%;height:100%}.gal .pla .cal{filter:brightness(1.75) saturate(1.15) hue-rotate(8deg);animation:gCal 5.2s ease-in-out infinite}@keyframes gCal{0%,100%{opacity:.05}25%{opacity:.38}45%{opacity:.08}80%{opacity:.85}92%{opacity:.1}}
.gal .chi{width:.9%;aspect-ratio:1;border-radius:50%;background:radial-gradient(#fff3b0,#ffa02e 45%,#ff3b0000 72%);opacity:0;animation:gChi var(--d) ease-out infinite}@keyframes gChi{0%{opacity:0;transform:rotate(var(--a)) translateX(var(--i))}12%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateX(var(--f)) scale(.4)}}
.gal .pol{width:.55%;aspect-ratio:1;border-radius:50%;background:radial-gradient(#fff,#a9e4ff 45%,#6fc3ff00 72%);opacity:0;animation:gPol var(--d) linear infinite}@keyframes gPol{0%{opacity:0;transform:none}12%{opacity:.95}100%{opacity:0;transform:translate(var(--tx),var(--ty)) scale(.3)}}
.gal .par{width:1.5%;aspect-ratio:1;border-radius:50%;background:radial-gradient(#fff 0,var(--c) 26%,transparent 68%);animation:gPar var(--d) linear infinite}@keyframes gPar{0%,58%,100%{opacity:0}64%,82%{opacity:1}}
.gal .tel{display:flex}.gal .tel i{flex:1;margin-right:-.6px;background-size:var(--n) 100%;animation:gTel 1.5s ease-in-out infinite alternate}@keyframes gTel{from{transform:translateY(calc(var(--h)*-1))}to{transform:translateY(var(--h))}}
@media(prefers-reduced-motion:reduce){.gal *{animation:none!important}.gal .cal{opacity:.3!important}.gal .par{opacity:.8}}`;
const X=v=>v/10.8+'%',Y=v=>v/ALTO*100+'%',src=n=>'mapa/gal/'+n+'.webp',dentro=q=>q[1]<1080&&q[1]+q[3]>0,lista=(ancho,nova)=>L.filter(q=>(nova||!q[5])&&(ancho||dentro(q)));
const pon=(e,x,y,w,h)=>{e.style.left=X(x);e.style.top=Y(y);if(w){e.style.width=X(w);e.style.height=Y(h)}return e},el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e},
 foto=n=>{const m=el('img');m.alt='';m.decoding='async';m.draggable=false;m.src=src(n);return m};
window.GALAXIA={ALTO,
 /* adelanta los dibujos (mientras despega el cohete) */
 carga(ancho,nova){[ancho?'fondo':'fondo-m',...lista(ancho,nova).map(q=>q[0])].forEach(n=>{const m=new Image();m.src=src(n)})},
 /* ancho = pantalla ancha, con los lados; nova = ya paso la supernova */
 pon(ancho,nova){if(!document.getElementById('galCss')){const c=el('style');c.id='galCss';c.textContent=CSS;document.head.appendChild(c)}
  const G=el('div','gal');G.appendChild(pon(foto(ancho?'fondo':'fondo-m'),ancho?-1138:0,0,ancho?3356:1080,ALTO));
  lista(ancho,nova).forEach(q=>{const[n,x,y,w,h]=q,m=mueve(n);
   if(n==='rojo'){const l=pon(el('div','luz'),x-150,y-150,w+300,h+300),p=pon(el('div','pla'),x,y,w,h),c=foto(n);c.className='cal';p.append(foto(n),c);G.append(l,p);
    for(let i=0;i<14;i++){const s=pon(el('div','chi'),x+w/2-5,y+h/2-5),v=R('s'+i*7+i);s.style.cssText+=';--a:'+(i*25.7+v*20).toFixed(0)+'deg;--i:1100%;--f:'+(2300+v*1500).toFixed(0)+'%;--d:'+(1.7+v*1.6).toFixed(2)+'s;animation-delay:-'+(i*.37).toFixed(2)+'s';G.appendChild(s)}return}
   if(n==='tela'){const t=pon(el('div','tel'),x,y,w,h),N=14;for(let i=0;i<N;i++){const s=el('i');s.style.cssText='--n:'+N*100+'%;--h:'+(i/N*5.5).toFixed(1)+'%;background-image:url('+src(n)+');background-position:'+i/(N-1)*100+'% 0;animation-delay:-'+(3-i*.13).toFixed(2)+'s';t.appendChild(s)}G.appendChild(t);return}
   const e=pon(foto(n),x,y,w,h);if(m){e.className=m[0];e.style.setProperty('--d',m[1].toFixed(1)+'s');if(m[2]!==undefined){e.style.setProperty('--y',(m[0]==='flo'?m[2]/h*100:m[2]/w*100).toFixed(2)+(m[0]==='flo'||m[0]==='nub'||m[0]==='roc'?'%':''));e.style.setProperty('--r',(m[3]||0)+'deg')}e.style.animationDelay='-'+(R(n)*m[1]*2).toFixed(1)+'s'}G.appendChild(e);
   if(n==='cometa')for(let i=0;i<12;i++){const s=pon(el('div','pol'),x+w-52-(i%3)*12,y+h-58+(i%4)*11),v=R('c'+i*5);s.style.cssText+=';--tx:-'+(3600+v*4500).toFixed(0)+'%;--ty:-'+(1500+v*1300).toFixed(0)+'%;--d:'+(1.6+v*1.8).toFixed(2)+'s;animation-delay:-'+(i*.31).toFixed(2)+'s';G.appendChild(s)}});
  // lucecitas que parpadean: antena de la base, estacion y satelites
  [[1357,1052,'#ff5a4a',2],[-207,1187,'#ff5a4a',2.6],[150,1284,'#7dff9a',3.1],[-692,1596,'#ff5a4a',2.2],[883,1648,'#7dff9a',2.8]].forEach(([x,y,c,d])=>{if(!ancho&&(x<0||x>1080))return;const p=pon(el('div','par'),x-8,y-8);p.style.setProperty('--c',c);p.style.setProperty('--d',d+'s');G.appendChild(p)});
  return G}};
})();
