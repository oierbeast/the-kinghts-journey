# HISTORIAL (hasta el 29-12-2026)

> Es el `CONTEXT.md` anterior, guardado entero. Sirve para el detalle; donde contradiga a `CONTEXT.md`, no vale. Los números de línea son viejos.

## 30-12-2026: lo que entró en `main`
- **La isla:** viaje en barca, mapa, La Playa (marea) y La Selva (reyes de piedra), con transición entre las dos; la habitación del apartamento.
- **Unión con `centro`:** 11 personajes del sueño, vecinos, cine, pizzería, metro y seis sitios y tiendas. Sin el león ni el caballo fantasma del Distrito.
- **Developer nuevo** (`dev/dev.js`).
- **Mapa de campaña:** saltos más rápidos y encadenables, estreno de nivel y de mundo lento, candado en todos los niveles visibles. Se probó acelerar y frenar el salto y a Oier no le gustó.
- **Completar un nivel:** de unos 7 s a unos 4 s; arreglados el caballo que tapaba el título, el «%» ilegible, el dorado de golpe en el cine y el velo al volver al mapa.
- **Dentro de los niveles:** salto de 0,42 a 0,30 s (Galaxia de 0,82 a 0,60; el cine se queda en 0,42 por la melodía) y se recuerda el toque en pleno salto.
- **Rey Viejo:** en simulación, un jugador cuidadoso ganaba el 43 % y ahora casi siempre; reglas al empezar.
- **Cine Clásico más fácil** (Oier: «durillos, sobre todo los últimos»): tableros nuevos en 26, 27 y 28, otra salida en el 25; también más suaves el 19 y el 20. Al cambiar un tablero del cine, cambiar también `TRO/TRH/TRC/TR27` (los trucos).
- **Cine mudo al llegar a la Película** (`cine/muda.js`, `mudaVer`): cuenta qué ha pasado; sale una vez, **ya dentro del mapa animado**, tras la presentación (`mudaUna`, `SET.muda`). Si se acaba el 28 sin la esfera, `finPide` lo explica, lleva al caballo con Dos Peones y deja una flecha. Poner la esfera en el proyector (`finMapa`) dura la mitad: 4 s.
- **Nivel 24**: la primera vez, cinemática (`nova/huida.js`, `huiVer`, `SET.hui`); la estrella huye 3 veces y espera arriba; con la supernova ya vista, el nivel va sin estrella.
- **Tras la Lava**: `guiaShow` manda a la corona del Rey Viejo y, con ella, al observatorio (cartel, el caballo va solo y flecha). El observatorio sigue cerrado sin corona.
- **Final de los pulpos**: no caben en la nave y echan a uno por la ventana (`luna/nave2.webp`).
- Quitadas las plantas borrosas de las esquinas del Jardín (`PXO` vacío; `mapa/capas-jardin.webp` ya no se usa).
- **Pingüinos e iglú en 2D**: `mapa/s-pingu.webp` (ahora 336×384 por dibujo), `mapa/s-iglu.webp` y `jefes/pinguinos.webp`; hojas en `editor/s/pinguinos/`, recorte con `recorta_pinguinos.py`.
- **Intro del Rey Viejo**: el rey y las torres quedan detrás de la barandilla (`inicio/ley-reja.webp`, capa con transparencia, `reja()` en `leyenda.js`); las torres empiezan con la espada en alto.
- **Los pulpos de la luna, en 2D**: `luna/pulpo.webp`, `rey.webp` y el platillo de `cosas.webp` ya no son 3D; tampoco Laika (más sencilla) ni los trastos del circo. Hojas en `editor/s/luna/`, recorte con `recorta_luna.py`.
- **El desmayo** (31-12-2026): escena nueva entre el final y la pregunta del sueño, para que no salga de repente. Developer: Escenas → «El desmayo».
- **Hora punta cambiado** (Oier: «no se entiende nada»): ya no se mueven las filas; se cogen tres cosas y se abre la puerta.
- **Niveles de la ciudad** (Oier: «mejor explicados, con el estilo del primer juego y más claro a dónde ir»): tarjeta de explicación, losas azules y fondo pintado en los puzles; papel, película, nenúfares, playa y selva guardan su dibujo. Hechos los tres que faltaban en El Parque: `flores`, `tiovivo` y `turno`. Guía nueva (`ciudad/guia.js`) en vez del cartelito. Los tableros y las soluciones no han cambiado.
- **El Faraón** (primero en el lago del Desierto; Oier lo quiso en el lago helado de la Nieve, rompiendo el hielo), las 8 caras nuevas del Principal, el Principal como único en escenas, jefes y ciudad, la tienda bloqueada y la música de los niveles de 0,1 a 0,3.

## 0. LEE ESTO PRIMERO: fusión de la leyenda y el sueño (29-12-2026, noche)
Dos chats trabajan a la vez. Este bloque lo escribe el chat de la **historia** (leyenda y sueño) para el chat de la **ciudad**.

> **Desde el 29-12-2026, `main` ya lleva todo** (ciudad, leyenda y sueño). Lo que había antes está en la rama `main-antiguo`.
>
> **FUSIONADO el 29-12-2026 en la rama `ciudad-v2`** (la ciudad de la copia `-prueba` + `leyenda-y-sueno`), sin choques: `index.html` conserva todos los cambios de los dos lados. Probado en Chrome simulando 390×844 y 1280×800: leyenda → Jardín, luna, sueño → despertar → El Centro y las siete pantallas de la ciudad con su música; no en móvil real. Quien siga trabajando debe partir de esta rama, no de la carpeta suelta. `UNION.md` ya está cumplido y queda como referencia.
> **Puzles, comprobados en la fusión:** se abren y se ganan los seis de la ciudad (`punta`, `jaque`, `sello`, `mesas`, `espejo`, `faro`) y dos chapas de El Parque (`nenufares`, `perro`). **Faltan por dibujar** `flores`, `tiovivo` y `turno`: hoy la chapa no abre nada, así que en El Parque no se pasa de la 2. Los seis de la ciudad aún no están enganchados a la historia (FASE 5).

