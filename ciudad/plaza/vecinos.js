/* Los vecinos de El Centro, de cerca: ficha, voz y charlas de cada uno. Los abre ciudad/plaza/plaza.js al tocar a un vecino; el dibujo lo hace ciudad/charlas.js.
   La clave es el numero de su dibujo en ciudad/vec/. t = charlas: van por turnos, una cada vez que le hablas. Linea = [quien 0 el / 1 tu, texto, pose 1 a 4].
   Imagenes: ciudad/charlas/v<n>.webp (4 poses en fila). b = fondo (ciudad/charlas/f-<b>.webp). */
(()=>{'use strict';
const P='plaza',N={
1:{n:'Fermín',c:'#5d6470',w:506,v:{f:176,o:'sawtooth',t:1.04,r:.1,p:19,s:3},t:[[[0,'Llego tarde.',1],[1,'¿A dónde?'],[0,'Eso ya lo miraré al llegar.',3]],[[0,'Bonito traje, ¿no?',2],[0,'Lo malo es que dentro voy yo.',4]]]},
2:{n:'Abel',c:'#8a6a48',w:464,v:{f:150,o:'triangle',t:1,r:.15,p:32,s:2.5,vol:1.2},t:[[[0,'Qué frío hace.',1],[0,'Y eso que soy de madera maciza.',3]],[[0,'Voy a por el pan.',2],[1,'Ya lo llevas en la mano.'],[0,'¡Anda! Pues ya vuelvo.',4]]]},
3:{n:'Don Ramiro',c:'#2f4676',w:554,x:51,v:{f:96,o:'sawtooth',t:.86,r:.4,p:30,s:1,vol:1.3},t:[[[0,'Tengo una reunión.',1],[0,'Es para decidir cuándo es la siguiente.',3]],[[0,'Yo, siempre en línea recta.',2],[1,'¿Y si hay un muro?'],[0,'Espero a que lo quiten. Llevo dos años.',4]]]},
4:{n:'Elio',c:'#8b7a58',w:494,v:{f:228,o:'triangle',t:1.1,r:0,p:32,s:3},t:[[[0,'Yo voy en diagonal.',1],[0,'Solo conozco media ciudad. La de mi color.',4]],[[0,'¿Llueve?',2],[1,'No.'],[0,'Mejor. El paraguas es de adorno.',3]]]},
5:{n:'Pau',c:'#5f8a6b',w:526,v:{f:246,o:'triangle',t:1.16,r:0,p:25,s:4},t:[[[0,'¡Eh! ¿Qué tal?',1],[0,'Yo, paso a paso. No sé ir de otra forma.',2]],[[0,'El otro día di dos pasos seguidos.',3],[1,'¿Y?'],[0,'Solo se puede una vez en la vida.',4]]]},
6:{n:'Toño',c:'#3f6a8c',w:442,v:{f:112,o:'square',t:.92,r:.3,p:28,s:2},t:[[[0,'Bonito barrio.',1],[0,'Aquí me conocen todos. Yo a ellos, no.',2]],[[0,'Un consejo: el taxista cobra las curvas.',4],[1,'Si las calles son rectas.'],[0,'Por eso no se hace rico.',3]]]},
7:{n:'Doña Regina',c:'#8c2f48',w:456,v:{f:262,o:'sine',t:1.14,r:0,p:32,s:3,vol:.75},t:[[[0,'Buenas tardes.',1],[0,'Yo voy donde quiero. Y siempre acabo aquí.',2]],[[0,'¿Ves a ese rey de ahí?',4],[1,'¿El que descansa?'],[0,'Un paso al día. Y luego dice que está ocupado.',3]]]},
8:{n:'Don Anselmo',c:'#6b7078',w:378,v:{f:84,o:'sawtooth',t:.84,r:.6,p:42,s:1.5,vol:1.4},t:[[[0,'Con calma, joven.',1],[0,'Un paso y descanso. Así llevo ochenta años.',2]],[[0,'Todos corren para protegerme.',3],[1,'¿De qué?'],[0,'Nadie me lo ha dicho nunca.',4]]]},
9:{n:'Cosme',c:'#a32b30',w:450,v:{f:128,o:'sawtooth',t:.94,r:.12,p:28,s:2.5,vol:1.2},t:[[[0,'Buenas tardes.',1],[0,'El hotel está lleno. De momento, de mí.',2]],[[0,'Esta llave abre todas las habitaciones.',3],[1,'¿Y la mía?'],[0,'¿Quién pregunta?',4]]]},
10:{n:'Leo',c:'#b83a3a',w:568,x:51,v:{f:232,o:'square',t:1.12,r:0,p:19,s:4,vol:.85},t:[[[0,'¡Paso, que se enfría!',1],[0,'HorsePizza. En veinte saltos o es gratis.',2]],[[0,'¿Pediste pizza?',2],[1,'No.'],[0,'Entonces esta es mía.',3]],[[0,'Hoy he repartido una boca abajo.',4],[0,'El chef busca a alguien con mejor pulso.',2]]]},
11:{n:'Paco',c:'#c87418',w:434,v:{f:98,o:'square',t:.9,r:.45,p:25,s:2,vol:1.2},t:[[[0,'Cuidado, obras.',1],[1,'¿Qué construís?'],[0,'Una valla. Para que no se vea la obra.',4]],[[0,'¿Has visto mi bocata?',2],[1,'Lo tienes detrás.'],[0,'¡Mi bocata!',3]]]},
12:{n:'Bernardo',c:'#2b2b34',w:444,v:{f:164,o:'sawtooth',t:1,r:.25,p:19,s:3},t:[[[0,'¡Compra! ¡Compra!',1],[0,'El peón ha subido. Dos casillas.',2]],[[0,'El alfil se hunde.',3],[1,'¿Y qué vas a hacer?'],[0,'Venderlo en diagonal.',4]]]},
13:{n:'Irene',c:'#94704a',w:372,v:{f:278,o:'sine',t:1.18,r:0,p:30,s:3.5,vol:.75},t:[[[0,'Hace fresco.',1],[1,'¿Vienes del cine?'],[0,'Han cambiado la cartelera. He llorado en todas.',2]],[[0,'La del tren me la sé de memoria.',3],[0,'Y siempre espero que se quede.',4]]]},
14:{n:'Don Julián',c:'#6f4a2c',w:412,v:{f:92,o:'triangle',t:.88,r:.5,p:36,s:1.5,vol:1.4},t:[[[0,'En mis tiempos este tablero era campo.',1],[0,'Y las casillas, de verdad.',2]],[[0,'Todos quieren ser rey.',3],[1,'¿Tú no lo eres?'],[0,'Los lunes no.',4]]]},
15:{n:'Iker',c:'#3c70a8',w:438,v:{f:252,o:'triangle',t:1.14,r:.1,p:25,s:3.5},t:[[[0,'Brrr.',1],[0,'La piedra coge el frío y no lo suelta.',3]],[[0,'Algún día coronaré.',2],[1,'¿Cuánto te queda?'],[0,'Una avenida, dos plazas y un semáforo.',4]]]},
16:{n:'Mateo',c:'#8a5a34',w:532,x:51,v:{f:136,o:'sawtooth',t:.96,r:.15,p:28,s:2,vol:1.2},t:[[[0,'¿Juegas al ajedrez?',1],[1,'Llevo toda la vida dentro.'],[0,'Ya. Eso lo cambia todo.',3]],[[0,'Lo tengo calculado. Mate en cuatro.',2],[1,'¿A quién?'],[0,'A mí. Es lo que no me cuadra.',4]]]},
17:{n:'Nube',c:'#7a7a3a',w:454,v:{f:218,o:'sine',t:1.08,r:0,p:36,s:4,vol:.8},t:[[[0,'Paz, hermano.',1],[0,'Todo fluye. Menos el tráfico.',2]],[[0,'He compuesto una canción.',3],[1,'¿De qué va?'],[0,'De esta flor. Es corta.',4]]]},
18:{n:'Dani',c:'#6b6b72',w:556,x:51,v:{f:172,o:'square',t:1,r:.15,p:23,s:3},t:[[[0,'Yo.',1],[0,'Esto es el Centro. Aquí pasa todo.',2]],[[0,'Hoy no ha pasado nada.',3],[1,'Acabo de llegar yo.'],[0,'¡Pues eso!',4]]]},
19:{n:'Rai',c:'#2f2f36',w:458,v:{f:122,o:'sawtooth',t:.94,r:.5,p:25,s:2.5,vol:1.2},t:[[[0,'¿Qué miras?',1],[1,'Los pinchos.'],[0,'Me los cose mi madre.',4]],[[0,'Buen salto.',2],[0,'Te haría un solo, pero vendí la guitarra.',3]]]},
20:{n:'Gaspar',c:'#33415f',w:474,v:{f:104,o:'triangle',t:.9,r:.25,p:32,s:1.5,vol:1.3},t:[[[0,'Una vez perdí contra una máquina.',1],[1,'¿Al ajedrez?'],[0,'A sacar un café.',3]],[[0,'Piensa antes de saltar.',2],[1,'Si pienso, no salto.'],[0,'Por eso ganas tú.',4]]]},
25:{n:'Evaristo',c:'#8a2234',w:590,x:51,b:'vera',v:{f:78,o:'square',t:.82,r:.35,p:28,s:.8,vol:1.4},t:[[[0,'Bienvenido al Cinema.',1],[0,'Por aquí, por favor.',2]],[[0,'La función va a empezar.',3],[1,'¿Está bien la película?'],[0,'Chsss.',4]]]}};
/* los que no pasean: Vera, en la taquilla del cine, y el chef de HorsePizza */
const M={vera:{n:'Vera',c:'#8a2234',w:530,x:51,b:'vera',v:{f:236,o:'triangle',t:1.12,r:.08,p:30,s:3,vol:.9}},
chef:{n:'Don Massimo',c:'#b5382e',w:522,b:'pizza',v:{f:114,o:'sawtooth',t:.98,r:.2,p:22,s:5,vol:1.2}}};
let ya=0;const alta=()=>{const C=window.CIUCHARLA;if(!C)return null;if(!ya){ya=1;const g=['','','',''];for(const k in N)C.fichas['v'+k]={x:58,g,b:P,...N[k]};for(const k in M)C.fichas[k]={x:58,g,...M[k]}}return C};
/* habla(n,snd): la charla que le toca al vecino n; promesa: true si se ha visto */
const turno={};
window.CIUVECINOS={N,M,tiene:n=>!!N[n],pre:n=>{const C=alta();C&&N[n]&&C.pre('v'+n)},
 habla(n,snd){const C=alta(),d=N[n];if(!C||!d)return Promise.resolve(false);const k=turno[n]=((turno[n]===undefined?-1:turno[n])+1)%d.t.length;return C({L:d.t[k].map(([q,t,p])=>[q?'yo':{id:'v'+n},t,p]),snd})},
 dice(id,L,snd){const C=alta();return C?C({L:L.map(([q,t,p])=>[q?'yo':{id},t,p]),snd}):Promise.resolve(false)}}})();
