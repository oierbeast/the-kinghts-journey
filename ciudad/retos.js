/* Los puzles de la ciudad (diseño en CONTEXT.md). Arriba, tableros y reglas (los comprueba editor/herramientas/prueba_retos.js);
   abajo, el dibujo: CIURETO(nombre,nivel,{snd,piel}): 'punta' (Hora punta), 'sello' (Formulario 27-B), 'jaque' (Jaque al Rey), 'mesas' (Mesas de Eusebio), 'espejo' y 'faro'.
   Casillas [columna, fila] desde arriba a la izquierda, empezando en 0. */
(()=>{const L=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
const igual=(a,b)=>a[0]===b[0]&&a[1]===b[1],mod=(a,n)=>(a%n+n)%n;
/* ---- Hora punta: coge tus cosas (c cafe, m maletin, t tarjeta) y entra por la puerta (P). La gente (#) esta quieta y no se pisa. No se puede fallar ---- */
const punta={ancho:5,alto:6,
 niveles:{facil:['#.P#.','c#...','#...m','#....','...t#','..S#.'],medio:['.#P#.','.....','...m#','..#.t','c##..','.#S##'],dificil:['..P##','..#.m','c...#','##.#.','#.t..','#.S.#']},
 n:'facil',casa(q){const f=this.niveles[this.n][q[1]];return f&&f[q[0]]||'#'},
 busca(c){const l=[];this.niveles[this.n].forEach((f,y)=>[...f].forEach((k,x)=>{if(k===c)l.push([x,y])}));return l},
 inicio(n){this.n=n||'facil';return{p:this.busca('S')[0],t:0,c:''}},
 /* la puerta solo se abre con las tres cosas */
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(q=>{const k=this.casa(q);return k!=='#'&&(k!=='P'||s.c.length===3)})},
 puede(n,s,q){return this.saltos(s).some(c=>igual(c,q))},
 mueve(n,s,q){const k=this.casa(q);return{p:q,t:s.t+1,c:'cmt'.includes(k)&&!s.c.includes(k)?[...s.c,k].sort().join(''):s.c}},
 gana(n,s){return this.casa(s.p)==='P'},
 clave:s=>s.p+s.c};
/* ---- Jaque al Rey: ajedrez; solo mueves tu caballo, no puedes caer donde atacan las negras y ganas al dar mate ---- */
const casilla=a=>[a.charCodeAt(0)-97,8-+a[1]];
const lee=fen=>{const M={};fen.split('/').forEach((f,y)=>{let x=0;for(const c of f)if(/\d/.test(c))x+=+c;else M[x+++','+y]=c});return M};
const RECTO=[[1,0],[-1,0],[0,1],[0,-1]],DIAG=[[1,1],[1,-1],[-1,1],[-1,-1]];
const dentro=(x,y)=>x>=0&&y>=0&&x<8&&y<8;
/* ¿alguna pieza negra ataca (x,y)? */
function atacada(M,x,y){for(const k in M){const c=M[k];if(c!==c.toLowerCase())continue;const[a,b]=k.split(',').map(Number),dx=x-a,dy=y-b;
 if(c==='p'&&dy===1&&Math.abs(dx)===1)return true;if(c==='k'&&Math.max(Math.abs(dx),Math.abs(dy))===1)return true;if(c==='n'&&L.some(([u,v])=>u===dx&&v===dy))return true;
 for(const[u,v]of c==='r'?RECTO:c==='b'?DIAG:c==='q'?RECTO.concat(DIAG):[])for(let i=a+u,j=b+v;dentro(i,j);i+=u,j+=v){if(i===x&&j===y)return true;if(M[i+','+j])break}}return false}
const jaque={ancho:8,alto:8,casilla,lee,atacada,
 niveles:{facil:{fen:'6rk/6pp/8/8/8/8/8/K7',sale:'a2'},medio:{fen:'6rk/6pp/8/8/7r/8/7b/K7',sale:'a2'},dificil:{fen:'b1r3rk/3b2pp/8/8/8/8/8/K7',sale:'b1'}},
 piezas(n){return this.M||(this.M={}),this.M[n]||(this.M[n]=lee(this.niveles[n].fen))},
 inicio(n){return{p:casilla(this.niveles[n].sale),t:0}},
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(([x,y])=>dentro(x,y))},
 puede(n,s,q){const M=this.piezas(n);return this.saltos(s).some(c=>igual(c,q))&&!M[q]&&!atacada(M,q[0],q[1])},
 mueve(n,s,q){return{p:q,t:s.t+1}},
 /* jaque del caballo al rey negro; como no se puede caer donde atacan, nadie puede comerselo: es mate si el rey no tiene huida */
 gana(n,s){const M=this.piezas(n),k=Object.keys(M).find(k=>M[k]==='k').split(',').map(Number),dx=k[0]-s.p[0],dy=k[1]-s.p[1];if(!L.some(([a,b])=>a===dx&&b===dy))return false;
  return!RECTO.concat(DIAG).some(([a,b])=>{const x=k[0]+a,y=k[1]+b;return dentro(x,y)&&!M[x+','+y]&&!L.some(([u,v])=>s.p[0]+u===x&&s.p[1]+v===y)})},
 clave:s=>''+s.p};
/* camino mas corto desde el estado s hasta ganar (lista de casillas) o null */
function busca(J,n,s){const vis=new Set([J.clave(s)]);let cola=[[s,[]]];while(cola.length){const sig=[];for(const[e,c]of cola){for(const q of J.saltos(e)){if(!J.puede(n,e,q))continue;const f=J.mueve(n,e,q),cam=c.concat([q]);if(J.gana(n,f))return cam;const k=J.clave(f);if(vis.has(k))continue;vis.add(k);sig.push([f,cam])}}cola=sig}return null}
/* ---- Formulario 27-B: sella 6 casillas en L, sin repetir, desde la de arriba a la izquierda, que sumen 27 ---- */
const sello={ancho:5,alto:5,total:27,largo:6,num:['22573','31131','71052','48327','23176'].map(f=>[...f].map(Number)),
 niveles:{facil:1},
 inicio(){return{p:[0,0],t:0,cam:[[0,0]]}},
 suma(s){return s.cam.reduce((a,[x,y])=>a+this.num[y][x],0)},
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(([x,y])=>x>=0&&y>=0&&x<5&&y<5)},
 puede(n,s,q){return s.cam.length<this.largo&&this.saltos(s).some(c=>igual(c,q))&&!s.cam.some(c=>igual(c,q))},
 mueve(n,s,q){return{p:q,t:s.t+1,cam:s.cam.concat([q])}},
 gana(n,s){return s.cam.length===this.largo&&this.suma(s)===this.total},
 clave:s=>s.cam.join(';')};
