/* Developer: la D dorada. Solo con Ajustes > Developer. Una hoja que sube desde abajo, con botones para el dedo:
   en el mapa principal avanza niveles y mundos; en la ciudad y la isla, pasos de la historia, sitios y puzles.
   Paso nuevo de la historia: una linea en PASOS. Sitio nuevo: en SITIOS. Puzle nuevo: en PUZ.
   Antes del primer cambio guarda tu partida entera en SET.dv2; «Volver a mi partida» la recupera tal cual.
   El «Ganar» de los puzles esta en ciudad/retos.js; el de los niveles grandes de la ciudad y los jefes usa window.DVGANA (lo pone index.html); el de los niveles normales es #test, en index.html. */
(()=>{'use strict';
const q=(e,s)=>e.querySelector(s),dev=()=>!!SET.dev,cx=()=>innerWidth/2,cy=()=>innerHeight/2;
/* ---- la historia de la ciudad y la isla, por orden. si(d) = ya has llegado a ese paso; pon = lo que cambia al entrar en el; z,p = donde pasa ---- */
const BASE={v:2,st:0,carta:'sin',llave:0,entregada:0,trato:0,punta:0,vista:0,visto:0,peli:0,faro:0,pl:0,mar:0,vio:0,se:0,rk:0,velas:0,si:0};
const PASOS=[
{t:'El despertar',si:()=>true,pon:{},z:'distrito'},
{t:'Hora punta, en la puerta de la oficina',si:d=>d.st>=1,pon:{st:1},z:'distrito',p:[3960,2150,'porche_oficina']},
{t:'El formulario del piso 27',si:d=>d.st>1||d.st===1&&d.punta,pon:{punta:1},z:'ofpiso',p:[2000,860,'piso']},
{t:'El cine: jaque al rey',si:d=>d.st>=2,pon:{st:2},z:'centro'},
{t:'La mesa coja de Eusebio',si:d=>d.st>=3,pon:{st:3,vista:1,peli:1},z:'parque',p:[2330,1400,'glorieta']},
{t:'Tu hermano, en el ático',si:d=>d.st>=4,pon:{st:4},z:'atico',p:[1700,880,'suelo']},
{t:'A casa, a no dormir',si:d=>d.st>=5,pon:{st:5},z:'casa'},
{t:'La carta de Alba',si:d=>d.st>=6,pon:{st:6},z:'puerto',p:[2150,1480,'plaza']},
{t:'Teo y el haz del faro',si:d=>d.st>6||d.st===6&&d.carta==='cerrado',pon:{carta:'cerrado'},z:'puerto',p:[4180,1985,'faro']},
{t:'El trato de Salitre',si:d=>d.st>=7,pon:{st:7,llave:1},z:'puerto',p:[930,2475,'muelle_oeste']},
{t:'El viaje a la isla',si:d=>d.st>=8,pon:{st:8,trato:1,entregada:1},z:'puerto',p:[930,2475,'muelle_oeste']},
{t:'La Playa: Salitre disimula',si:d=>d.st>=8&&d.vio,pon:{vio:1},z:'playa'},
{t:'La marea',si:d=>d.pl>=1,pon:{pl:1},z:'playa',p:[1200,790,'arena']},
{t:'La corbata rota',si:d=>d.pl>=2,pon:{pl:2,mar:1},z:'playa',p:[1690,800,'arena']},
{t:'¿De quién es la corbata?',si:d=>d.pl>=3,pon:{pl:3},z:'playa',p:[760,1010,'arena']},
{t:'La Selva: el Rey Potro',si:d=>d.pl>=4,pon:{pl:5},z:'selva'},
{t:'Los reyes de piedra',si:d=>d.se>=1,pon:{se:1},z:'selva',p:[1000,1140,'claro']},
{t:'El pedestal vacío',si:d=>d.se>=2,pon:{se:2,rk:1},z:'selva',p:[1700,640,'claro']},
{t:'La vela del Rey Potro',si:d=>d.se>=3,pon:{se:3},z:'selva',p:[1640,1290,'claro']},
{t:'Las luces del pueblo',si:d=>d.se>=4,pon:{se:4,velas:1},z:'selva',p:[1700,640,'claro']}];
const SITIOS=[['','La Ciudad'],['centro','El Centro'],['distrito','El Distrito'],['parque','El Parque'],['puerto','El Puerto'],['casa','Tu casa'],['ofent','La Oficina'],['ofpiso','Piso 27'],['atico','El ático'],['cafe','El café'],['hotel','El hotel'],['relojeria','La relojería'],['cueva','La cueva'],['invernadero','El invernadero'],['almacen','El almacén'],['isla','La Isla'],['playa','La Playa'],['selva','La Selva']];
const PUZ=[['punta','Hora punta',1],['sello','Formulario 27-B',1],['jaque','Jaque al rey',1],['mesas','Eusebio',1],['espejo','El espejo',1],['faro','El faro',1],['nenufares','Nenúfares',1],['flores','Flores',1],['tiovivo','Tiovivo',1],['perro','El perro',1],['turno','Por turnos',1],['cafe','El café',1],['hotel','El hotel',1],['relojeria','La relojería',1],['cueva','La cueva',1],['invernadero','El invernadero',1],['almacen','El almacén',1],['marea','La marea',3],['reyes','Reyes de piedra',3]],NIV=['facil','medio','dificil'];
const puzles=()=>{window.CIUMAREA&&CIUMAREA();window.CIUREYES&&CIUREYES();window.CIUSITIOS&&CIUSITIOS.alta&&CIUSITIOS.alta();return PUZ.filter(p=>['punta','sello','jaque','mesas','espejo','faro'].includes(p[0])||(window.CIUPARQUED||{})[p[0]]).flatMap(p=>Array.from({length:p[2]},(_,i)=>({k:p[0],n:NIV[i],t:p[1]+(p[2]>1?' '+(i+1):'')})))};
const MUN=['Jardín','Islas','Desierto','Nieve','Lava','Espacio','Película'];
/* ---- la hoja ---- */
const css=document.createElement('style');css.textContent=`#dv{display:none!important}#test{position:relative;z-index:7}body.dev #retry,body.dev #retry:active{transform:translateY(-138px)}body.dev #test button{font:800 13px Nunito,system-ui,sans-serif;letter-spacing:0;text-transform:none;min-height:46px;background:#0f1a10e8;border:2px dashed #ffffff55;color:#f4ead0}body.dev #test #tWin,body.dev #test #tSig{border-color:#8ee6a4;color:#8ee6a4}
#dq{position:fixed!important;inset:0;z-index:9050;pointer-events:none;font-family:Nunito,system-ui,sans-serif;text-shadow:none}#dq[hidden]{display:none!important}
#dq button{font:800 15px/1.2 Nunito,system-ui,sans-serif;letter-spacing:0;text-transform:none;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;box-shadow:none;margin:0}
#dq .D{position:absolute;right:12px;bottom:calc(72px + env(safe-area-inset-bottom,0px));width:50px;height:50px;padding:0 0 2px;border-radius:14px;border:2px solid #e6c878;background:#14130ff0;color:#f6e3ae;font:700 29px/1 'Cormorant Garamond',Georgia,serif;box-shadow:0 4px 0 #050402,0 9px 18px #0008;pointer-events:auto}
#dq .D:active{transform:translateY(3px)}#dq.sim .D{background:#e6c878;color:#14130f}#dq.on .D{visibility:hidden}
#dq .F{position:absolute;inset:0;background:#0006;opacity:0;transition:opacity .2s}#dq.on .F{opacity:1;pointer-events:auto}
#dq .H{position:absolute;left:0;right:0;bottom:0;margin:0 auto;max-width:500px;max-height:min(76vh,640px);display:flex;flex-direction:column;box-sizing:border-box;padding:14px 14px calc(12px + env(safe-area-inset-bottom,0px));gap:10px;border-radius:22px 22px 0 0;border:2px solid #e6c878;border-bottom:0;background:#14130ffa;color:#f4ead0;transform:translateY(105%);visibility:hidden;transition:transform .26s cubic-bezier(.2,.9,.3,1),visibility .26s;pointer-events:auto}
#dq.on .H{transform:none;visibility:visible}
#dq .T{display:flex;align-items:center;gap:10px}#dq .T div{flex:1;min-width:0}#dq .T small{display:block;color:#c9b98c;font:700 13px/1.3 Nunito,system-ui,sans-serif}#dq .T b{display:block;font:700 21px/1.15 'Cormorant Garamond',Georgia,serif}
#dq .T button{width:46px;height:46px;border-radius:50%;border:1px solid #ffffff38;background:#26241d;color:#f4ead0;font-size:20px;padding:0}
#dq .B{display:flex;gap:8px}#dq .B button{flex:1}
#dq .H button{min-height:48px;padding:6px 10px;border-radius:13px;border:1px solid #ffffff38;background:#26241d;color:#f4ead0}#dq .H button:active{background:#3f3b2e}
#dq .H .G{min-height:60px;border:0;background:linear-gradient(#f6d478,#d99a2e);color:#2b1a06;font-size:17px}#dq .H .G small{display:block;font:700 13px/1.25 Nunito,system-ui,sans-serif;opacity:.85}#dq .H .G:active{background:#d99a2e}
#dq .P{display:flex;gap:4px;padding:4px;border-radius:15px;background:#0005}#dq .P button{flex:1;min-height:42px;border:0;background:none;color:#c9b98c;padding:0 4px}#dq .P button.s{background:#e6c878;color:#14130f}
#dq .C{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:repeat(2,1fr);gap:8px;align-content:start;min-height:150px}#dq .C .a{grid-column:1/-1}
#dq .C .l{text-align:left;display:flex;gap:10px;align-items:center;grid-column:1/-1;padding:6px 14px}#dq .C .l i{font-style:normal;min-width:22px;color:#c9b98c}#dq .C .s{border-color:#e6c878;background:#4a3d1c}#dq .C .h{color:#8ee6a4}#dq .C .r{color:#ff9b8f;border-color:#ff9b8f66}#dq .C .r.arm{background:#7a1a14;color:#fff}
#dq .C p{grid-column:1/-1;margin:4px 2px 0;color:#c9b98c;font:700 13px/1.3 Nunito,system-ui,sans-serif}#dq .C .m{grid-column:1/-1;display:flex;gap:6px;align-items:center}#dq .C .m span{flex:0 0 74px;font:700 14px Nunito,system-ui,sans-serif}#dq .C .m button{flex:1;padding:0}
#dq .L{position:absolute;right:12px;top:calc(64px + env(safe-area-inset-top,0px));min-height:46px;padding:0 18px;border-radius:23px;border:2px dashed #8ee6a4;background:#0f1a10f0;color:#8ee6a4;pointer-events:auto}#dq .L[hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){#dq .H,#dq .F{transition:none}}`;document.head.appendChild(css);
const E=document.createElement('div');E.id='dq';E.hidden=true;E.innerHTML='<button class="D" aria-label="Developer">D</button><button class="L" hidden>✓ Ganar</button><div class="F"></div><div class="H" role="dialog" aria-label="Developer"><div class="T"><div><small></small><b></b></div><button aria-label="Cerrar">✕</button></div><button class="G"></button><div class="B"></div><div class="P"></div><div class="C"></div></div>';document.body.appendChild(E);
let ctx='',pes={mapa:0,ciudad:0},bus=0,arm=0;
const abre=v=>{E.classList.toggle('on',v);if(v){pinta();const s=q(E,'.C .s');s&&s.scrollIntoView({block:'center'})}},son=()=>{try{tone(520,660,.06,.09,'triangle')}catch(_){}};
q(E,'.D').onclick=()=>{audio();son();abre(true)};q(E,'.F').onclick=q(E,'.T button').onclick=()=>abre(false);
const bot=(t,f,c='')=>{const b=document.createElement('button');b.className=c;if(typeof t==='string')b.textContent=t;else b.append(...t);b.onclick=()=>{if(bus)return;son();f(b)};return b},el=(k,t,c='')=>{const e=document.createElement(k);e.textContent=t;e.className=c;return e};
/* ---- tu partida de verdad, guardada antes de tocar nada ---- */
const CL=['camp','done','coh','lch','wd','nova','cine','cin1','fin','int','desp','cre','ley','sk','mon','prg','tut1','skx','jex','alc','rkt','rkD','mat','dvb'],LS=['tkj_ciudad','tkj_parque','tkj_sitios','tkj_ecos','tkj_cine','tkj_pizza'];
const guarda=()=>{if(SET.dv2)return;const s={},l={};CL.forEach(k=>{if(SET[k]!==undefined)s[k]=SET[k]});LS.forEach(k=>{l[k]=localStorage.getItem(k)});SET.dv2=JSON.parse(JSON.stringify({s,l}));store()};
const vuelve=()=>{const b=SET.dv2;if(!b)return;CL.forEach(k=>{if(k in b.s)SET[k]=b.s[k];else delete SET[k]});LS.forEach(k=>b.l[k]===null||b.l[k]===undefined?localStorage.removeItem(k):localStorage.setItem(k,b.l[k]));delete SET.dv2;store();location.reload()};
const seguro=(t,f)=>bot(t,b=>{if(!b.classList.contains('arm')){b.classList.add('arm');b.textContent='¿Seguro? Toca otra vez';clearTimeout(arm);arm=setTimeout(()=>{b.classList.remove('arm');b.textContent=t},3000);return}clearTimeout(arm);f()},'a r');
const miPartida=()=>SET.dv2?[bot('↩ Volver a mi partida de verdad',vuelve,'a h'),el('p','Se guardó antes de tu primer salto con la D.')]:[];
/* ---- ciudad ---- */
const dato=()=>window.CIUH?CIUH.d:{...BASE},donde=()=>{const d=dato();let k=0;PASOS.forEach((p,i)=>{if(p.si(d))k=i});return k};
const entra=(z,p)=>{if(bus)return;bus=1;abre(false);['cgp','cgd','cgk','cgz','cgo','cgi','cgl','cgs','cgh','cg2'].forEach(k=>SET[k]=1);store();window.CIULLEGA=null;window.CIUDEVP=p?{x:p[0],y:p[1],zona:p[2]}:null;hidePrev();lvBusy=LCH=true;
 irisM(cx(),cy(),0,d=>{if(window.CIMAP){CIMAP.fin();window.CIMAP=null}ciuGran(d,0,z);const t0=Date.now(),iv=setInterval(()=>{if(window.CIMAP&&CIMAP.el.isConnected||Date.now()-t0>9000){clearInterval(iv);bus=0}},150)})};
const paso=(k,quieto)=>{const p=PASOS[k];if(!quieto){guarda();const d=PASOS.slice(0,k+1).reduce((a,s)=>({...a,...s.pon}),{...BASE});CIUH.pon({...d,resto:{}});if(!k)SET.desp=1}entra(p.z,p.p)};
const juega=async(L)=>{abre(false);const M=window.CIMAP;M&&M.ocupa();bus=1;for(const p of L)if(!await CIURETO(p.k,p.n,{snd:CIUSON_(),piel:'ciudad/pers/traje-s.webp'}))break;bus=0;if(M&&M===window.CIMAP)M.libre()};
const ciudad=()=>{const k=donde(),n=PASOS.length;
 return{s:'Historia · paso '+(k+1)+' de '+n,b:PASOS[k].t,g:k<n-1?['Avanzar',PASOS[k+1].t,()=>paso(k+1)]:['No hay más, de momento','Sigue el Pueblo de los Mil Reyes',()=>abre(false)],
 f:[k?bot('◀ Atrás',()=>paso(k-1)):null,bot('Llévame al sitio',()=>paso(k,1))],
 p:[['Historia',()=>PASOS.map((p,i)=>bot([el('i',i<k?'✓':''+(i+1)),el('span',p.t)],()=>paso(i),'l'+(i===k?' s':i<k?' h':'')))],
 ['Ir a',()=>SITIOS.map(([z,t])=>bot(t,()=>entra(z)))],
 ['Puzles',()=>{const L=puzles();return[bot('▶ Todos seguidos ('+L.length+')',()=>juega(L),'a h'),el('p','Con el botón «Ganar» pasas al siguiente; «Salir» lo corta. No cambian tu historia.'),...L.map((p,i)=>bot(p.t,()=>juega([p])))]}],
 ['Más',()=>[bot('+100 monedas',()=>{guarda();monMas(100);const m=document.querySelector('#cium .mon span');if(m)m.textContent=monHay();try{CIUSON_().mone()}catch(_){}}),bot('Ver el viaje en barca',()=>{abre(false);CIMAP.ocupa();CIUVIAJE({snd:CIUSON_()}).then(()=>entra('isla'))}),bot('Mapa principal',()=>{if(bus)return;bus=1;abre(false);irisM(cx(),cy(),0,d=>{CIMAP.fin();window.CIMAP=null;LCH=false;lvPan().style.overflow='';NEWLV=0;setTab('tabLevels');renderLevels();musSync();d.remove();lvBusy=true;irisM(cx(),cy(),1,()=>{lvBusy=false;bus=0})})},'a'),...miPartida(),seguro('Olvidar a los 11 personajes del sueño',()=>{guarda();Object.keys(CIUECOS.D).forEach(k=>delete CIUECOS.D[k]);localStorage.removeItem('tkj_ecos');entra('distrito')}),seguro('Historia de la ciudad, desde cero',()=>paso(0))]]]}};
/* ---- mapa principal ---- */
const hecho=n=>{const v=SET.done&&SET.done[n];return v===1||v===2},va=()=>{const n=Math.min(LEVELS.length,SET.camp||1);return n===LEVELS.length&&hecho(n)?n+1:n};
/* deja el juego como si acabaras de llegar al nivel n (n = 29: campaña acabada) */
const nivel=n=>{if(!dvLibre())return false;guarda();const T=LEVELS.length,m=Math.min(n,T),d={...(SET.done||{})};for(let k=1;k<=T;k++)if(k<n)d[k]=1;else delete d[k];
 Object.assign(SET,{done:d,camp:m,ley:1,tut1:1,int:[0,1,2,3,4,5,6],coh:n>20?1:0,lch:n>20?1:0,nova:n>24?1:0,cine:n>24?1:0,cin1:n>25?1:0,wd:n>24?2:n>20?1:0,fin:n>T?SET.fin:0});delete SET.dvb;
 for(let k=1;k<n;k++){const s=LV_SKIN[k];if(s&&!SET.sk.includes(s))SET.sk.push(s)}store();LV_AT=m-1;NEWLV=0;setWD(WDN());renderLevels();scrTo(LV_POS[m-1][1],false);refreshSkinUI();return true};
const viejo=id=>()=>{abre(false);$(id).click()},lleva=z=>()=>{if(!dvLibre())return;ciugCarga().then(()=>entra(z))};
const mapa=()=>{const n=va(),T=LEVELS.length,fin=n>T,z=Math.min(6,(n-1)>>2);
 return{s:fin?'Campaña acabada':'Nivel '+n+' de '+T,b:fin?'Listo para el final':MUN[z],g:fin?['Ver el final','y despertar en la ciudad',viejo('lvPas')]:['Avanzar un nivel',n===T?'y queda el final':'dar por ganado el '+n,()=>{nivel(n+1)&&pinta()}],
 f:[n>1?bot('◀ Atrás',()=>{nivel(n-1)&&pinta()}):null,fin?null:bot('Jugar el '+n,()=>{if(!dvLibre())return;abre(false);playLevel(n)}),bot('A la ciudad',lleva('distrito'))],
 p:[['Niveles',()=>MUN.map((t,i)=>{const m=el('div','','m');m.append(el('span',t),...[1,2,3,4].map(k=>i*4+k).filter(k=>k<=T).map(k=>bot(''+k,()=>{nivel(k)&&pinta()},k===n?'s':k<n?'h':'')));return m})],
 ['Propuestas',()=>[el('p','35 niveles nuevos, 5 por mundo, para jugarlos y decidir. No están en la campaña ni tocan tu partida.'),bot('▶ Niveles propuestos',()=>{if(!dvLibre())return;ciuUno('propuestas/propuestas.js?v=1').then(()=>{abre(false);PROPUESTAS({fin(){}})}).catch(()=>{})},'a h')]],
 ['Escenas',()=>[el('p','Presentación de cada mundo'),...MUN.map((t,i)=>bot(t,()=>{if(!dvLibre())return;abre(false);introVer(i,0)})),el('p','Escenas y sitios'),...[['lvTut','Tutorial'],['lvNova','Supernova'],['lvFin','Final'],['lvSue','Sueño'],['lvCre','Créditos'],['lvSab','Sabana'],['lvIsl','Viaje a la isla']].map(([k,t])=>bot(t,viejo(k))),bot('La estrella se escapa',()=>{if(!dvLibre())return;abre(false);huiVer()}),bot('El desmayo',()=>{if(!dvLibre())return;abre(false);audio();SET.wd=0;store();setWD(0);LV_AT=0;NEWLV=0;const sk=SKIN;SKIN='marble';renderLevels();lvBusy=LCH=true;setTimeout(()=>desmayoVer(sk,1),900)}),bot('Caída al clásico',()=>{if(!dvLibre())return;abre(false);audio();caiCarga().then(()=>{const M=window.CAIDA({PUF,tone,nz,vib:()=>{},fin:()=>M.quita()})}).catch(()=>{})}),bot('Cine mudo',()=>{if(!dvLibre())return;abre(false);audio();mudaVer()}),bot('Pulpos: el final',()=>{if(!dvLibre())return;abre(false);if(WD!==1){SET.wd=1;store();setWD(1)}LV_AT=21;NEWLV=0;renderLevels();setTimeout(()=>{lunaIn();const t=setInterval(()=>{if(window.LUNAM&&window.LUNAM.final){clearInterval(t);setTimeout(()=>window.LUNAM.final(),900)}},200);setTimeout(()=>clearInterval(t),15000)},500)}),bot('El Faraón',()=>{if(!dvLibre())return;abre(false);if(SET.wd){SET.wd=0;store();setWD(0)}LV_AT=13;NEWLV=0;renderLevels();scrTo(LV_POS[13][1],false);setTimeout(faIn,500)})]],
 ['Más',()=>[...[[4,'Volcán'],[5,'Galaxia']].flatMap(([z,t])=>[0,1].map(d=>bot(t+(d?', después':', antes'),()=>{if(!dvLibre())return;guarda();abre(false);dvMapa(z,d)}))),bot('Abrir todos los niveles',()=>{if(!dvLibre())return;guarda();$('lvAll').click();pinta()},'a'),bot('Pasar todo y ver el final',()=>{guarda();viejo('lvPas')()},'a'),...miPartida(),seguro('Reiniciar el juego a 0',()=>{if(!dvLibre())return;delete SET.dv2;abre(false);const r=$('lvReset');r.classList.add('arm');r.click()})]]]}};
/* ---- pintar ---- */
function pinta(){if(!ctx)return;const V=(ctx==='ciudad'?ciudad:mapa)();q(E,'.T small').textContent=V.s;q(E,'.T b').textContent=V.b;const g=q(E,'.G');g.textContent='';g.append('▶ '+V.g[0],el('small',V.g[1]));g.onclick=()=>{if(bus)return;son();V.g[2]()};
 q(E,'.B').replaceChildren(...V.f.filter(Boolean));q(E,'.P').replaceChildren(...V.p.map(([t],i)=>{const b=bot(t,()=>{pes[ctx]=i;pinta();q(E,'.C').scrollTop=0;const s=q(E,'.C .s');s&&s.scrollIntoView({block:'center'})},i===pes[ctx]?'s':'');return b}));const c=q(E,'.C'),y=c.scrollTop;c.replaceChildren(...V.p[pes[ctx]][1]());c.scrollTop=y}
/* ---- cuando se ve: ni en escenas, ni en charlas, ni con otra ventana abierta ---- */
const TAPA='#ciret,#cha,#ciesc,#ciuq,#txm,#skm,#ske,.viaje,.paso,#cimt,#citv,#ciac,#cipe,#cipz,.cama,.irm,#leyN,#jex,#tnd';
const mira=()=>{let c='',l=false;if(dev()){const L=$('luna');if(L){l=!!(window.DVGANA&&DVGANA.el===L&&!document.querySelector('.irm'))}else if(!document.querySelector(TAPA)){if(window.CIMAP)c=CIMAP.el.isConnected&&!CIMAP.el.hidden&&!bus?'ciudad':'';else if(mapOn()&&!lvBusy&&!LCH&&!INT&&!going)c='mapa'}}
 q(E,'.L').hidden=!l;if(c!==ctx){ctx=c;if(c&&E.classList.contains('on'))pinta();else E.classList.remove('on')}q(E,'.D').style.display=c?'':'none';E.classList.toggle('sim',!!SET.dv2);E.hidden=!c&&!l};
q(E,'.L').onclick=()=>{const g=window.DVGANA;window.DVGANA=null;son();g&&g.f()};
setInterval(mira,250);window.DEVD={PASOS,donde,paso,nivel,entra,abre,mira};
})();