### Reparto
- **Historia:** `inicio/leyenda.js`, `inicio/ley-*.webp`, `audio/leyenda.mp3`, `cine/sueno.js` y sus enganches en `index.html`.
- **Ciudad:** todo `ciudad/` y `editor/`. El chat de la historia no ha cambiado ningún archivo de esas carpetas.

### Lo que se ha hecho (Oier dio el visto bueno y está en el artifact)
1. **La leyenda** (27,4 s): primera vez que se pulsa Campaña en una partida nueva (`SET.ley`). El Rey Viejo dice su secreto y muere; la sombra de un caballo persigue la corona sobre el mapa. Al acabar sale la introducción del Jardín y el jugador toca el nivel 1. Letra Almendra incrustada en `leyenda.js`. Se adapta a pantalla ancha.
2. **¿Seguir soñando o despertar?** (`cine/sueno.js`): sale tras los créditos la primera vez, al tocar la luna del Jardín (`#lunaB`, solo con `SET.fin`) y en Developer > «Sueño». Al despertar se abren los párpados sobre El Centro.
3. «Reiniciar a 0» también borra `SET.ley`, `SET.desp` y `SET.cre`.

### Cambios en `index.html` (búscalos por nombre, no por número de línea)
- Nuevo: `leyCarga`, `leyenda()` (justo antes de `startMode`); `sueCarga`, `suenoVer()`, `sueLuna()` (justo antes de `ciuGran`); CSS `#lunaB`; botón `lvSue`.
- Tocado: `startMode` (una línea al principio), `mapBase` (última línea: `sueLuna(g)`), la llamada a `creditos(...)` del final, y el `onclick` de `lvReset`.
- **No uses el nombre `lunaMap` para nada nuevo:** ya existe y es el nivel de Laika.

### Cómo fusionar
Todo está en la rama `leyenda-y-sueno`, que sale de `0d9d29c` (`main`) y ya lleva dentro El Centro y El Puerto de ese commit.
1. Guarda y haz commit de lo tuyo en tu rama. No trabajes con cambios sueltos.
2. `git fetch origin` y `git merge origin/leyenda-y-sueno`. En un clon con `--depth`, antes `git fetch --unshallow`.
3. Solo puede chocar `index.html` (cerca de `ciugCarga`/`ciuGran`) y este archivo. **Quédate con los dos lados:** tu carga de la ciudad y el bloque «El sueño». No elijas un `index.html` entero y no lo abras en un editor que reformatee: tiene líneas de 1,9 MB.
4. Comprueba que no falta nada: `grep -c "function leyenda()\|function suenoVer(\|function sueLuna(\|function lunaMap(\|function ciuGran(" index.html` tiene que dar 5.
5. Prueba con Live Server, en ventana de incógnito: Campaña > leyenda > Jardín > nivel 1; Developer > «Sueño» > Despertar > El Centro; y tus zonas.
6. A `main` solo cuando Oier diga «Ya», «vale» o similar.

### Lo que `sueno.js` espera de la ciudad (si lo cambias, avisa o ajústalo)
- `ciugCarga()` devuelve una promesa, y `ciuGran(null, cb, 'centro')` abre El Centro y llama a `cb` cuando ya se ve. `window.CIMAP` existe mientras la ciudad está abierta.
- Si a los 16 s no se ha abierto, se cancela y se vuelve al mapa.

### Dormir y despertar (decidido por Oier el 29-12-2026, 20:23; sustituye a lo anterior)
**Orden del juego:** ganar la última partida → «The End» → ¿seguir soñando o despertar? → **traveling y tu cama** → la historia de la ciudad → zarpar en el barco de Salitre → **créditos** → La Ciudad.

HECHO:
- La pregunta sale al acabar el final, una sola vez (`SET.prg`), sin créditos delante. Los ojos se cierran **sobre «The End»**: esa primera vez no se quema la película ni caen el caballo y la tele (`ojos` en `finEscena` y en `cine/final.js`); el Jardín se prepara debajo, ya en negro. Cerrar y abrir los ojos dura algo más de 1 s (Oier lo quiere rápido). La luna del Jardín la repite.
- **Los ojos:** se cierran sobre el mapa antes de la pregunta. «Seguir soñando» los abre otra vez en el mapa; «Despertar» los abre en tu cama (`ojos`/`parpado` en `cine/sueno.js`). `window.CIUDES` es una promesa que se cumple cuando se abren.
- **Primer despertar (`st` 0):** ojos abiertos en la cama → despertador → traveling (`CIUINTRO`) → negro → El Distrito de día, y la historia pasa a 1. Ya no salen ahí la escena `calle` ni la grúa de la riada; `calle` sigue en `escenas.js`, sin usar. Con `st` mayor: ojos, cuarto y a la calle.
- La historia solo empieza si has despertado (`SET.desp`). Entrar en El Distrito por la alcantarilla o por Developer > «Ciudad» ya no la arranca: se ve de noche y sin traveling.
- Créditos: `o.creditos()` en `ciuGran`, lo llama `puerto.js` tras la escena `zarpar`. El botón de Ajustes y el de Developer siguen igual.
- Developer > **«Pasar todo y ver el final»** (`lvPas`): niveles 1-28 pasados de verdad, historia a 0 y a la escena final. «Reiniciar a 0» borra también la historia y El Parque.

HECHO en la rama `fase-5` (FASE 5A · La cama):
- **La cama** (`ciudad/escenas/cama.js`, `CIUCAMA`): despierto, al tocar tu portal sale tu cuarto con la cama vacía, «Dormir» y «Salir». Al dormir se cierran los ojos y se abren en el Jardín (`o.dormir` en `ciuGran`; `SET.desp=0`). En el paso 5 no hay cama: sigue la escena de siempre. La almohada vacía se saca de `cuarto-3.webp`, sin archivos nuevos.
- **Salir de La Ciudad despierto** (`ciuQueda`): «Solo se vuelve durmiendo», con «Seguir en la ciudad» y «Menú principal», para no quedarse sin ajustes ni Arcade. En Developer hay además «Mapa».
- **Taxis:** despierto, los cuatro destinos salen con candado y responden «Eso no está en el plano, amigo».
- **Campaña** despierto abre La Ciudad (`ciuSigue`); si la historia no había empezado, El Distrito.
- El aviso dice: «cuando despiertes, solo volverás aquí si te duermes.»

