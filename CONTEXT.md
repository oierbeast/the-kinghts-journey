# CONTEXT: The Knight's Journey (29-12-2026)

## 0. LEE ESTO PRIMERO: fusión de la leyenda y el sueño (29-12-2026, noche)
Dos chats trabajan a la vez. Este bloque lo escribe el chat de la **historia** (leyenda y sueño) para el chat de la **ciudad**.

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

### Pendiente para la ciudad (decisión de Oier: esto lo hace el chat de la ciudad)
- Al despertar queda `SET.desp=1` guardado. Hoy no lo usa nadie.
- El aviso dice «cuando despiertes, no podrás volver aquí en un largo tiempo», pero al salir de la ciudad **sí** se vuelve al mapa del sueño. Falta decidir cómo se vuelve. Propuesta sin aprobar: dormir en una cama de la ciudad que se gana avanzando su historia, sin esperar días reales ni borrar el progreso.
- También habría que decidir con `SET.desp=1`: qué hacen los taxis (llevan al Jardín, la Lava, la Luna y la Sabana, que son el sueño) y si la alcantarilla abre toda la ciudad antes de despertar.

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
- **El Centro NO se toca** mientras se implementa El Puerto: ni `ciudad/plaza/`, ni `ciudad/centro/`, ni `editor/editor.js`, `fachadas.js`, `feria.js`, `disenos.js`, ni `editor/herramientas/`.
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
| pirata | Capitán Salitre, lobo de mar | muelle_oeste (0) | 760,2450 | caballo de ajedrez de madera gastada, parche, tricornio, bufanda a rayas |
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

### Antes del prompt 3
- Faltan los dibujos `ciudad/puerto/pers/{pirata,dama,torre,gato}.webp` (no existen). Pedírselos a Oier o generarlos con Gemini y enseñarlos.
- El artifact admite 512 archivos (hay 500). No borrar nada sin permiso.

### Prompt 1 · Estructura
```
Lee solo la sección "Pendiente / Próxima sesión" de CONTEXT.md. Trabaja en una copia de prueba.
Tarea: añade en ciudad/puerto/puerto-nav.json la clave "personajes" (pirata, dama, torre) con id, nombre, zona, x, y, radio 30, sprite y frases por estado, y "llave" {zona,x,y}. En puerto.js, carga esos datos y el estado tkj_puerto. No dibujes nada todavía. Sube V a '?v=5' en puerto.js y puerto.js?v=5 en index.html (línea 4129; edita solo esa cadena, sin regex sobre el archivo entero).
Permitidos: ciudad/puerto/puerto-nav.json, ciudad/puerto/puerto.js, index.html (solo esa cadena).
Prohibidos: ciudad/plaza/, ciudad/centro/, editor/, imágenes del puerto, resto de index.html.
Verificación (Live Server): abre index.html, entra en El Puerto desde el mapa de la ciudad. Consola sin errores; el juego se ve y se mueve igual que antes; en Red, puerto-nav.json?v=5 responde 200.
```

### Prompt 2 · Colisiones / JSON
```
Lee solo la sección "Pendiente / Próxima sesión" de CONTEXT.md. Trabaja en la copia de prueba.
Tarea: en ciudad/puerto/puerto-nav.json añade a "obstaculos" pers_pirata, pers_dama y pers_torre: elipses de 12 puntos, radio 30 en x y 18 en y, centradas en sus pies. El gato no tiene colisión. No muevas zonas, conectores ni oclusores. Los vecinos al azar no deben aparecer a menos de 120 px de un personaje.
Permitidos: ciudad/puerto/puerto-nav.json, ciudad/puerto/puerto.js.
Prohibidos: ciudad/plaza/, ciudad/centro/, editor/, imágenes, index.html.
Verificación (Live Server, en El Puerto, consola):
const d=CIMAP.dbg,I=n=>d.areas.findIndex(a=>a.n===n);
[[690,2390,'muelle_oeste'],[2210,1400,'plaza'],[4150,2000,'faro'],[1070,1470,'patio_grua']].map(([x,y,z])=>d.camino(1250,770,I('ciudad'),x,y,I(z)).length>0)  // todo true
[[760,2450],[2280,1405],[4238,1960]].map(p=>d.pisa(...p))  // todo false
Comprueba además a mano que se puede recorrer E8, E10 y el puente.
```

### Prompt 3 · NPCs
```
Lee solo la sección "Pendiente / Próxima sesión" de CONTEXT.md. Trabaja en la copia de prueba.
Requisito: existen ciudad/puerto/pers/pirata|dama|torre|gato.webp. Si faltan, para y pídelos.
Tarea: en puerto.js dibuja los tres personajes (mismo sistema que los vecinos, idle suave), el bocadillo al tocarlos con el caballo a menos de 130 px y en la misma zona o una unida, los estados y frases de la sección, la recogida de la llave a menos de 60 px y un solo aviso "!" sobre quien tenga algo pendiente. El gato: solo visual, salta en arco entre puntos, espera cerca del objetivo actual; su primer recorrido va de 1760,1360 a la llave. Un bocadillo a la vez y ninguno con el caballo corriendo.
Permitidos: ciudad/puerto/puerto.js, ciudad/puerto/pers/.
Prohibidos: ciudad/plaza/, ciudad/centro/, editor/, puerto-nav.json salvo rutas de sprite, index.html salvo subir ?v=.
Verificación (Live Server, 390×844 en las herramientas de desarrollo): recado completo dama → torre → dama; llave → pirata; recargar la página conserva el estado; localStorage.removeItem('tkj_puerto') lo reinicia; consola sin errores.
```

### Prompt 4 · Oclusión / Debug
```
Lee solo la sección "Pendiente / Próxima sesión" de CONTEXT.md. Trabaja en la copia de prueba.
Tarea: comprueba que personajes y gato pasan por personaje() y se tapan con los oclusores de su zona. Si un personaje tapa al caballo, baja el personaje a opacidad 0,5. Añade una capa de depuración (zonas, obstáculos, E#, pies y líneas base) visible SOLO con ?debug=1 en la URL.
Permitidos: ciudad/puerto/puerto.js.
Prohibidos: ciudad/plaza/, ciudad/centro/, editor/, imágenes, puerto-nav.json, index.html salvo subir ?v=.
Verificación (Live Server): con ?debug=1 se ve la capa; sin él no queda ni una marca. Lleva el caballo detrás y delante de cada personaje, barandas y pretiles (CIMAP.dbg.ponCab(x,y,'zona') sirve para colocarlo). Captura de móvil y ordenador. Di qué no se ha probado en un móvil real.
```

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
