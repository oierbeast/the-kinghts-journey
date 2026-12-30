# CONTEXT: The Knight's Journey

**Actualizado el 30-12-2026 (FASE 5B, 5C y la isla). Lee solo este archivo para empezar.** `main` lleva campaña, leyenda, sueño y ciudad; esta carpeta lleva además su propia FASE 5B y la isla. **Ojo: `main` tiene otra FASE 5B distinta, con los sitios escondidos y las tiendas; no mezclarlas**. El detalle antiguo (cómo se hizo cada cosa, El Puerto, ideas descartadas) está en `HISTORIAL.md`: ábrelo solo si lo necesitas, y si algo choca, manda este archivo.

## 1. Reglas de Oier
- Responde en español, corto y directo. Cambia solo lo que pida.
- No leas todo el repo. En `index.html` (5,9 MB, líneas de hasta 1,9 MB): `grep -n` con `cut -c1-200`, y rangos cortos. No lo abras en un editor que reformatee.
- Trabaja en una rama sacada de `main`, prueba, enseña capturas y di qué no has probado. **A GitHub solo cuando él lo diga.** Nunca `--force`.
- No borres archivos sin preguntar. No toques El Centro (`ciudad/plaza/`) salvo que lo pida.
- Nunca pidas contraseñas. En sus Descargas hay `Gemini_Generated_Image_*` y `.mp3` que puedes usar; no abras documentos personales.
- Transiciones rápidas. Puzles que no sean siempre rellenar figuras. Casillas de 44 px o más en el móvil.
- Descartado, no repetir: fondos en espejo, modo Pixel Art, modo 8×16, skins dibujadas genéricas, Centro con calles en cruz, cruzar la carretera a caballo, edificios todos iguales o apagados, botones «Entrar/Volver» en el mapa.

## 2. Dónde está cada cosa
- **Repo** `oierbeast/the-kinghts-journey`. Ramas: `main` (el juego de ahora) · `main-antiguo` (antes de la ciudad y el sueño, `0d9d29c`) · `ciudad-v2`, `leyenda-y-sueno` y `fase-5` (ya dentro de `main`).
- **Ordenador de Oier:** `Descargas\KNIGHT JOURNEY\the-kinghts-journey-main` es `main` más la FASE 5B (copia de antes: `-antes-5B`); no es un clon de git. `-prueba` y `-antes-2026-12-29` son copias viejas: no trabajar ahí.
- **Juego en línea** (artifact de Claude): versión vieja, de otra cuenta y con tope de 512 archivos; el juego tiene unos 700 sin `editor/`. Propuesto a Oier: GitHub Pages desde `main`. Sin activar que se sepa.
- **Stack:** HTML y JS sin frameworks ni build. three.js r128 por CDN; canvas 2D para mapas y ciudad. Se prueba con Live Server (con doble clic no carga la ciudad).