/* ---- El espejo: si saltas (a,b), el Hermano salta (-a,b); si no puede (muro o borde) se queda. No podeis coincidir ---- */
const espejo={ancho:7,alto:6,sale:[0,5],suSale:[6,5],meta:[4,0],suMeta:[2,0],
 niveles:{facil:[[0,4],[1,5],[4,1],[4,2],[6,4]],medio:[[1,3],[3,4],[4,4],[6,0],[6,3]],dificil:[[0,4],[1,4],[3,2],[4,1],[4,4],[4,5],[5,5]]},
 muro(n,p){return this.niveles[n].some(m=>igual(m,p))},
 libre(n,p){return p[0]>=0&&p[1]>=0&&p[0]<7&&p[1]<6&&!this.muro(n,p)},
 inicio(){return{p:this.sale,h:this.suSale,t:0}},
 el(n,s,q){const h=[s.h[0]-(q[0]-s.p[0]),s.h[1]+(q[1]-s.p[1])];return this.libre(n,h)?h:s.h},
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(([x,y])=>x>=0&&y>=0&&x<7&&y<6)},
 puede(n,s,q){return this.saltos(s).some(c=>igual(c,q))&&this.libre(n,q)&&!igual(q,this.el(n,s,q))},
 mueve(n,s,q){return{p:q,h:this.el(n,s,q),t:s.t+1}},
 gana(n,s){return igual(s.p,this.meta)&&igual(s.h,this.suMeta)},
 clave:s=>s.p+'|'+s.h};
/* ---- El haz del faro: el haz gira un cuarto por salto; si al caer te ilumina, vuelta a empezar. Llave en (4,0), barca en (5,4) ---- */
const faro={ancho:6,alto:6,sale:[0,5],llave:[4,0],barca:[5,4],
 /* cuadrantes en orden de giro: arriba-izq, arriba-der, abajo-der, abajo-izq */
 CUAD:[[0,0],[1,0],[1,1],[0,1]],
 niveles:{facil:[[2,3],[2,5],[4,2],[4,4],[5,0],[5,5]],medio:[[0,3],[1,1],[2,0],[2,1],[2,3],[2,5],[3,3],[3,5],[4,3],[5,1]],dificil:[[0,4],[1,1],[2,1],[2,3],[3,2],[3,3],[3,5],[4,1],[5,0],[5,5]]},
 agua(n,p){return this.niveles[n].some(m=>igual(m,p))},
 alumbra(t,p){const[a,b]=this.CUAD[t%4];return(p[0]/3|0)===a&&(p[1]/3|0)===b},
 inicio(){return{p:this.sale,t:0,k:false}},
 saltos(s){return L.map(([a,b])=>[s.p[0]+a,s.p[1]+b]).filter(([x,y])=>x>=0&&y>=0&&x<6&&y<6)},
 puede(n,s,q){return this.saltos(s).some(c=>igual(c,q))&&!this.agua(n,q)&&!this.alumbra(s.t+1,q)},
 mueve(n,s,q){return{p:q,t:s.t+1,k:s.k||igual(q,this.llave)}},
 gana(n,s){return s.k&&igual(s.p,this.barca)},
 clave:s=>s.p+'|'+s.t%4+'|'+s.k};
/* ---- Mesas de Eusebio: mates clasicos. Mueves las blancas; las negras responden solas ---- */
const mesas={ancho:8,alto:8,niveles:{facil:{fen:'6rk/6pp/8/6N1/8/8/8/6K1',en:1},medio:{fen:'kr6/pp6/8/1N6/8/8/8/6K1',en:1},dificil:{fen:'5r1k/6pp/7N/8/2Q5/8/8/6K1',en:2}},
 posicion(n){return lee(this.niveles[n].fen)},
 esBlanca:c=>c===c.toUpperCase(),
 /* ¿las piezas del bando (blancas o no) atacan (x,y)? */
 ataca(M,blancas,x,y){for(const k in M){const c=M[k];if((c===c.toUpperCase())!==blancas)continue;const[a,b]=k.split(',').map(Number),dx=x-a,dy=y-b,q=c.toLowerCase();
   if(q==='p'&&dy===(blancas?-1:1)&&Math.abs(dx)===1)return true;if(q==='k'&&Math.max(Math.abs(dx),Math.abs(dy))===1)return true;if(q==='n'&&L.some(([u,v])=>u===dx&&v===dy))return true;
   for(const[u,v]of q==='r'?RECTO:q==='b'?DIAG:q==='q'?RECTO.concat(DIAG):[])for(let i=a+u,j=b+v;dentro(i,j);i+=u,j+=v){if(i===x&&j===y)return true;if(M[i+','+j])break}}return false},
 enJaque(M,blancas){const k=Object.keys(M).find(k=>M[k]===(blancas?'K':'k'));const[x,y]=k.split(',').map(Number);return this.ataca(M,!blancas,x,y)},
 aplica(M,[de,a]){const N={...M};N[a]=N[de];delete N[de];return N},
 /* jugadas legales de un bando: [desde, hasta] como 'x,y' */
 jugadas(M,blancas){const R_=[];for(const k in M){const c=M[k];if((c===c.toUpperCase())!==blancas)continue;const[a,b]=k.split(',').map(Number),q=c.toLowerCase(),va=(i,j)=>{if(!dentro(i,j))return false;const o=M[i+','+j];if(o&&((o===o.toUpperCase())===blancas||o.toLowerCase()==='k'))return false;R_.push([k,i+','+j]);return!o};
   if(q==='n')L.forEach(([u,v])=>va(a+u,b+v));else if(q==='k')RECTO.concat(DIAG).forEach(([u,v])=>va(a+u,b+v));
   else if(q==='p'){const d=blancas?-1:1;if(dentro(a,b+d)&&!M[a+','+(b+d)]){R_.push([k,a+','+(b+d)]);if(b===(blancas?6:1)&&!M[a+','+(b+2*d)])R_.push([k,a+','+(b+2*d)])}for(const u of[1,-1]){const o=M[(a+u)+','+(b+d)];if(o&&(o===o.toUpperCase())!==blancas)R_.push([k,(a+u)+','+(b+d)])}}
   else for(const[u,v]of q==='r'?RECTO:q==='b'?DIAG:RECTO.concat(DIAG))for(let i=a+u,j=b+v;va(i,j);i+=u,j+=v);}
  return R_.filter(m=>!this.enJaque(this.aplica(M,m),blancas))},
 mate(M){return this.enJaque(M,false)&&!this.jugadas(M,false).length},
 /* ¿con esta jugada blanca hay mate en 'en' jugadas diga lo que diga el negro? */
 gana(M,m,en){const N=this.aplica(M,m);if(this.mate(N))return true;if(en<2)return false;const R_=this.jugadas(N,false);return R_.length>0&&R_.every(r=>{const O=this.aplica(N,r);return this.jugadas(O,true).some(s=>this.gana(O,s,en-1))})},
 buenas(M,en){return this.jugadas(M,true).filter(m=>this.gana(M,m,en))},
 /* la respuesta del negro: una que se libre del mate, si la hay */
 responde(M,en){const R_=this.jugadas(M,false);return R_.find(r=>!this.buenas(this.aplica(M,r),en-1).length)||R_[0]}};
