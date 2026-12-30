/* Los dobles: gente de la ciudad que es quien era en el sueno (la campana). Se les ve el parecido en el dibujo, y la primera vez que les hablas un
   fogonazo ensena a quien te recuerdan, a pantalla entera; cierras los ojos y al abrirlos ya no es el que te imaginabas, es una pieza normal. Queda la foto al lado. Todo lo suyo esta aqui: donde estan, dibujo, voz y frases.
   Imagenes: como te lo imaginas, ciudad/charlas/e-<k>.webp (4 poses, ancho w) y ciudad/pers/e-<k>.webp; normal, ciudad/charlas/r-<k>.webp (ancho wr) y ciudad/pers/r-<k>.webp (el perro, sin peana); los de El Centro en el mapa, ciudad/vec/<vec>.webp y <vec+2>.webp; y ciudad/ecos/s-<k>.webp (en el sueno).
   L = [quien 0 el / 1 tu / 2 tu, con el recuerdo a la vista, texto, pose]. R = lo que dice las veces siguientes, por turnos.
   Otro doble: una entrada en E. Lo recordado se guarda en localStorage tkj_ecos. */
(()=>{'use strict';
const V='?v=1',E={
viejo:{n:'Don Fausto',c:'#2f8f96',w:596,wr:568,b:'nico',z:'distrito',x:3385,y:1290,zona:'baja',alto:92,v:{f:108,o:'sawtooth',t:.88,r:.6,p:34,s:4,vol:1.5},s:['El Rey Viejo','La Lava','mapa/5-lava.webp',22,.8],
 L:[[0,'¡Bu!',1],[1,'Esa barba. Esos dientes.'],[2,'¡Tú eres el Rey Viejo!'],[0,'¿Rey yo? La corona me salió en un roscón.',3],[0,'Vendo paraguas. El susto va de regalo.',2]],R:[[0,'¿Que te soplaba hielo? Eso es el aire acondicionado del metro.',4],[0,'¡Bu! ¿No? Contigo ya no funciona.',1]]},
peones:{n:'Los del abrigo',c:'#8a5a2c',w:480,wr:516,hr:.86,b:'rafa',z:'distrito',x:2470,y:2350,zona:'plaza',alto:108,v:{f:270,o:'square',t:1.16,r:.05,p:20,s:7,vol:.9},s:['Los Dos Peones','El cine mudo','mapa/7-cine.webp',45,.82],
 L:[[0,'Buenas tardes. Soy un señor normal.',1],[1,'Tienes una cara en la barriga.'],[2,'¡Los Dos Peones! Los del disfraz de caballo.'],[0,'¿Disfraz? Es un abrigo.',1],[0,'¡Y hoy me toca a mí la manga!',3]],R:[[0,'Dos abrigos son más caros. Uno, para dos.',2],[0,'¡Izquierda! ¡No, la otra izquierda!',4]]},
metal:{n:'Brasas',c:'#b03a22',w:604,wr:532,b:'rafa',z:'distrito',x:2160,y:2420,zona:'plaza',alto:96,v:{f:82,o:'sawtooth',t:.84,r:.9,p:24,s:3,vol:1.6},s:['El Metalero','La Lava','mapa/5-lava.webp',70,1],
 L:[[0,'¡Esta va por la Lava!',4],[1,'¿Has dicho la Lava?'],[2,'¡El Metalero! Allí te ardía la guitarra.'],[0,'La Lava es un bar. Martes y jueves.',3],[0,'¿Cuernos? Será el pelo.',2]],R:[[0,'Toco lo que quieras, si es rápido.',1],[0,'La voluntad. O un amplificador.',3]]},
mimo:{n:'El mimo',c:'#3a3a40',w:708,wr:588,h:.86,b:'plaza',z:'centro',vec:26,v:{f:300,o:'sine',t:1.2,r:0,p:90,s:0,vol:.35},s:['El rey en blanco y negro','El cine mudo','mapa/7-cine.webp',70,1],
 L:[[0,'...',1],[1,'Esos guantes. Esa corona torcida.'],[2,'¡El rey en blanco y negro! Bailabas sin parar.'],[0,'...',2],[0,'...',4],[1,'No ha dicho que no.']],R:[[0,'...',3],[0,'...',2]]},
cebra:{n:'Rayan',c:'#55555c',w:512,wr:466,b:'plaza',z:'centro',vec:27,v:{f:138,o:'triangle',t:.92,r:.3,p:48,s:1.5,vol:1.2},s:['La Cebra','La Sabana','sabana/mapa.webp',62,1],
 L:[[0,'Qué sueño.',1],[1,'¿No te falta alguna raya?'],[2,'¡La Cebra! Los leones te las quitaron en la Sabana.'],[0,'Es un pijama de rayas. Es que acabo de levantarme.',3],[0,'Pero de leones no me hables.',2]],R:[[0,'Zzz.',4],[0,'Es el quinto café. No me hace nada.',2]]},
pingu:{n:'Pío',c:'#c2621a',w:660,wr:524,b:'eusebio',z:'parque',x:2460,y:1865,zona:'plaza',alto:80,v:{f:290,o:'square',t:1.24,r:.05,p:24,s:5,vol:.8},s:['El pingüino perdido','La Nieve','mapa/4-nieve-noche.webp',55,.8],
 L:[[0,'¡Helados! ¡Muy fríos!',2],[1,'Tú tenías tres pequeños.'],[2,'¡El pingüino del iglú! Los saqué de allí uno a uno.'],[0,'¿Pingüino? Es la bufanda. Hace frío.',4],[0,'Pero tres hijos sí tengo. Toma, invita la casa.',1]],R:[[0,'Vainilla, fresa o sardina.',1],[0,'En invierno vendo igual. Me gusta el frío.',3]]},
rudo:{n:'Rudi',c:'#b8322e',w:470,wr:462,b:'eusebio',z:'parque',x:3560,y:1500,zona:'valle',alto:96,v:{f:128,o:'square',t:.96,r:.3,p:22,s:3,vol:1.2},s:['El Gamberro','La Nieve','mapa/4-nieve-noche.webp',25,1],
 L:[[0,'Mira y aprende.',2],[0,'¡Ay!',4],[1,'Siempre te come el mismo pino.'],[2,'¡El Gamberro! Bajabas la montaña en una tabla.'],[0,'¿Qué cuernos? Es un gorro.',1]],R:[[0,'Ese banco lo salto mañana.',1],[0,'La nariz es del frío. No es otra cosa.',3]]},
laika:{n:'El perro',c:'#7d8894',w:432,wr:540,hr:.62,b:'eusebio',z:'parque',x:2575,y:1915,zona:'plaza',alto:62,v:{f:380,o:'square',t:1.3,r:.35,p:60,s:6,vol:.7},s:['Laika','La Luna','mapa/6-espacio.webp',30,.72],
 L:[[0,'¡Guau!',1],[1,'Ese casco...'],[2,'¡Laika! La primera en pisar la Luna.'],[0,'Guau.',3],[1,'No hay casco. Es un perro de la calle.'],[0,'¡Guau, guau!',4]],R:[[0,'Guau.',2],[0,'¡Guau!',4]]},
alien:{n:'Ojales',c:'#5f7a4a',w:504,wr:514,b:'salitre',z:'puerto',x:1170,y:2345,zona:'muelle_oeste',alto:98,v:{f:70,o:'sine',t:.72,r:.5,p:38,s:2,vol:1.8},s:['El Alien','La Luna','mapa/6-espacio.webp',55,1],
 L:[[0,'Blub.',1],[1,'Un ojo solo. Y tentáculos.'],[2,'¡El Alien! Te quedaste en la Luna con los pulpos.'],[0,'Es una gafa de bucear, chaval.',3],[0,'Lo del pulpo sí. Se llama Berta.',2]],R:[[0,'Abajo no hay atascos.',1],[0,'¿Moco verde? Alga. Digo yo.',4]]},
mex:{n:'Don Siesto',c:'#b5542a',w:456,wr:524,b:'alba',z:'puerto',x:1800,y:1900,zona:'malecon_bajo',alto:96,v:{f:104,o:'triangle',t:.86,r:.5,p:44,s:2,vol:1.4},s:['El Bigotes','El Desierto','mapa/3-desierto.webp',45,1],
 L:[[0,'Zzz.',1],[1,'Ese ronquido.'],[2,'¡El Bigotes! Roncabas igual en el Desierto.'],[0,'No roncaba. Pensaba.',2],[0,'El bigote sí es el mismo. Lo cuido mucho.',4]],R:[[0,'Pican más si no miras.',3],[0,'Zzz.',1]]},
momia:{n:'Tomás',c:'#8d8466',w:502,wr:574,b:'alba',z:'puerto',x:2580,y:1420,zona:'plaza',alto:94,v:{f:146,o:'triangle',t:.98,r:.35,p:33,s:2,vol:1.2},s:['La Momia','El Desierto','mapa/3-desierto.webp',18,1],
 L:[[0,'No es lo que parece.',1],[1,'¿Una maldición de tres mil años?'],[2,'¡La Momia! Con esos mismos calzoncillos.'],[0,'Me caí por unas escaleras. Son dos vendas.',2]],R:[[0,'¿Me aprietas esta venda?',3],[0,'Tres semanas así. Y me pica la nariz.',4]]}};
const D=(()=>{try{return JSON.parse(localStorage.getItem('tkj_ecos'))||{}}catch(_){return{}}})(),guarda=()=>{try{localStorage.setItem('tkj_ecos',JSON.stringify(D))}catch(_){}},NT=Object.keys(E).length,van=()=>Object.keys(E).filter(k=>D[k]).length,turno={};
const alta=()=>{const C=window.CIUCHARLA;if(C&&!C.fichas['e-viejo'])for(const k in E){const e=E[k];C.fichas['e-'+k]={...e,x:e.w>540?52:57,g:['','','','']};C.fichas['r-'+k]={...e,w:e.wr,h:e.hr,x:e.wr>540?52:57,g:['','','','']}}return C};
/* aviso de arriba: cuantos llevas */
function chapa(){const d=document.createElement('div'),n=van();d.setAttribute('role','status');d.textContent=n<NT?'Recuerdo '+n+' de '+NT:'Los recuerdas a todos';d.style.cssText='position:fixed!important;z-index:8950;left:50%;top:calc(150px + env(safe-area-inset-top,0px));transform:translateX(-50%);padding:11px 20px;border-radius:22px;background:#fdf6e2;border:3px solid #3a2a1c;color:#3a2a1c;font:800 17px/1.1 Nunito,system-ui,sans-serif;box-shadow:0 5px 16px #000a;pointer-events:none;white-space:nowrap';document.body.appendChild(d);d.animate([{opacity:0,transform:'translateX(-50%) translateY(-12px)'},{opacity:1,transform:'translateX(-50%)',offset:.1},{opacity:1,transform:'translateX(-50%)',offset:.85},{opacity:0,transform:'translateX(-50%)'}],{duration:2600}).finished.then(()=>d.remove(),()=>d.remove())}
/* habla(k,{snd,moneda}) -> promesa: true si se ha visto */
async function habla(k,{snd,moneda}={}){const C=alta(),e=E[k];if(!C||!e)return false;const nuevo=!D[k],id={id:(nuevo?'e-':'r-')+k},s=e.s,su={r:'r-'+k,im:'ciudad/ecos/s-'+k+'.webp'+V+(k==='laika'?'b':''),fo:s[2],y:s[3],n:s[0],m:s[1],e:s[4]};
 let L=e.L;if(!nuevo){const i=turno[k]=((turno[k]===undefined?-1:turno[k])+1)%e.R.length;L=[e.R[i]]}
 const ok=await C({L:L.map(([q,t,p])=>q?['yo',t,0,q===2?su:null]:[id,t,p]),snd});if(!ok||!nuevo)return ok;
 D[k]=1;guarda();moneda&&moneda(10);snd&&snd.mone&&snd.mone();chapa();
 if(van()===NT)await C({L:[[{id:'r-'+k},'¿Qué miras?',1],['yo','Estáis todos aquí.'],['yo','No fue la fiebre.']],snd});return true}
window.CIUECOS={E,habla,van,D,hecho:k=>!!D[k],
 /* los de una zona, listos para la lista de personajes de hd.js */
 en:z=>Object.entries(E).filter(([,e])=>e.z===z&&e.x).map(([k,e])=>({id:'e-'+k,im:(D[k]?'r-':'e-')+k,eco:k,x:e.x,y:e.y,zona:e.zona,alto:e.alto,frases:e.R.map(r=>r[1])})),
 vec:n=>{const k=Object.keys(E).find(k=>E[k].vec===n);return k&&D[k]?n+2:n},deVec:n=>Object.keys(E).find(k=>E[k].vec===n||E[k].vec+2===n),pre:k=>{const C=alta();C&&C.pre((D[k]?'r-':'e-')+k)}}})();