### Sin probar
- Móvil real: fluidez del mapa alejándose (final de la leyenda) y de los párpados sobre El Centro.
- El sonido solo se ha medido, no escuchado.

## 1. Proyecto
- Juego móvil del recorrido del caballo: campaña por mundos, Arcade, Contrarreloj, Jaque al Rey, jefes, skins y una ciudad con taxis y tienda.
- Stack: HTML + JS sin frameworks ni build. three.js r128 por CDN para tableros y escenas 3D; canvas 2D para mapas y ciudad. Progreso en `localStorage` (`tkj_set`, `tkj_best`).
- `index.html` (5,9 MB, con líneas de hasta 1,9 MB) lleva menús, niveles y mapa de campaña. Cada escena extra es un `.js` que se carga al entrar en ella.
- Repo: `oierbeast/the-kinghts-journey`, rama `main`. Juego en línea: https://claude.ai/artifact/DQYS1zdWVTkYLCJcQ7MbuT (versión `1798570123-82c9`: tiene la leyenda y el sueño, pero NO los cambios de El Centro y El Puerto del punto 3). Desde otra cuenta no se puede editar ese artifact: trabaja en el repo.

## 2. Hecho (probado en móvil y ordenador simulados, no en un móvil real)
- Niveles: `index.html` línea 3562 (`LEVELS`). Skins: línea 1359. Lista de niveles: línea 5109. Carga de la ciudad: líneas 4129-4159.
- Leyenda `inicio/leyenda.js` · sueño `cine/sueno.js` (ver punto 0).
- Los números de línea de abajo son aproximados: han subido unas pocas líneas desde la leyenda.
- Inicio animado `inicio/` · Rey Viejo `jefes/` · observatorio `obs/` · luna `luna/` · supernova `nova/` · película y bandidos `cine/` · Sabana y Rey León `sabana/`.
- Ciudad: mapa general `ciudad/mapa.js` + `edificios.js`; niveles con coches `ciudad/ciudad.js`; tienda `ciudad/tienda.js`.
- El Centro nuevo: `ciudad/plaza/plaza.js` (GENERADO, no editar a mano) y sus `.webp`. Cine, pizzería, tienda, taxis, tren, monedas, 4 niveles y alcantarilla.
- Editor del Centro: `editor/` (`editor.js`, `fachadas.js`, `feria.js`, `disenos.js`). El Centro del juego es el plano H.

## 3. Dónde nos quedamos
- Último cambio (29-12-2026), todo en El Centro:
  - Tiles nuevos de Gemini en `editor/s/*-2.webp` (asfalto, franja y adoquín, plaza, bordillo). Los viejos siguen en `editor/s/`: para volver a uno, quítalo de `NUE` en `editor/editor.js` y regenera. La acera también es nueva (`acera-2.webp`): losas grandes hechas a partir de `Gemini_Generated_Image_80f6694433d20fbb.jpeg`, con juntas suavizadas y brillo igualado a la antigua. Con ella se quitan los parches de media losa, y las grietas son más finas y tenues. Los JPEG originales de Gemini están en `editor/s/`.
  - Bordillo con cara más oscura hacia abajo y sombra de contacto suave en el asfalto (`celda0` en `editor/editor.js`). La altura (`BO=.21`) no cambia: taxis y vecinos dependen de ella.
  - Cámara un 35 % más cerca al entrar (`zBase`) y su centro limitado a la zona iluminada (`lim`), en `motor.js`.
  - Palomas que echan a volar al acercarse el caballo y hojas que caen de los árboles (`aire`, `BAN` en `motor.js`).
- `fondo.webp` se exporta ahora a escala 1.0 (5350×3360, unos 72 MB en memoria): falta probar en móvil que carga y va fluido. Se regeneró solo el fondo, sin reescribir `casas.webp`, `delante.webp`, `c/`, `plaza.json` ni `plaza.js`.
- De cerca, el juego usa trozos a escala 1.7 (`ciudad/plaza/hd/`, 90 archivos, 3,3 MB) de suelo, casas y tejados; carga solo los visibles (`capaHD` en `motor.js`). Para regenerarlos: `editor/herramientas/exporta_hd.py` y después `monta.py` (en Windows, `python -X utf8`). Hay que rehacerlos siempre que cambien el suelo o los edificios, o de cerca se verá lo antiguo. Probado en Chrome simulando pantalla densa, no en móvil real.
- Límite que queda: los tiles del suelo tienen 240×120 por casilla (1,24 píxeles por unidad); para más detalle en los ladrillos habría que hacerlos al doble y ampliar `tex()` en `editor.js`.
- Toca ahora: que Oier la pruebe en su móvil y diga qué cambiar. Falta ver fluidez, tacto y sonido reales.
- Se perdió respecto al Centro viejo: acomodador y metro. Ideas sin empezar: zonas Parque y Puerto.
- Para cambiar la plaza: lógica en `editor/herramientas/motor.js` y luego `python3 editor/herramientas/monta.py`. Si cambia el plano o los edificios, antes `exporta.py` (instrucciones en su primera línea). Prueba: `prueba.py`.

- **El Puerto** (mapa nuevo pintado, 29-12-2026, sin vale todavía): `ciudad/puerto/` = `puerto.js` (a mano), `puerto-00/01/10/11.webp`, `foreground.webp` y `puerto-nav.json` (copias de `editor/s/puerto-hd/`; el json manda: zonas, conectores, obstáculos y oclusores). Si cambia una imagen o el json, subir `V` en `puerto.js` y `?v=` en `index.html` (línea 4129).
  - A* de 12 px por (zona, casilla), escaleras un 25 % más lentas, oclusión por personaje. Sin placas de niveles: faltan los niveles.
  - Ya no se usan `ciudad/puerto/fondo.webp`, `ciudad/puerto/o/` ni `editor/herramientas/puerto.py` (plano viejo; no se han borrado, pero conviene para el límite de 512 archivos).
  - La intro (del faro al caballo) solo sale si no está `SET.cgp`: quien ya entró al Puerto viejo no la verá.
  - Probado en Chrome simulando 390×844 y 1440×860. No en móvil real.