const R={punta,jaque,sello,espejo,faro,mesas,busca,igual};if(typeof window==='undefined'){module.exports=R;return}window.CIUREGLAS=R;
/* ---------- el dibujo ---------- */
/* CIURETO(nombre,nivel,{snd,piel}) pinta el puzle encima de todo y devuelve una promesa: true si se gana, false si se sale. */
window.CIURETO=(nombre,nivel='facil',op={})=>new Promise(fin=>{'use strict';
/* los niveles de El Parque: reglas en ciudad/parque/niveles.js y dibujo en ciudad/parque/dibujos.js */
const PQ=(window.CIUPARQUEN||{})[nombre],DB=PQ&&(window.CIUPARQUED||{})[nombre],G=DB?PQ:R[nombre];if(!G){fin(false);return}
const {atacada}=R.jaque,{min,max,abs,sin,floor,round,PI,random:rnd}=Math,S=op.snd||{},son=k=>{try{S[k]&&S[k]()}catch(_){}};
const cine=nombre==='jaque',mesa=nombre==='mesas',FRASE={punta:'Coge tus cosas y entra en la oficina.',jaque:'Da jaque al rey sin ponerte a tiro.',sello:'Seis sellos en L que sumen 27.',mesas:'Juegas con blancas: da mate.',espejo:'Él salta como tu reflejo. Llegad a la vez.',faro:'Que no te pille el haz: coge la llave y ve a la barca.'}[nombre]||G.frase;
const FONDO={jaque:'#060606',mesas:'#1f2a17',sello:'#1b1512',espejo:'#0e1a22',faro:'#04101f'}[nombre]||(DB&&DB.fondo)||'#14161d';
const V=document.createElement('div');V.id='ciret';V.style.cssText='position:fixed;inset:0;z-index:9100;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:'+FONDO;
const EX=window.CIUEX,IN=EX.I[nombre]||{t:'',m:()=>FRASE,p:[]},LIB=['sello','jaque','nenufares','marea','reyes'].includes(nombre),RED='position:absolute;top:calc(12px + env(safe-area-inset-top,0px));width:46px;height:46px;border-radius:50%;background:#0a0a0ae0;border:1px solid #e6c878;color:#f0d794;padding:0;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent;';
V.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div style="position:absolute;left:66px;right:66px;top:calc(13px + env(safe-area-inset-top,0px));text-align:center;pointer-events:none"><h3 style="margin:0;padding:0;font:700 clamp(25px,7.4vw,36px)/1.05 \'Cormorant Garamond\',Georgia,serif;letter-spacing:.02em;color:#fff3c4;text-shadow:0 2px 0 #7a5a14,0 5px 12px #000,0 8px 22px #000d">'+IN.t+'</h3><p data-b="obj" aria-live="polite" style="display:inline-block;box-sizing:border-box;margin:8px 0 0;padding:6px 14px 7px;border-radius:16px;background:#0b0d1ce0;border:1px solid #e6c87899;color:#fff;font:800 15px/1.22 Nunito,system-ui,sans-serif"></p></div><button data-b="salir" aria-label="Salir" style="'+RED+'left:12px;font:700 1.8rem/1 \'Cormorant Garamond\',Georgia,serif;padding:0 3px 5px 0">‹</button><button data-b="ayuda" aria-label="Cómo se juega" style="'+RED+'right:12px;font:900 21px/1 Nunito,system-ui,sans-serif">?</button><div style="position:absolute;left:0;right:0;bottom:calc(16px + env(safe-area-inset-bottom,0px));display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;pointer-events:none"><button data-b="otra" style="pointer-events:auto;min-height:48px;padding:0 20px;border:0;background:none;color:#f0d794;font:700 1.2rem \'Cormorant Garamond\',Georgia,serif;letter-spacing:.16em;text-transform:uppercase;text-shadow:0 2px 4px #000,0 0 14px #000;cursor:pointer">Reintentar</button><button data-b="pista" style="pointer-events:auto;min-height:48px;padding:0 20px;border-radius:30px;border:1px solid #e6c878;background:#111;color:#f0d794;font:700 1.15rem \'Cormorant Garamond\',Georgia,serif;letter-spacing:.1em;cursor:pointer;display:none">Pista</button></div>'+(document.body.classList.contains('dev')?'<button data-b="gana" style="position:absolute;z-index:5;right:12px;top:calc(66px + env(safe-area-inset-top,0px));min-height:40px;padding:0 12px;border-radius:20px;border:2px dashed #8ee6a4;background:#0f1a10;color:#8ee6a4;font:800 13px Nunito,system-ui,sans-serif;cursor:pointer">✓ Ganar</button>':'');
document.body.appendChild(V);if(op.entra&&V.animate)V.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'});const cv=V.querySelector('canvas'),x=cv.getContext('2d'),boton=k=>V.querySelector('[data-b='+k+']');
/* dibujos */
const carga=u=>{const i=new Image();i.src=u;return i},lista=i=>i.complete&&i.naturalWidth;
const piel=typeof op.piel==='function'?op.piel():op.piel,yo=carga((piel&&piel.S)||piel||'ciudad/pers/traje-s.webp'),ofi=nombre==='punta'?carga('ciudad/pers/oficinista.webp'):null,otro=nombre==='espejo'?carga('ciudad/pers/hermano.webp'):null,eus=mesa?carga('ciudad/pers/eusebio.webp'):null,esc_=nombre==='sello'?carga('ciudad/escenas/oficina.webp?v=1'):null;
let gris=null;const caballoGris=()=>{if(gris||!lista(yo))return gris||yo;const c=document.createElement('canvas');c.width=yo.naturalWidth;c.height=yo.naturalHeight;const q=c.getContext('2d');q.drawImage(yo,0,0);try{const d=q.getImageData(0,0,c.width,c.height),a=d.data;for(let k=0;k<a.length;k+=4)a[k]=a[k+1]=a[k+2]=a[k]*.3+a[k+1]*.6+a[k+2]*.1;q.putImageData(d,0,0)}catch(_){}return gris=c};
/* estado */
const nuevo=()=>mesa?{M:G.posicion(nivel),en:G.niveles[nivel].en,sel:null,t:0}:G.inicio(nivel);
let FO=null,TA={},SEL=null,previa=null,s=nuevo(),anim=null,fallos=0,pista=null,ganado=0,aviso=null,tiembla=0,t0=0,T=0,vivo=true,visto=false,W=1,H=1,D=1,C=48,X0=0,Y0=0;
try{visto=!!localStorage.getItem('tkj_reto_'+nombre)}catch(_){}
const mide=()=>{W=innerWidth;H=innerHeight;D=min(2,devicePixelRatio||1);cv.width=round(W*D);cv.height=round(H*D);C=floor(min((W-14)/G.ancho,(H-236)/G.alto,cine?78:86));X0=round((W-C*G.ancho)/2);Y0=round(118+max(0,H-226-C*G.alto*(LIB?1:1.1))/2);if(mesa){/* arriba se sienta Eusebio */C=floor(min(C,(H-318)/8));X0=round((W-C*8)/2);Y0=round(212+max(0,H-318-C*8)/2)}FO=null;TA={}
 /* el formulario va impreso en el escritorio de la oficina: la rejilla manda */
 if(esc_&&lista(esc_)){const w=esc_.naturalWidth,h=esc_.naturalHeight,e=min(max(W/w,H/h),W*.94/590,(H-190)/(h*.545));C=106.6*e;X0=W/2+(694-.5*w)*e;Y0=H/2+(326-.545*h)*e}};mide();if(esc_)esc_.onload=mide;addEventListener('resize',mide);
const centro=p=>[X0+(p[0]+.5)*C,Y0+(p[1]+.5)*C];
const falla=()=>{if(++fallos>=3)boton('pista').style.display=''};
const otra=()=>{s=nuevo();SEL=null;anim=aviso=pista=null};
const gana_=()=>{ganado=T||.001;try{localStorage.setItem('tkj_exp_'+(nombre==='punta'?'punta2':nombre),1)}catch(_){}boton('ayuda').style.visibility='hidden';son('mone');boton('otra').style.visibility=boton('salir').style.visibility=boton('pista').style.visibility='hidden';setTimeout(()=>acaba(true),2300)};
const acaba=v=>{if(!vivo)return;vivo=false;removeEventListener('resize',mide);removeEventListener('keydown',tec,true);V.style.transition='opacity .35s';V.style.opacity=0;setTimeout(()=>{V.remove();fin(v)},360)};
const tec=e=>{if(e.key==='Escape'){e.stopPropagation();const c=V.querySelector('#cexp');c&&c.cierra?c.cierra():acaba(false)}};addEventListener('keydown',tec,true);
boton('salir').onclick=()=>acaba(false);boton('ayuda').onclick=()=>{if(!ganado)EX.abre(V,nombre,yo,son)};if(boton('gana'))boton('gana').onclick=()=>{son('mone');acaba(true)};boton('otra').onclick=()=>{if(ganado||anim)return;if(s.t)falla();otra();son('toca')};
const solucion=()=>mesa?G.buenas(s.M,s.en)[0]:busca(G,nivel,s);
boton('pista').onclick=()=>{if(ganado||anim||aviso)return;let c=solucion();if(!c||!c.length){otra();c=solucion()}if(mesa){s.sel=c[0];pista=c[1].split(',').map(Number)}else if(G.varios){SEL=c[0][0];pista=c[0][1]}else pista=c[0];son('toca')};
const ya_=()=>{if(!visto){visto=true;try{localStorage.setItem('tkj_reto_'+nombre,1)}catch(_){}}};
const casilla_=e=>[floor((e.clientX-X0)/C),floor((e.clientY-Y0)/C)];
if(DB&&DB.previa){cv.addEventListener('pointermove',e=>{previa=casilla_(e)});cv.addEventListener('pointerup',e=>{const q=casilla_(e);if(!anim&&!ganado&&!aviso&&previa&&G.saltos(s).some(c=>igual(c,q))){ya_();anim={a:s.p,b:q,t:T,choca:!G.puede(nivel,s,q)};pista=previa=null;son('salto')}})}
cv.addEventListener('pointerdown',e=>{if(anim||ganado||aviso)return;const q=casilla_(e);
 if(DB&&DB.previa){previa=q;try{cv.setPointerCapture(e.pointerId)}catch(_){}return}
 if(G.varios){/* hay varios caballos: tocas uno y luego a donde salta */const m=s.b.concat(s.g).find(c=>igual(c,q));if(m){SEL=m;pista=null;ya_();son('toca');return}const j=SEL&&[SEL,q];if(!j||!G.puede(nivel,s,j))return;anim={j,a:SEL,b:q,t:T};SEL=pista=null;son('salto');return}
 if(mesa){const k=''+q,c=s.M[k];if(c&&G.esBlanca(c)){s.sel=k;pista=null;ya_();son('toca');return}if(!s.sel||!G.jugadas(s.M,true).some(m=>m[0]===s.sel&&m[1]===k))return;const m=[s.sel,k],buena=G.gana(s.M,m,s.en);s.sel=pista=null;anim={m,buena,t:T};son('salto');return}
 if(!G.saltos(s).some(c=>igual(c,q)))return;
 if(nombre==='sello'){if(!G.puede(nivel,s,q))return;ya_();s=G.mueve(nivel,s,q);s.cuando=T;pista=null;son('cae');if(G.gana(nivel,s))gana_();else if(s.cam.length===G.largo||!G.saltos(s).some(c=>G.puede(nivel,s,c))){falla();aviso={t:T,choca:1};tiembla=T;son('no')}return}
 if(nombre==='espejo'){if(!G.puede(nivel,s,q))return;ya_();anim={a:s.p,b:q,ha:s.h,hb:G.el(nivel,s,q),t:T};pista=null;son('salto');return}
 if(nombre==='faro'){if(G.agua(nivel,q))return;ya_();anim={a:s.p,b:q,t:T,choca:!G.puede(nivel,s,q)};pista=null;son('salto');return}
 ya_();
 if(cine&&!G.puede(nivel,s,q)){falla();aviso={q,t:T};tiembla=T;son('no');return}
 anim={a:s.p,b:q,t:T,choca:!cine&&!G.puede(nivel,s,q)};pista=null;son('salto')});
/* lo que comparten los dos tableros */
const lpos=(a,b,u)=>{const l=abs(b[0]-a[0])===2?[b[0],a[1]]:[a[0],b[1]],v=u<.66?u/.66:(u-.66)/.34,p=u<.66?a:l,q=u<.66?l:b;return[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v]};
function figura(i,cx,cy,alto,alfa=1){if(!i||!(i.width||lista(i)))return;if(i===yo&&!LIB)alto*=1.12;const w=alto*(i.naturalWidth||i.width)/(i.naturalHeight||i.height);x.globalAlpha=alfa*.35;x.fillStyle='#000';x.beginPath();x.ellipse(cx,cy+C*.34,C*.3,C*.1,0,0,7);x.fill();x.globalAlpha=alfa;x.drawImage(i,cx-w/2,cy+C*.42-alto,w,alto);x.globalAlpha=1}
function marcas(lista_,color){ /* casillas a las que puedes saltar, y la de la pista */
 if(!anim&&!ganado)for(const q of lista_||G.saltos(s)){const[a,b]=centro(q);if(!LIB){/* como en la campana: la losa se pone verde */EX.losa(x,a,b,C,q[0],q[1],'verde');x.fillStyle='rgba(190,255,240,'+(.1+.1*sin(T*4))+')';x.fillRect(a-C/2+1,b-C/2+1,C-2,C-2);continue}x.strokeStyle=color||(cine||mesa?'rgba(255,255,255,.75)':nombre==='espejo'||nombre==='faro'?'#ffd23f':'#1565d8');x.lineWidth=cine||mesa?max(2,C*.05):max(3,C*.08);x.setLineDash([C*.14,C*.1]);x.beginPath();x.arc(a,b,C*.3+sin(T*4)*C*.02,0,7);x.stroke();x.setLineDash([])}
 if(pista&&!anim){const[a,b]=centro(pista),u=(T*1.2)%1;x.strokeStyle='rgba(80,255,150,'+(1-u)+')';x.lineWidth=C*.09;x.beginPath();x.arc(a,b,C*(.2+.35*u),0,7);x.stroke();x.fillStyle='rgba(80,255,150,.35)';x.fillRect(X0+pista[0]*C,Y0+pista[1]*C,C,C)}}
/* el fondo pintado y el tablero, ya dibujados en un lienzo aparte: solo se rehacen si cambian */
function lienzo(f){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const q=c.getContext('2d');q.setTransform(D,0,0,D,0,0);const ok=f(q);return[c,ok]}
function escena(){if(!FO||!FO[1])FO=lienzo(q=>EX.escena(q,IN.f,W,H));x.drawImage(FO[0],0,0,W,H)}
function tabla(hay,k='',tipo){if(!TA[k])TA={[k]:lienzo(q=>{EX.bloque(q,C,X0,Y0,G.ancho,G.alto,hay||(()=>true),tipo)})};const t=TA[k];x.drawImage(t[0],0,0,W,H)}
/* a donde hay que ir: flechas doradas encima de la meta de ahora */
function metas(){if(anim||ganado||aviso||!IN.a)return;const l=IN.a(s,G,nivel),t=C*(l.length>2?.4:.52);for(const[a,b,c,d]of l){if(!d&&igual([a,b],s.p||[-1,-1]))continue;const[p,q]=centro([a,b]);EX.flecha(x,p,q-C*(d?.34:.44),d?C*.34:t,T,c||0)}}
let OBT=null;function dice(){const t=ganado?'':IN.m(s,G,nivel);if(t===OBT)return;OBT=t;const e=boton('obj');if(t)e.textContent=t;e.style.visibility=t?'visible':'hidden'}
function gesto(){ /* la primera vez: un dedo que hace la L y toca */
 if(visto||anim||ganado||aviso||G.varios||V.querySelector('#cexp'))return;const u=(T*.55)%1;let a,b;
 if(mesa){/* solo se ensena a coger tu caballo: la jugada es cosa tuya */const k=Object.keys(s.M).find(k=>s.M[k]==='N');[a,b]=centro(k.split(',').map(Number))}else{const q=G.saltos(s).filter(c=>G.puede(nivel,s,c)).sort((a,b)=>a[1]-b[1])[0];if(!q)return;const v=min(1,u/.7),p=lpos(s.p,q,v),l=centro(abs(q[0]-s.p[0])===2?[q[0],s.p[1]]:[s.p[0],q[1]]);[a,b]=centro(p);
 x.strokeStyle=nombre==='sello'?'rgba(120,30,25,.7)':'rgba(255,255,255,.85)';x.lineWidth=C*.08;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(...centro(s.p));if(v>.66)x.lineTo(...l);x.lineTo(a,b);x.stroke()}
 const k=u>.7?1-sin((u-.7)/.3*PI)*.2:1;x.save();x.translate(a,b);x.scale(k*C/60,k*C/60);x.fillStyle='#fff';x.strokeStyle='#15101f';x.lineWidth=3;x.beginPath();x.roundRect(-7,0,14,34,7);x.roundRect(-7,20,32,30,11);x.fill();x.stroke();x.beginPath();x.roundRect(-6,4,12,30,6);x.fill();x.restore();
 if(u>.72){x.strokeStyle='rgba(255,255,255,'+(1-u)*3+')';x.lineWidth=3;x.beginPath();x.arc(a,b,C*(u-.72)*2,0,7);x.stroke()}}
/* ---- Hora punta: la acera de la oficina ---- */
function punta(u){escena();tabla();marcas();const lista3=s.c.length===3,F=[];
 for(let j=0;j<G.alto;j++)for(let i=0;i<G.ancho;i++){const k=G.casa([i,j]),[a,b]=centro([i,j]);
  if(k==='P'){if(lista3){const g=x.createRadialGradient(a,b,0,a,b,C);g.addColorStop(0,'rgba(255,224,120,'+(.7+.2*sin(T*4))+')');g.addColorStop(1,'rgba(255,210,90,0)');x.fillStyle=g;x.fillRect(a-C,b-C,C*2,C*2)}EX.cosa(x,'puerta',a,b,C,T);if(!lista3){/* cerrada */x.fillStyle='rgba(20,18,44,.55)';x.beginPath();x.roundRect(a-C*.4,b-C*.46,C*.8,C*.92,[C*.38,C*.38,2,2]);x.fill();EX.cosa(x,'candado',a,b+C*.06,C,T)}}
  if(k==='#')F.push([j,()=>figura(ofi,a,b-abs(sin(T*1.6+i*2+j))*C*.02,C*1.12)]);
  if('cmt'.includes(k)&&!s.c.includes(k))F.push([j-.1,()=>{const g=x.createRadialGradient(a,b,0,a,b,C*.62);g.addColorStop(0,'rgba(255,220,120,.55)');g.addColorStop(1,'rgba(255,210,90,0)');x.fillStyle=g;x.fillRect(a-C*.6,b-C*.6,C*1.2,C*1.2);EX.cosa(x,{c:'cafe',m:'maletin',t:'tarjeta'}[k],a,b+sin(T*2.4+i)*C*.03,C,T)}])}
 const p=anim?lpos(anim.a,anim.b,u):s.p;F.push([p[1]+.05,()=>{const[a,b]=centro(p);figura(yo,a,b-(anim?sin(u*PI)*C*.7:0),C*1.18)}]);F.sort((a,b)=>a[0]-b[0]).forEach(f=>f[1]());
 /* lo que llevas, debajo del tablero */
 const y=Y0+C*G.alto+C*.62;x.fillStyle='rgba(11,13,28,.88)';x.strokeStyle='#e6c878';x.lineWidth=1.5;x.beginPath();x.roundRect(W/2-C*1.5,y-C*.42,C*3,C*.84,C*.3);x.fill();x.stroke();'cmt'.split('').forEach((k,i)=>{const a=W/2+(i-1)*C*.95,ya=s.c.includes(k);x.globalAlpha=ya?1:.28;EX.cosa(x,{c:'cafe',m:'maletin',t:'tarjeta'}[k],a,y,C*.72,0);x.globalAlpha=1;if(ya){x.strokeStyle='#8ff0a8';x.lineWidth=C*.08;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(a+C*.12,y+C*.18);x.lineTo(a+C*.2,y+C*.27);x.lineTo(a+C*.36,y+C*.06);x.stroke()}})}
/* ---- Jaque al Rey: la pantalla del cine, en blanco y negro ---- */
const PIEZA={k:'♚',r:'♜',b:'♝',p:'♟',n:'♞',q:'♛',K:'♚'};
function jaqueD(u){const an=C*8,par=.93+.07*sin(T*31)*sin(T*7.3);
 /* la pelicula: perforaciones a los lados y el haz del proyector */
 const g=x.createRadialGradient(W/2,Y0+an/2,an*.2,W/2,Y0+an/2,max(W,H)*.7);g.addColorStop(0,'#242424');g.addColorStop(1,'#050505');x.fillStyle=g;x.fillRect(0,0,W,H);
 if(X0>44){x.fillStyle='#000';x.fillRect(X0-40,0,26,H);x.fillRect(X0+an+14,0,26,H);x.fillStyle='#bbb';for(let y=(T*40)%30-30;y<H;y+=30){x.fillRect(X0-34,y,14,18);x.fillRect(X0+an+20,y,14,18)}}
 x.fillStyle='#000';x.fillRect(X0-8,Y0-8,an+16,an+16);x.strokeStyle='#777';x.lineWidth=2;x.strokeRect(X0-8,Y0-8,an+16,an+16);
 for(let a=0;a<8;a++)for(let b=0;b<8;b++){x.fillStyle=(a+b)%2?'#6c6c68':'#c9c9c2';x.fillRect(X0+a*C,Y0+b*C,C,C)}
 const M=G.piezas(nivel),mate=ganado?min(1,(T-ganado)*2.5):0;
 if(mate){const k=Object.keys(M).find(k=>M[k]==='k').split(',').map(Number);x.fillStyle='rgba(20,20,20,'+.6*mate*(.6+.4*sin(T*10))+')';x.fillRect(X0+k[0]*C,Y0+k[1]*C,C,C)}
 marcas();
 x.textAlign='center';x.textBaseline='middle';x.font=round(C*.82)+'px "Segoe UI Symbol","Noto Sans Symbols2",serif';x.lineJoin='round';
 for(const k in M){const c=M[k],[a,b]=centro(k.split(',').map(Number)),blanca=c==='K',t=PIEZA[c]+'︎',dy=c==='k'&&mate?sin(T*14)*C*.05*(1-min(1,T-ganado)):0;x.lineWidth=C*.09;x.strokeStyle=blanca?'#111':'#f2f2ee';x.fillStyle=blanca?'#fbfbf7':'#141414';x.strokeText(t,a+dy,b+C*.04);x.fillText(t,a+dy,b+C*.04)}
 /* quien te tiene a tiro */
 if(aviso){const[a,b]=centro(aviso.q),al=1-(T-aviso.t)/1.1;x.fillStyle='rgba(210,30,20,'+.6*al+')';x.fillRect(X0+aviso.q[0]*C,Y0+aviso.q[1]*C,C,C);x.strokeStyle='rgba(230,40,30,'+al+')';x.lineWidth=C*.1;x.lineCap='round';
  for(const k in M){const c=M[k];if(c!==c.toLowerCase())continue;const p=k.split(',').map(Number);if(atacada({...soloBloqueos(M,k)},aviso.q[0],aviso.q[1])){x.beginPath();x.moveTo(...centro(p));x.lineTo(a,b);x.stroke()}}}
 const p=anim?lpos(anim.a,anim.b,u):s.p,[a,b]=centro(p);const hal=x.createRadialGradient(a,b,0,a,b,C*.75);hal.addColorStop(0,'rgba(255,255,255,.95)');hal.addColorStop(.6,'rgba(255,255,255,.45)');hal.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=hal;x.beginPath();x.arc(a,b,C*.75,0,7);x.fill();x.strokeStyle='#111';x.lineWidth=max(2,C*.05);x.beginPath();x.ellipse(a,b+C*.34,C*.36,C*.13,0,0,7);x.stroke();figura(caballoGris(),a,b-(anim?sin(u*PI)*C*.6:0),C*1.38);
 /* grano, rayas y parpadeo de pelicula antigua */
 x.fillStyle='rgba(255,255,255,.09)';for(let k=0;k<70;k++)x.fillRect(X0+rnd()*an,Y0+rnd()*an,1.6,1.6);if(rnd()<.25){x.fillStyle='rgba(255,255,255,.16)';x.fillRect(X0+rnd()*an,Y0,1,an)}
 x.fillStyle='rgba(0,0,0,'+(1-par)+')';x.fillRect(X0,Y0,an,an);
 if(mate>.9&&T-ganado>.7){x.fillStyle='rgba(0,0,0,.62)';x.fillRect(X0,Y0+an*.34,an,an*.32);x.fillStyle='#f4f4ee';x.font='italic 700 '+round(C*1.05)+'px "Cormorant Garamond",Georgia,serif';x.fillText('Jaque mate',W/2,Y0+an/2)}}
/* ---- Formulario 27-B: el papel de tu mesa, con sellos de tinta roja ---- */
function sello(){x.fillStyle=FONDO;x.fillRect(0,0,W,H);if(!lista(esc_))return;const w=esc_.naturalWidth,e=C/106.6;x.drawImage(esc_,X0-694*e,Y0-326*e,w*e,esc_.naturalHeight*e);
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#3b2f22';x.font='700 '+round(C*.5)+'px "Courier New",monospace';for(let i=0;i<5;i++)for(let j=0;j<5;j++){const[a,b]=centro([i,j]);x.fillText(G.num[j][i],a,b)}
 x.strokeStyle='rgba(178,46,40,.6)';x.lineWidth=max(2,C*.06);x.lineJoin='round';x.beginPath();s.cam.forEach((q,k)=>{if(!k)return x.moveTo(...centro(q));const p=s.cam[k-1],l=abs(q[0]-p[0])===2?[q[0],p[1]]:[p[0],q[1]];x.lineTo(...centro(l));x.lineTo(...centro(q))});x.stroke();
 s.cam.forEach((q,k)=>{const[a,b]=centro(q),u=k===s.cam.length-1&&s.cuando?min(1,(T-s.cuando)/.16):1,z=2-u;x.save();x.translate(a,b);x.rotate(-.12+q[0]*.05);x.scale(z,z);x.globalAlpha=.9*u;x.strokeStyle='#b22e28';x.lineWidth=C*.055;x.beginPath();x.arc(0,0,C*.38,0,7);x.stroke();x.fillStyle='#b22e28';x.font='900 '+round(C*.2)+'px Nunito,system-ui,sans-serif';x.fillText(k+1,C*.24,-C*.24);x.restore()});x.globalAlpha=1;
 if(!aviso&&!ganado&&s.cam.length<6)marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)));
 /* la suma */
 const t=G.suma(s),an=C*2.6,cy=Y0-C*.72;x.fillStyle=t===27?'#2f7a3a':t>27?'#9c2b25':'#2a2118';x.beginPath();x.roundRect(W/2-an/2,cy-C*.3,an,C*.6,C*.14);x.fill();x.fillStyle='#f4ead0';x.font='800 '+round(C*.36)+'px Nunito,system-ui,sans-serif';x.fillText('Σ '+t+' / 27  ·  '+s.cam.length+'/6',W/2,cy);
 if(aviso||ganado){const[a,b]=centro([2,2]);x.save();x.translate(a,b);x.rotate(-.18);x.font='900 '+round(C*.62)+'px Nunito,system-ui,sans-serif';const txt=ganado?'APROBADO':'DEVUELTO',an2=x.measureText(txt).width+C*.5;x.strokeStyle=x.fillStyle=ganado?'#2f7a3a':'#b22e28';x.lineWidth=C*.09;x.fillStyle='rgba(250,242,220,.85)';x.fillRect(-an2/2,-C*.5,an2,C);x.strokeRect(-an2/2,-C*.5,an2,C);x.fillStyle=x.strokeStyle;x.fillText(txt,0,0);x.restore()}}