| Archivo | Qué es |
|---|---|
| `index.html` | menús, niveles (`LEVELS`), mapa de campaña, música (`musSync`, `ZMUS`), carga de la ciudad (`ciugCarga`, `ciuGran`) |
| `inicio/leyenda.js` | la leyenda, la primera vez que se pulsa Campaña (`SET.ley`) |
| `cine/final.js`, `cine/sueno.js`, `cine/creditos.js` | «The End», la pregunta con los ojos, los créditos |
| `ciudad/mapa.js` | La Ciudad: selector de zonas |
| `ciudad/hd.js` | **motor común** de los mapas pintados: `CIUHD(C,o)`. Cada zona es un `.js` con su configuración `C` |
| `ciudad/distrito/`, `parque/`, `puerto/`, `oficina/` + `oficina-entrada/` + `oficina-piso/` | las zonas: su `.js`, 4 trozos, `foreground.webp` y `-nav.json` |
| `ciudad/plaza/` | El Centro. `plaza.js` está GENERADO: se cambia en `editor/herramientas/motor.js` y luego `monta.py` |
| `ciudad/charlas.js`, `ciudad/charlas/` | charlas de cerca (`CIUCHARLA`): ficha, voz y pose de cada frase de 10 personajes. La abre `habla()` de `hd.js`; sin ficha o sin dibujo, bocadillos. Frase nueva: apuntar su pose en `PO` |
| `ciudad/casa/` | tu apartamento (`CIUCASA`): se entra por tu portal, con la cama dentro. Desde el paso 5 usa los trozos `tiza-` |
| `ciudad/isla/viaje.js`, `isla.js` | la animación del viaje (`CIUVIAJE`), el ruido del mar (`CIUOLAS`) y el mapa de La Isla (`CIUISLA`, sitios en `SI`) |
| `ciudad/playa/playa.js`, `marea.js` | La Playa (`CIUPLAYA`) y su puzle (`CIUMAREA`, prueba: `node editor/herramientas/prueba_marea.js`). `CIUMUESTRA(A,imagen,texto)` enseña un objeto de cerca |
| `dev/dev.js` | **Developer (la D)**: hoja para móvil. En el mapa principal, avanzar o elegir nivel; en la ciudad y la isla, pasos de la historia (`PASOS`), sitios (`SITIOS`) y puzles (`PUZ`). Al añadir un paso, un sitio o un puzle, apuntarlo ahí. Guarda tu partida en `SET.dv2` antes del primer cambio. «Ganar»: en `retos.js` (puzles), `window.DVGANA` (niveles grandes y jefes) y `#test` (niveles normales, con «Siguiente») |
| `ciudad/selva/selva.js`, `reyes.js` | La Selva de los Reyes Caídos (`CIUSELVA`), su sonido (`CIUGRILLOS`) y el puzle de los reyes de piedra (`CIUREYES`, prueba: `node editor/herramientas/prueba_reyes.js`) |
| `ciudad/escenas/escenas.js`, `cama.js` | escenas (`CIUESCENA`) y la cama (`CIUCAMA`) |
| `ciudad/intro/intro.js` | el traveling (`CIUINTRO`) |
| `ciudad/trozos.js` | los trozos del mapa (`CIUTROZOS`): cuántos hay sale de `CIUH.st`; el botón está en `hd.js`. El 4 es `ciudad/atico/trozo-4.png`, los otros se pintan por código |
| `ciudad/atico/` | el ático del Hermano (`CIUATICO`, en `oficina.js`); se sube con el botón 30 del ascensor desde el paso 4 |
| `ciudad/retos.js` | los puzles (`CIURETO(nombre,nivel,{snd,piel})`, promesa con `true` si se gana) |
| `ciudad/parque/niveles.js`, `dibujos.js` | reglas y dibujo de las chapas del Parque |
| `editor/s/<zona>/` + `editor/herramientas/mapa_hd.py` | fuentes de cada mapa: `datos.py` (alturas y choques) y `oclu.py` (transparencia) generan `salida/` |

Al cambiar un `.js` de la ciudad, sube su `?v=` en `index.html`.

## 3. Cómo va el juego ahora
Campaña → última partida → «The End» → se cierran los ojos → **¿seguir soñando o despertar?**
- **Seguir soñando:** se abren los ojos en el Jardín. La luna del Jardín (`#lunaB`) repite la pregunta.
- **Despertar:** se abren en tu cama → despertador → traveling → negro → El Distrito de día, y empieza la historia → … → zarpar con Salitre → **créditos** → La Ciudad.
- **Dormir:** despierto, al tocar tu portal en El Distrito, «Dormir» o «Salir». Se cierran los ojos y se abren en el Jardín. En el paso 5 no se puede dormir.
- **Despierto** (`SET.desp=1`): Campaña abre la ciudad (`ciuSigue`); el atrás de La Ciudad dice «Solo se vuelve durmiendo», con «Menú principal» (`ciuQueda`); los taxis no llevan al sueño.
- **Dormido** se puede visitar la ciudad por la alcantarilla, pero no hay cama ni empieza la historia.
- `window.CIUDES` es una promesa que se cumple al abrirse los ojos; El Distrito la espera en `entra`. La pregunta tras el final sale una vez (`SET.prg`).

**Ciudad:** La Ciudad, El Centro, El Distrito, El Parque, El Puerto, la Oficina (entrada y piso 27), con música propia por zona. **Ropa** (`ropa()` en `hd.js`): traje; corbata floja desde el paso 3; camisa desde el 5; mármol desde el 8.

**El Parque:** 5 chapas, 5 herraduras escondidas, 3 caballos con quien hablar y Eusebio.

**Se guarda en** `tkj_set` (`SET`), `tkj_best`, `tkj_ciudad` (historia, `CIUH`), `tkj_parque` y `tkj_reto_*`.

**Developer** (se activa en Ajustes; en Campaña, botón «D»): **«Pasar todo y ver el final»** pasa los 28 niveles, pone la historia a cero y va al final. «Reiniciar a 0» lo borra todo. También «Sueño», «Ciudad», «Créditos»…