## 4. Entorno y accesos
- Puedes usar la carpeta `Descargas` de Oier si necesitas un recurso (`Gemini_Generated_Image_*`, `.mp3`, subcarpeta `EXTRA`). Busca por nombre y no abras documentos personales.
- Hay conversaciones de apoyo en su Gemini (imágenes y canciones). Consúltalas si tienes acceso por navegador o MCP; si no, pídeselo a Oier. Nunca pidas contraseñas.

## 5. Reglas
- NO leas todo el repo: abre solo los archivos de arriba que toquen. En `index.html`, `grep -n` con `cut -c1-200` y rangos cortos; nada de regex sobre el archivo entero (se cuelga).
- Español, directo y corto. Cambia solo lo pedido, en una copia de prueba, enséñalo y no lo metas en el juego ni en GitHub hasta que Oier diga «Ya», «vale» o similar. Di qué no has probado.
- Descartado, no repetir: fondos en espejo, modo Pixel Art, modo 8×16, skins dibujadas genéricas, Centro grande con calles en cruz, cruzar la carretera a caballo, edificios todos iguales o todos muy apagados, botones «Entrar/Volver» en el mapa.
- El artifact admite 512 archivos y está LLENO (512). Es un límite solo del artifact: en VS Code y en GitHub no existe. Para llevar allí la ciudad nueva hay que juntar dibujos en hojas o borrar los que no se usen.

## Pendiente / Próxima sesión
(Escrito el 29-12-2026. Ejecutar los prompts de uno en uno, en orden, y parar tras cada uno hasta que Oier lo vea.)

### Regla de arranque
- (Terminado) El Centro no se tocaba mientras se implementaba El Puerto: ni `ciudad/plaza/`, ni `ciudad/centro/`, ni `editor/editor.js`, `fachadas.js`, `feria.js`, `disenos.js`, ni `editor/herramientas/`.
- Trabajar en una copia de la carpeta (`...-prueba`). Al juego y a GitHub solo con «Ya», «vale» o similar. Decir qué no se ha probado.

## El Puerto

### Lo que ya existe
- Mapa limpio: `ciudad/puerto/puerto-00/01/10/11.webp` (4716×2652) y `foreground.webp`.
- Plano técnico: `ciudad/puerto/puerto-nav.json` (manda). No hay plano cenital a 90°; la referencia visual anotada es `editor/s/puerto-hd/puerto-zonas.jpg`.
- Motor: `ciudad/puerto/puerto.js` (A*, 20 vecinos al azar, bocadillos, oclusión, `CIMAP.dbg` en consola). Sin niveles todavía. Sin vale todavía.
- Ojo: `editor/s/puerto-hd/puerto-nav.json` es el original; no volver a copiarlo encima del de `ciudad/puerto/` después de añadir personajes.

### Cotas, conectores y oclusión
- Cotas: 5 ciudad · 4 rellano_alto · 3 rellano_oeste/este · 2 plaza, arco, malecon_este, patio_grua, puente, faro · 1 malecon_bajo, muelle_este, rellano_faro · 0 grada, muelle_oeste, muelle_central, embarcadero_faro.
- `E1`–`E11`: escaleras en dos sentidos; única forma de cambiar de cota.
- `INICIO` = `spawn` (ciudad 1250,770) · `SALIDA` = `salida` (ciudad 50,1035, radio 60).
- `P1_paso_cadena` y `P2_paso_muelle_este` son PASOS, no puntos de control. No renombrar.
- Oclusión: `foreground.webp` + `oclusores` (línea `base` y `zonas`). Todo personaje se dibuja con `personaje()` para que se tape igual que el caballo.