/* ---- El espejo: el despacho de cristal ---- */
function cristal(u){escena();tabla();
 /* las metas: la tuya dorada, la suya azul */
 for(const[q,c]of[[G.meta,'#ffd23f'],[G.suMeta,'#6fc3ff']]){const[a,b]=centro(q);x.fillStyle=c;x.globalAlpha=.3+.15*sin(T*3);x.fillRect(a-C/2,b-C/2,C,C);x.globalAlpha=1;x.strokeStyle=c;x.lineWidth=C*.08;x.strokeRect(a-C*.4,b-C*.4,C*.8,C*.8)}
 for(const m of G.niveles[nivel]){const[a,b]=centro(m);x.fillStyle='#4b3a2a';x.beginPath();x.roundRect(a-C*.46,b-C*.46,C*.92,C*.92,C*.1);x.fill();x.strokeStyle='#8a6a44';x.lineWidth=C*.07;x.stroke();x.beginPath();x.moveTo(a-C*.46,b);x.lineTo(a+C*.46,b);x.moveTo(a,b-C*.46);x.lineTo(a,b+C*.46);x.stroke()}
 marcas(G.saltos(s).filter(q=>G.puede(nivel,s,q)));
 const p=anim?lpos(anim.a,anim.b,u):s.p,h=anim?(igual(anim.ha,anim.hb)?anim.ha:lpos(anim.ha,anim.hb,u)):s.h,salta=anim?sin(u*PI)*C*.6:0;
 const P=[[h,otro,anim&&!igual(anim.ha,anim.hb)?salta:0,'#6fc3ff'],[p,yo,salta,'#ffd23f']].sort((a,b)=>a[0][1]-b[0][1]);for(const[q,i,sa,c]of P){const[a,b]=centro(q);x.strokeStyle=c;x.lineWidth=max(2,C*.06);x.beginPath();x.ellipse(a,b+C*.34,C*.36,C*.13,0,0,7);x.stroke();figura(i,a,b-sa,C*1.16)}}