## 4. Qué falta, por orden
1. **Que Oier lo pruebe en un móvil de verdad y escuche el sonido.** Nada de esto se ha probado así: fluidez, tacto, memoria, las canciones y sus bucles, la nana y el despertador.
2. **FASE 5B y 5C, hechas, pendientes de «vale».** Los seis puzles están en la historia, con ático, trozos del mapa y `v:2`. Un robot la jugó de 0 a 8 en 390×844 y 1280×800 (solo dio 404 `favicon.ico`); cambiaba de zona directamente, sin metro ni selector, y saltaba las escenas. El mapa no tiene botón en El Centro (no se toca). Textos nuevos y dibujos de los trozos 1, 2, 3 y 5 son propuesta de Claude.
3. **Tres chapas del Parque sin dibujo:** `flores`, `tiovivo` y `turno`. Las reglas están hechas y comprobadas; falta pintarlas en `dibujos.js`. Hoy no abren nada, y como van en orden, no se pasa de la 2. En `tiovivo` caes y DESPUÉS gira todo contigo encima. En `turno` se toca un caballo y luego la casilla: la jugada es `[desde, hasta]`. El perro del nivel 4 es un emoji provisional.
4. **Charlas de cerca que faltan:** Vera (está en El Centro) y el Primo (sale en una escena). Poses y fondos hechos, en `editor/s/charlas/`.
5. **La isla.** Hecho : desde el paso 8, Salitre te lleva en barca (el viaje entero, solo la primera vez: `d.vio`) → mapa de La Isla → **La Playa** (`d.pl` 0 a 5, `d.mar` niveles de marea). La corbata rota es la primera pista de que Salitre ya vino, con su hermano. → **La Selva** (`d.se` 0 a 5, `d.rk` niveles de los reyes, `d.velas` velas para el altar, `d.si` = Salitre ya sabe lo del pedestal). El Rey Potro te da la primera de las cuatro velas; en el pedestal vacío, Simón (el hermano de Salitre) dejó escrito «espérame en la barca, vuelvo rey». Falta, por orden: Pueblo de los Mil Reyes, río de lava y **el altar** (velas de los cuatro reyes y tres finales). Fondos y reyes dibujados en `editor/s/charlas/`. En Developer: «Viaje a la isla».
6. **Más adelante:** el final, niveles de El Puerto, barcos y oleaje en movimiento.

**Decisiones pendientes de Oier**
- **Propuestas de Claude, sin aprobar.** Isla: playa con huellas en L; selva con reyes de piedra (el suelo se hunde donde ya has pisado); pueblo donde todos se creen reyes (colocarlos sin que se ataquen); el naufragio es el barco de Salitre, que ya vino y lo calló; puente y lava que sube una fila cada dos saltos; templo con el Rey Viejo y tres finales (ponértela y ser de piedra, devolverla, enterrarla). Ciudad: apagón con Aurora, pizza de Rafa al ático, maleta de Nico, corona falsa en la grúa de Bruno, despedida de Alba y Teo.
- La escena `calle` (los oficinistas de frente) ya no sale. Propuesta: la primera vez que vas a la oficina.
- ¿Acortar la escena de la cama (7 s) y el traveling (9 s)? Las dos se pueden saltar.
- ¿Salitre es de fiar? ¿Cómo llegó la corona a la isla? ¿Final con tres opciones?
- Personajes dibujados y sin usar: Martita, Tino, Nereida y el caballo negro (`editor/s/personajes/nuevos/`).

## 5. Historia v2: «El mapa de los saltos» (aprobada por Oier, 29-12-2026)
Ya está en el juego. El borrador anterior está en `HISTORIAL.md`.

**Pasos en el código** (`CIUH.st`): los de la tabla, más 0 = aún no ha despertado; Hora punta sale en el paso 1, en la puerta de la oficina.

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

## 6. Puzles de la ciudad (diseño; soluciones comprobadas por ordenador)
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

## 7. Cómo probar
- Reglas: `node editor/herramientas/prueba_retos.js` y `node editor/herramientas/prueba_parque.js` (todo «bien»).
- Puzles sueltos: abre `editor/retos.html` con Live Server.
- En el navegador, con Playwright: `editor/herramientas/prueba.py`. Sin acceso al CDN, `THREE=/ruta/three.min.js`.
- En la consola: `CIUH.st` (paso), `CIUH.pon({st:3})` (saltar a un paso), `ciuGran(null,0,'parque')` (abrir una zona: `centro`, `distrito`, `parque`, `puerto`, `ofent`, `ofpiso`), `CIMAP.dbg` (posición, zonas, transparencia).
- Comprobado el 29-12-2026 en Chrome simulado, sin errores: leyenda, final, ojos, despertar, dormir, créditos, las zonas con su música, los seis puzles y las chapas 1 y 4. **Sin comprobar:** móvil real, sonido y la historia seguida de principio a fin después de estos cambios.