### Diseño
- Sin blanco puro (usar marfil #F0E8D2). Sin marcas de depuración en el juego. Nada de skins dibujadas genéricas.
- Nada tapa al caballo ni corta una escalera o un paso. Las luces no queman la escena.

### Reparto cerrado (x,y = pies, en píxeles del mapa)
| id | Quién | Zona (cota) | x,y | Aspecto |
|---|---|---|---|---|
| pirata | Capitán Salitre, lobo de mar | muelle_oeste (0) | 872,2528 | caballo de ajedrez de madera gastada, parche, tricornio, bufanda a rayas |
| dama | Dama Alba, prometida | plaza (2) | 2280,1405 | dama de marfil, chal azul apagado, farolillo apagado |
| torre | Teo, la Torre, guardián del faro | faro (2) | 4238,1960 | torre de piedra clara, capote de farero, ventanita encendida |
| gato | Gato del puerto | decorativo | salida en 1760,1360 | guía silencioso, sin colisión |

- Llave del pirata: patio_grua (2), 1070,1470, entre las cajas de la grúa.
- Gato (opción A, la recomendada): salta entre desniveles, espera cerca del objetivo y su primer recorrido termina en la llave.
- Secundarios opcionales, sin recado y fuera de estos prompts: Aurora, farolera (ciudad 1420,728); Bruno, gruista (patio_grua 930,1480); Rosa, castañas (malecon_bajo 1420,1890). Ambiente: barcos con balanceo de 2-3 px (hay que recortarlos del mapa), carga de la grúa, oleaje en la dársena, halo del faro cada 6 s.

### Frases y estados (guardar en `localStorage` `tkj_puerto`, con try/catch)
- `carta`: `sin` → `llevando` → `respondido` → `cerrado`. `llave`: `false` → `true`. `entregada`: `false` → `true`.
- Dama · sin: «Dijo que volvía antes de la marea. No dijo cuál.» y después «¿Le llevas esta carta?» (pasa a `llevando`) · llevando: «El puente es curvo. Tú puedes.» · respondido: «¿Que encienda el farolillo? Por fin un plan.» (se enciende; pasa a `cerrado`) · cerrado: «Si parpadea dos veces, es que cena aquí.»
- Torre · sin: «Las torres andamos en línea recta, y ese puente es curvo.» · llevando: «¿De Alba? Dile que encienda su farolillo. Yo contesto con el faro.» (pasa a `respondido`) · respondido: «Aún no veo su farolillo.» · cerrado: un destello y «Dos destellos: voy en cuanto pongan el puente recto.»
- Pirata · sin llave: «La isla no se mueve. Yo tampoco, hasta que aparezca esa llave.» · con llave: «¡Mi llave! Cuando sople bueno, te guardo sitio.» (`entregada`) · después: «La isla sigue ahí. Paciencia, grumete.»
- La isla es una zona futura: no construirla.

### Prompts 1-4: HECHOS (29-12-2026)
- Personajes, recados, llave, gato, avisos «!» y transparencia ya están en el juego local. No repetirlos. Falta el modo `?debug=1`.

### Fuera de estos prompts (preguntar antes)
- El Centro con cotas 0/1/2 y E1–E6: solo diseño (`editor/s/centro-plano/`), sin aprobar; falta decidir si E2 se queda. Cuando se retome: concepto → plano → implementación, con visto bueno en cada paso.
- El Puerto en 3D: falta saber si la cámara gira o queda fija con poco movimiento.
- Niveles de El Puerto.
- 4.ª zona (solo concepto): **Distrito Financiero / Torre**, con exterior e interior.
  - Exterior: plaza de rascacielos con desniveles (escalinatas, pasarelas), marquesinas como oclusores y una entrada clara a la torre.
  - Interior (mapa aparte): vestíbulo o ático ejecutivo de noche, donde espera el **Hermano de la Ciudad**, contrapunto urbano de nuestro caballo de mármol (propuesta: pizarra azul grisácea con vetas de latón). Sin blanco puro.
  - Archivos previstos: `ciudad/finanzas/` = `finanzas.js`, `finanzas-nav.json`, trozos del mapa y `foreground.webp`; `interior/` con su fondo, `foreground.webp` y `nav.json`; `pers/hermano.webp`.
  - Enlace: solo el exterior entra en el selector (`ZN`, línea 13 de `ciudad/mapa.js`; carga en `index.html` 4129 y 4137). La puerta/ascensor es un conector `PUERTA` que cambia de mapa dentro de `finanzas.js`, con fundido, y devuelve a la misma puerta.
  - Reto: uno corto y opcional al conocer al Hermano, repetible y sin bloquear la salida.
  - Antes de empezar: hay unos 11 archivos nuevos (más 4 de El Puerto) y solo quedan 12 libres en el artifact. Pedir permiso para borrar lo viejo de `ciudad/puerto/` (`fondo.webp`, `o/`).

## Hecho el 29-12-2026 de madrugada (en la carpeta local; NO en GitHub hasta que Oier lo diga)
- **Motor común** de los mapas pintados: `ciudad/hd.js` (`CIUHD(C,o)`). Lo propio de cada zona: `ciudad/puerto/puerto.js` y `ciudad/distrito/distrito.js`. Si cambia una imagen o json, subir su `v` y el `?v=` de `index.html` (línea 4129).
- **El Distrito = zona APARTE** (carpeta `ciudad/distrito/`, clave `distrito`, `CIUDISTRITO`), con el mapa tipo Nueva York aprobado por Oier: casa (puerta verde) a la izquierda, oficina (torre) a la derecha, vía elevada con estación, plaza hundida con metro. **El Centro (`ciudad/plaza/`) NO se toca**, salvo la película de abajo. Cotas 0 plaza, 1 calle, 2 terraza y plaza norte, 3 bajo la estación y porche de la oficina, 4 andenes; escaleras `E1`-`E11`, pasos de cebra `X1`-`X4` y paso inferior `P1` bajo la vía. Fuentes y scripts en `editor/s/distrito/` (`datos.py` zonas, `oclu.py` transparencia, `nav.py` genera todo).
- **Película en el cine de El Centro**: `peli()` en `ciudad/plaza/plaza.js` y en `editor/herramientas/motor.js`; solo sale en el paso 2 de la historia. El resto del cine, igual.
- `ciudad/centrohd/` es el mapa anterior del Distrito, guardado y sin usar.
- **Personajes** `ciudad/pers/`; **escenas** `ciudad/escenas/escenas.js`: cuarto1-3, calle (FPV), oficina (se juega), pelicula, zarpar.
- **Historia jugable** (`CIUH.st`, en `localStorage` `tkj_ciudad`): 0 picado + cuarto + calle + grúa · 1 oficina · 2 cine de El Centro (se va en metro) · 3 tres recuerdos (vapor, viejo, cartel) · 4 Hermano · 5 casa · 6 Puerto por el metro: Alba y Teo · 7 llave y Salitre · 8 zarpar. Corre con el juego terminado (`SET.fin`), en modo Developer o con `?historia`. Repetirla: `CIUH.borra()` en la consola y volver a entrar.
- En El Distrito y El Puerto solo se lleva el traje; en El Centro, tu skin de siempre. La tienda vende igual; lo comprado se usa fuera.
- Decidido por Claude para poder seguir, revisable: Salitre es de fiar (de momento) y la isla acaba en «Continuará».
- Fuentes: `editor/s/centro-hd/`, `editor/s/personajes/`, `editor/s/escenas/`, `editor/s/parque/` (mapa de El Parque guardado, sin alturas ni código).
- Probado en Chrome simulando 390×844 y 1280×800: la historia entera, sin errores. **Sin probar en móvil real** (fluidez, tacto, sonido).
- Falta: El Parque jugable, interior de la torre, barcos y oleaje en movimiento, reto con el Hermano, niveles de El Puerto, la isla, El Puerto en 3D.

## Historia v2: «El mapa de los saltos» (aprobada por Oier, 29-12-2026)
Sustituye al borrador de más abajo, que se conserva como referencia.

**Por qué hay que pasar por todas las zonas.** Hace veinte años Salitre encontró el mapa de la isla de la corona. Para que nadie fuera solo, lo rompió en cinco trozos y los repartió. El mapa está escrito en saltos de L, así que nadie supo leerlo y cada uno acabó usando su trozo para otra cosa. Tú lees las L sin querer. En el borde de cada trozo está dibujado el sitio donde se guarda el siguiente.

| `st` | Zona (luz) | Qué pasa | Puzle | Trozo |
|---|---|---|---|---|
| 0 | Distrito (**día**) | Al despertar del sueño (ver punto 0, «Dormir y despertar»): intro desde el cielo hasta tu ventana. Despertador, traje, riada de oficinistas grises. | **Hora punta** | - |
| 1 | Oficina (**día**) | Vestíbulo, torno, ascensor (solo Entrada y Piso 27), tu mesa. El 27-B está impreso en papel reciclado: por detrás hay un trozo de mapa. El Primo: «¿Otra vez con lo del viaje? Si estuviste tres semanas con fiebre.» | **Formulario 27-B** | 1, dibuja un cine |
| 2 | El Centro (noche) | Vera lo usa de marcapáginas. Ves la película: el caballo de la pantalla eres tú. «Esa película tiene cien años, cielo.» | **Jaque al Rey** | 2, dibuja un tiovivo |
| 3 | El Parque (noche) | Eusebio juega al ajedrez junto al quiosco y calza la mesa con el trozo: «Si me ganas, te llevas la mesa coja.» | **Mesas de Eusebio** | 3, dibuja una torre |
| 4 | Torre, ático (noche) | El Hermano tiene el trozo **enmarcado**. Giro: él también soñó con irse. «Yo también lo encontré. Yo no fui.» | **El espejo** | 4, dibuja un faro |
| 5 | Casa (noche) | Tu cuarto con los cuatro trozos en la pared. Falta uno. No duermes. | - | - |
| 6 | El Puerto (noche) | La carta de Alba y Teo (ya hecha). Teo usaba el trozo para tapar una rendija del faro. | **El haz del faro** | 5, dibuja una barca |
| 7 | El Puerto | Los cinco trozos forman el tablero de la isla. Salitre: «Veinte años. Y vas tú y lo lees andando.» Llave y trato, como ahora. | - | mapa entero |
| 8 | Zarpar | La ciudad se apaga detrás, la Estatua y el faro te despiden. Continuará en la isla. | - | - |

- **Tema:** la ciudad te enseña a avanzar casilla a casilla, en línea recta. Tú andas en L. Cada puzle es un poco menos gris que el anterior.
- **La duda** se mantiene: cada trozo tiene explicación normal (papel reciclado, marcapáginas, calzo, cuadro, tapón), así que nadie te cree hasta que los juntas.
- **Los recuerdos** (vapor, viejo «¡Bu!», plano del metro) dejan de ser un paso obligatorio: quedan como detalles opcionales del Distrito.
- **El traje** se va deshaciendo (pendiente de dibujo): corbata floja al salir del cine, sin chaqueta al zarpar.
- Quien ya tenga un `tkj_ciudad` guardado con la historia vieja debe seguir pudiendo entrar: añadir `v:2` y, si falta, empezar la nueva desde 0 sin tocar nada más.

## Puzles de la ciudad (diseño; soluciones comprobadas por ordenador)
Ninguno es de rellenar figuras. Todos: solo te mueves en L; se tocan las casillas; botón Reintentar; sin límite de tiempo; tres niveles por zona como mucho (fácil, medio, difícil) y **solo el fácil es obligatorio** para la historia. Casillas como (columna, fila) desde arriba a la izquierda, empezando en 0. Las soluciones son para las pruebas, no para enseñarlas.

1. **Hora punta (Distrito).** Tablero 6×7. Sales de (2,6) y llegas a la puerta de la oficina, (2,0) o (3,0). En las filas 1 a 5 hay oficinistas: **por cada salto tuyo, cada fila avanza una casilla** en su dirección (al salir por un lado entra por el otro). No puedes caer donde vaya a haber uno. Enseñar con una flecha hacia dónde va cada fila.
   - Fácil, 4 saltos: f1 ← [0,2,3], f2 ← [0,3], f3 → [2,4,5], f4 → [0,2,4], f5 ← [0,1,2]. Solución (2,6)(4,5)(5,3)(4,1)(2,0).
   - Medio, 6 saltos: f1 → [0,1,2], f2 ← [0,3,5], f3 → [0,4,5], f4 → [0,2,5], f5 ← [3,4,5].
   - Difícil, 8 saltos: f1 → [4,5], f2 ← [1,2,4], f3 ← [1,2,3], f4 ← [0,2,4], f5 → [0,3].
2. **Formulario 27-B (Oficina).** Hoja de 5×5 con números. Sella 6 casillas en L, sin repetir, empezando en la de arriba a la izquierda, y que **sumen 27**. Filas: `2 2 5 7 3` / `3 1 1 3 1` / `7 1 0 5 2` / `4 8 3 2 7` / `2 3 1 7 6`. Solución única: (0,0)(2,1)(1,3)(3,4)(4,2)(3,0). Reutiliza la escena `oficina` (sellos, Primo).
3. **Jaque al Rey (El Centro, al acabar la película).** Tablero de ajedrez de verdad. **Solo mueves tu caballo** y no puedes caer en casillas atacadas por las negras. Ganas al dar jaque mate (mate ahogado). Posición en FEN sin tu caballo:
   - Fácil, 4 saltos: `6rk/6pp/8/8/8/8/8/K7`, sales de a2: a2 c1 d3 e5 f7.
   - Medio, 6 saltos: `6rk/6pp/8/8/7r/8/7b/K7`, sales de a2: a2 c1 b3 d2 f3 g5 f7.
   - Difícil, 8 saltos: `b1r3rk/3b2pp/8/8/8/8/8/K7`, sales de b1: b1 d2 f1 e3 d1 b2 d3 e5 f7.
4. **Mesas de Eusebio (El Parque).** Mates clásicos con ayuda, el rival responde solo:
   - Mate en 1: `6rk/6pp/8/6N1/8/8/8/6K1`, Cf7. Mate en 1: `kr6/pp6/8/1N6/8/8/8/6K1`, Cc7.
   - Mate en 2: `5r1k/6pp/7N/8/2Q5/8/8/6K1`, 1.Dg8+ Txg8 2.Cf7. Única primera jugada que gana.
5. **El espejo (ático del Hermano).** Tablero 7×6. Tú sales de (0,5) y el Hermano de (6,5). Si saltas (a,b), **él salta (-a,b)**; si no puede (muro o borde), se queda quieto. No podéis coincidir en una casilla. Hay que caer **a la vez**: tú en (4,0) y él en (2,0).
   - Fácil, 5 saltos: muros (0,4)(1,5)(4,1)(4,2)(6,4). Solución (1,3)(2,5)(4,4)(5,2)(4,0).
   - Medio, 7 saltos: muros (1,3)(3,4)(4,4)(6,0)(6,3).
   - Difícil, 9 saltos: muros (0,4)(1,4)(3,2)(4,1)(4,4)(4,5)(5,5).
6. **El haz del faro (El Puerto).** Tablero 6×6 partido en cuatro cuadrantes de 3×3. El haz empieza en el de arriba a la izquierda y **gira un cuarto por salto** (arriba-izquierda, arriba-derecha, abajo-derecha, abajo-izquierda). Si al caer te ilumina, vuelta a empezar. Coge la llave en (4,0) y llega a la barca en (5,4); sales de (0,5).
   - Fácil, 8 saltos: agua en (2,3)(2,5)(4,2)(4,4)(5,0)(5,5). Solución (0,5)(1,3)(2,1)(4,0)(5,2)(3,3)(1,4)(3,5)(5,4).
   - Medio, 12 saltos: agua en (0,3)(1,1)(2,0)(2,1)(2,3)(2,5)(3,3)(3,5)(4,3)(5,1).
   - Difícil, 16 saltos: agua en (0,4)(1,1)(2,1)(2,3)(3,2)(3,3)(3,5)(4,1)(5,0)(5,5).

## Material listo, sin meter en el juego (29-12-2026)
- `editor/s/parque/`: El Parque en HD, con alturas y transparencia hechas (`salida/` se copia tal cual a `ciudad/parque/`). 100 % recorrible y oclusión mirada en 40 puntos.
- `editor/s/oficina/`: `oficina-entrada.jpg`, `oficina-piso.jpg` (2720×1530, **sin alturas todavía**), `oficina-vistas-dia.jpg` y `oficina-vistas-noche.jpg`.
- `editor/s/intro/`: `intro-ciudad-completa.jpg` (2688×4234; el mapa del Distrito empieza en y=1815, a escala 0,5498) y `distrito-de-dia.jpg` (encaja con el mapa de noche: vale el mismo json).
- `editor/s/musica/`: `ciudad-noche.mp3`, `oficina.mp3`, `puerto.mp3` (Gemini). Faltan la tira de la intro de día y el visto bueno de Oier a las canciones.
- `editor/herramientas/mapa_hd.py`: genera trozos, json, transparencia e imágenes de control de cualquier mapa pintado.
- Personajes propuestos, sin aprobar ni dibujar: Paquita, Tino, Silvio, Paloma (Distrito); Don Reglado, Martita, Ramón, Lucas (Oficina); Nereida, los Mellizos, Capitán Boya, la gaviota (Puerto). También faltan los **caballos oficinistas**.
- El orden de trabajo está en `PROMPT-CLAUDE-CODE.md`.

## Historia de la ciudad (idea en curso, 29-12-2026)
La primera versión ya está hecha (sección anterior); esto es la idea de partida. Empieza después de los créditos; antes, la ciudad se visita suelta por la alcantarilla.

### Lo que Oier ha pedido
- Tras pasarte el juego vuelves a tu vida de ciudad: casa en El Centro y trabajo en la oficina (a la oficina se va UNA sola vez).
- En el cine ves la película antigua y añoras el viaje. No estás seguro de si lo viviste o lo imaginaste, y hay cosas en la ciudad que te lo recuerdan.
- Vas al Puerto y te ofrecen un viaje a una isla donde dicen que puedes ser rey: hay una corona que es como un tesoro.
- Descartado: la placa y la estatua del Rey Caballo como prueba, y que el Rey desaparezca del pedestal.

### Borrador (propuesta de Claude, por cerrar)
1. **Despertador y oficina.** Créditos, fundido a negro, tu piso. En el trabajo rellenas casillas de un formulario y te salen en L. El Primo: «Otra vez con lo del viaje. Si estuviste tres semanas con fiebre.»
2. **Cine.** El Primo te lleva al Jaque al Rey. En la película salen los tres bandidos y un caballo que los persigue: eres tú, y nadie más se fija. Vera: «Esa película tiene cien años, cielo.»
3. **Restos del viaje por la ciudad,** cada uno con su explicación normal; al tocarlos suenan 2 s de la música de ese mundo. Solo salen los mundos ya pasados. Perro con collar de estrella (Laika) · vapor rojo en una alcantarilla (Lava) · viejo que no asusta (Rey Viejo) · cartel de viajes con dunas (Desierto).
4. **La Torre.** El Hermano, preocupado y no malo: «Nunca saliste de la ciudad. Yo te habría visto.» Te ofrece su despacho y casi te lo crees.
5. **El Puerto, de noche.** Alba también duda: «A veces creo que me lo inventé.» Llevas la carta a Teo y el faro contesta con dos destellos: él existía.
6. **El trato de Salitre.** En la isla hay una corona enterrada: quien se la ponga, es rey. Su mapa va en saltos de L y solo tú sabes andarlo: «Llevo veinte años con este mapa y no hay quien lo ande. Y vas tú y entras por la puerta andando así.» Él pone la barca; el tesoro para él, la corona para ti.
7. **La duda.** Primo: «¿Otra vez? La última acabaste con fiebre.» Hermano: «Aquí ya eres alguien. Allí serías el rey de nadie.» Alba: «Si vas, vuelve. O al menos manda una luz.»
8. **Zarpar.** Llave de la barca entre las cajas de la grúa. En la madera de la barca hay tallada una L hecha con una herradura como la tuya. Fin de la ciudad.
9. **La isla (zona futura).** Al mapa le faltan trozos; cada zona guarda uno y cada trozo es un tablero que se recorre entero. Otros caballos también buscan la corona.
10. **Final.** En el cofre está la corona del Rey Viejo, la que perdió en la Lava: prueba de que el viaje fue real. Aparece él, pequeño y sin poderes, a pedirla. Eliges: ponértela, devolvérsela o dejarla enterrada.

### Protagonista en la ciudad (pedido por Oier)
- En el mapa de la ciudad solo se lleva la skin normal (Mármol), con **traje de empresario**. Las demás skins no se usan ahí.
- Falta el dibujo. Propuesta: `mapa/e-marble.webp`, hoja de 6 vistas (S, V1, E, N, V4, W; 312×400 cada una), igual que el traje de astronauta `mapa/t-marble.webp`.
- Propuesta de aspecto: americana azul marino bien puesta y corbata dorada. No repetir al Primo (camisa remangada y corbata roja, sin chaqueta).
- Propuesta: el traje se va deshaciendo con la historia (corbata floja al salir del cine, sin chaqueta al zarpar).
- Por decidir: qué pasa con la tienda de Skins y con tocar al caballo para cambiarlo, que hoy funcionan en la ciudad; y si vale también para las visitas de antes de los créditos.

### Papeles
- Primo: amigo desastre que te mete en líos (ya existe: oficinista, `ciudad/ciudad.js`, skin `primo`). Hermano: la vida que podrías haber tenido. Alba y Teo: espejo de tu duda.

### Multitud, cuarto y perder la cabeza (pedido por Oier)
- Animación: muchos andando sin rumbo al trabajo.
- Su cuarto.
- El caballo está perdiendo la cabeza: siempre le gustó vivir en la ciudad y de pronto reniega de todo y se pierde por ella.
- Propuesta: multitud de caballos grises con traje, al mismo paso; el primer gesto de rebeldía es que el jugador ande a contracorriente (y salte en L cuando todos van rectos).
- Propuesta: el cuarto muestra cómo está (ordenado → casillas y eles dibujadas en las paredes → cama sin hacer y traje tirado).
- Propuesta: fase sin objetivo marcado, vagando de noche, hasta acabar en El Puerto. El color de los edificios no se apaga; lo gris son los trajes.
- Ojo: la multitud no está probada en móvil; reutilizar una sola hoja de dibujo.

### Por decidir (empezar por aquí)
1. ¿Salitre es de fiar o te la juega al final por la corona?
2. ¿Cómo llegó la corona de la Lava a la isla? Propuesta: la trajo el mar, y Salitre lo sabe y se lo calla.
3. ¿La isla está llena de caballos que ya se creen reyes, o solo de rivales sueltos?
4. ¿Vale el final con tres opciones?

### Efecto en los prompts de El Puerto
- La llave, la carta y el faro siguen igual. Antes del prompt 1, preguntar a Oier si las frases del pirata cambian para hablar del mapa y la corona.

## Fases de PROMPT-CLAUDE-CODE.md (se trabaja en esta copia `-prueba`; no hay git)
- **2026-12-29: Oier dio el «vale»; lo de las fases de abajo ya está en el juego normal** (carpeta `the-kinghts-journey-main` de su ordenador, igual que la rama `ciudad-v2`, con la leyenda y el sueño). Copia de cómo estaba antes: `../the-kinghts-journey-main-antes-2026-12-29`. No está en `main` de GitHub.
- **FASE 1 · El Parque: hecha, pendiente de «vale».** `ciudad/parque/` (`parque.js` + copia de `editor/s/parque/salida/`), abierto en el selector, Eusebio junto al quiosco, primera visita en `SET.cgk`. Corregida la base del oclusor `caseta` (en `oclu.py` y en los dos json). `index.html` 4129/4137/4139 y `ciudad/mapa.js` línea 13. Probado en Chrome simulando 390×844 y 1280×800; no en móvil real.
- Eusebio sigue también en El Distrito (decidir si se quita de allí).
- El juego suma 667 archivos (sin `editor/`); el artifact admite 512.
- **FASE 2 · La Oficina y la ropa: hechas, pendientes de «vale».** `ciudad/oficina/oficina.js` (CIUOFENT y CIUOFPISO, fotos de la ventana) + `ciudad/oficina-entrada/` y `ciudad/oficina-piso/` (copia de cada `salida/`). Se entra por la puerta giratoria del Distrito; el formulario 27-B está ahora en tu mesa del piso 27. `window.CIULLEGA` dice dónde aparece el caballo al cambiar de mapa.
- Ropa en `ciudad/hd.js` (`ropa()`): traje; corbata floja desde el paso 3; camisa desde el 5; mármol desde el 8. Se cambia con un fundido. El Centro sigue con la skin del jugador.
- `editor/s/atico/` y `editor/s/personajes/nuevos/` copiados; el ático aún no está en el juego (solo se usan floja y camisa).
- Sin probar: móvil real, dedos, sonido (tic). Música de la oficina: FASE 3.
- **FASE 3 · Día y noche, intro y música: hecha, pendiente de «vale».** El Distrito carga `dia-*.webp` en los pasos 0 y 1 (generados con Chrome desde `editor/s/intro/distrito-de-dia.jpg` y las máscaras de noche). Intro del paso 0 en `ciudad/intro/` (tira a dos tamaños, amanece al bajar, se salta tocando). Música por zona en `audio/` y `ZMUS` de `index.html` (bucle y volumen); en `hd.js`, `C.musica`.
- Sin probar: oído (las canciones y sus bucles), móvil real (memoria de la intro y de la música).
- **FASE 4 · Puzles: hechos Hora punta y Jaque al Rey, pendientes de «vale».** `ciudad/retos.js` (reglas y dibujo, `CIURETO`); se prueban con `editor/retos.html` (doble clic) y `node editor/herramientas/prueba_retos.js`. Todavía no están enganchados a la historia (FASE 5). En Jaque al Rey no se comen piezas (comiendo saldrían los mismos saltos). Faltan los otros cuatro.
- **FASE 4 completa: los seis puzles hechos, pendientes de «vale»** (`ciudad/retos.js`; el Formulario 27-B solo tiene un nivel, como en el diseño). Mesas de Eusebio usa también la dama (el mate en 2 apuntado lo exige). Siguen sin enganchar a la historia.

### El Parque jugable
- `ciudad/parque/parque.js` (chapas 1-5, herraduras, 3 caballos) y `niveles.js` (reglas) vienen de `editor/s/parque/juego/`. Prueba de soluciones: `node editor/herramientas/prueba_parque.js`.
- `CIURETO` (ciudad/retos.js) juega esos niveles; el dibujo va en `ciudad/parque/dibujos.js`.
- Dibujados: nenufares y perro. FALTAN: flores, tiovivo y turno (sus chapas aun no abren nada).
- Dibujo que falta: el perro (emoji 🐶 provisional).