/* ---- El haz del faro: agua de noche ---- */
function agua(u){const an=C*6;escena();tabla((i,j)=>!G.agua(nivel,[i,j]));
 x.textAlign='center';x.textBaseline='middle'; marcas(G.saltos(s).filter(q=>!G.agua(nivel,q)));if(!s.k){const[a,b]=centro(G.llave);EX.llave(x,a,b+sin(T*3)*C*.05,C*.4,'#f0c24a')}{const[a,b]=centro(G.barca);EX.barca(x,a,b+sin(T*2)*C*.04,C*.44)}
 const p=anim?lpos(anim.a,anim.b,u):s.p,[a,b]=centro(p);figura(yo,a,b-(anim?sin(u*PI)*C*.6:0),C*1.16);
 /* el haz: el cuadrante alumbrado; al saltar gira un cuarto. El siguiente se marca a rayas */
 const gi=s.t+(anim?su_(u):0),cx=X0+an/2,cy=Y0+an/2,ang=-3*PI/4+gi*PI/2;x.save();x.beginPath();x.rect(X0,Y0,an,an);x.clip();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,0,cx,cy,an*.75);g.addColorStop(0,'rgba(255,214,110,.62)');g.addColorStop(1,'rgba(255,196,80,.3)');x.fillStyle=g;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,an,ang-PI/4,ang+PI/4);x.closePath();x.fill();x.restore();
 if(!anim&&!ganado){const[i,j]=G.CUAD[(s.t+1)%4];x.setLineDash([C*.16,C*.12]);x.lineDashOffset=-T*C*.4;x.strokeStyle='rgba(255,230,150,.9)';x.lineWidth=max(3,C*.07);x.strokeRect(X0+i*3*C+3,Y0+j*3*C+3,3*C-6,3*C-6);x.setLineDash([])}
 if(aviso){const[a,b]=centro(aviso.q);x.font='900 '+round(C*.45)+'px Nunito,system-ui,sans-serif';x.lineWidth=5;x.strokeStyle='#1a1206';x.fillStyle='#ffdf7a';const q=max(X0+C,min(X0+an-C,a));x.strokeText('¡Te vio!',q,b-C*.55);x.fillText('¡Te vio!',q,b-C*.55)}
 x.fillStyle='#e9e2d0';x.beginPath();x.arc(cx,cy,C*.17,0,7);x.fill();x.fillStyle='#b9372c';x.beginPath();x.arc(cx,cy,C*.09,0,7);x.fill()}
const su_=u=>u*u*(3-2*u);
/* ---- Las mesas de Eusebio: tablero de piedra en el parque ---- */
function piedra(u){const an=C*8;escena();tabla(0,'',(i,j)=>(i+j)%2?0:'claro');
 /* Eusebio mira la partida */
 if(lista(eus)){const h=min(Y0-112,104),w=h*eus.naturalWidth/eus.naturalHeight;if(h>36)x.drawImage(eus,W/2-w/2,Y0-h-6+(aviso?sin(T*16)*2:0),w,h)}
 if(s.sel){const[a,b]=centro(s.sel.split(',').map(Number));x.fillStyle='rgba(255,214,60,.5)';x.fillRect(a-C/2,b-C/2,C,C)}
 if(s.sel&&!anim)marcas(G.jugadas(s.M,true).filter(m=>m[0]===s.sel).map(m=>m[1].split(',').map(Number)));else marcas([]);
 x.textAlign='center';x.textBaseline='middle';x.font=round(C*.82)+'px "Segoe UI Symbol","Noto Sans Symbols2",serif';x.lineJoin='round';
 const P=Object.keys(s.M).map(k=>({k,c:s.M[k],p:k.split(',').map(Number)}));if(anim){const q=P.find(q=>q.k===anim.m[0]),d=anim.m[1].split(',').map(Number),c=q.p;const i=P.findIndex(z=>z.k===anim.m[1]);if(i>=0&&u>.7)P.splice(i,1);q.p=q.c==='N'?lpos(c,d,u):[c[0]+(d[0]-c[0])*su_(u),c[1]+(d[1]-c[1])*su_(u)];q.alza=sin(u*PI)*C*.5}
 P.sort((a,b)=>a.p[1]-b.p[1]||!!a.alza-!!b.alza);for(const q of P){const[a,b]=centro(q.p),al=q.alza||0;if(q.c==='N'){x.strokeStyle='#ffd23f';x.lineWidth=max(2,C*.06);x.beginPath();x.ellipse(a,b+C*.34,C*.36,C*.13,0,0,7);x.stroke();figura(yo,a,b-al,C*1.2)}else{const blanca=G.esBlanca(q.c),t=PIEZA[q.c==='Q'?'q':q.c==='K'?'K':q.c]+'︎';x.font=round(C*.82)+'px "Segoe UI Symbol","Noto Sans Symbols2",serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=C*.09;x.strokeStyle=blanca?'#1c1a16':'#efece0';x.fillStyle=blanca?'#fbfaf2':'#1c1a16';x.strokeText(t,a,b+C*.04-al);x.fillText(t,a,b+C*.04-al)}}
 if(aviso){x.font='900 '+round(C*.62)+'px Nunito,system-ui,sans-serif';x.lineWidth=6;x.strokeStyle='#1c1a16';x.fillStyle='#ff8a6a';x.strokeText('Aún no es mate',W/2,Y0+C*4);x.fillText('Aún no es mate',W/2,Y0+C*4)}
 if(ganado){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(X0,Y0+an*.36,an,an*.28);x.fillStyle='#ffe9a8';x.font='italic 700 '+round(C*1.05)+'px "Cormorant Garamond",Georgia,serif';x.fillText('Jaque mate',W/2,Y0+an/2)}}
/* para saber QUE pieza ataca: se quitan las demas negras como atacantes, pero siguen tapando (se vuelven blancas) */
const soloBloqueos=(M,cual)=>{const N={};for(const k in M)N[k]=k===cual?M[k]:M[k].toUpperCase();return N};
function cuadro(t){if(!vivo)return;t0=t0||t;T=(t-t0)/1000;let u=0;
 if(anim){u=min(1,max(0,(T-anim.t)/(DB&&DB.dur||.46)));if(u>=1){
   if(mesa){const{m,buena,negra}=anim;anim=null;s.M=G.aplica(s.M,m);son('cae');
    if(negra){if(s.fallo){falla();aviso={t:T,choca:1};tiembla=T;son('no')}}
    else if(G.mate(s.M))gana_();
    else if(s.en>1){const r=G.responde(s.M,s.en);s.fallo=!buena;s.en--;if(r)anim={m:r,t:T+.25,negra:1}}
    else{falla();aviso={t:T,choca:1};tiembla=T;son('no')}}
   else if(anim.choca){aviso={q:anim.b,t:T,choca:1};tiembla=T;falla();son('uy');s={...s,p:anim.b,t:s.t+1};anim=null}
   else{s=G.mueve(nivel,s,anim.j||anim.b);anim=null;son('cae');if(G.gana(nivel,s))gana_();
    else if(DB&&!G.varios&&!G.saltos(s).some(q=>G.puede(nivel,s,q))){falla();aviso={q:s.p,t:T,choca:1};tiembla=T;son('no')}}u=0}}
 if(aviso&&T-aviso.t>(aviso.choca?.9:1.1)){if(aviso.choca)otra();aviso=null}
 x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);const sh=tiembla&&T-tiembla<.3?sin(T*80)*5:0;x.translate(sh,0);
 if(DB)DB.pinta({escena,tabla,EX,SEL,x,C,X0,Y0,W,H,T,s,anim,u,G,nivel,centro,figura,yo,lpos,marcas,aviso,ganado,previa});else if(cine)jaqueD(u);else if(nombre==='sello')sello();else if(mesa)piedra(u);else if(nombre==='espejo')cristal(u);else if(nombre==='faro')agua(u);else punta(u);
 metas();dice();gesto();
 if(ganado&&!cine&&!mesa&&nombre!=='sello'){const q=min(1,(T-ganado)*1.5);x.fillStyle='rgba(255,226,140,'+.35*q*(.7+.3*sin(T*9))+')';x.fillRect(X0,Y0,C*G.ancho,C*G.alto);for(let k=0;k<24;k++){const a=k*.79,r=(T-ganado)*C*(1.2+(k%4)*.5),[cx,cy]=centro(s.p||[(G.ancho-1)/2,(G.alto-1)/2]);x.fillStyle=['#ffd84a','#fff3c4','#7ee0a0'][k%3];x.globalAlpha=max(0,1-(T-ganado)/1.6);x.fillRect(cx+Math.cos(a)*r,cy+sin(a)*r*.7,C*.1,C*.1)}x.globalAlpha=1}
 requestAnimationFrame(cuadro)}
requestAnimationFrame(cuadro);
{let ya=0;try{ya=localStorage.getItem('tkj_exp_'+(nombre==='punta'?'punta2':nombre))}catch(_){}if(!ya&&!op.sinex)EX.abre(V,nombre,yo,son)}
V.dbg={estado:()=>s,celda:centro,est:()=>({p:s.p,t:s.t,fallos,ganado:!!ganado,anim:!!anim||!!aviso,C,pista,M:s.M,en:s.en}),busca:()=>busca(G,nivel,s)}});
})();
