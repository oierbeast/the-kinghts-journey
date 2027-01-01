# CONTEXT: The Knight's Journey

**Actualizado el 31-12-2026 (`main` lleva ya todo: la isla, la rama `centro`, el Faraón, los niveles de la ciudad explicados, la guía de a dónde ir y el desmayo). Lee solo este archivo para empezar.** Aquí está todo: campaña, leyenda, sueño, ciudad (historia, sitios, tiendas, El Centro por dentro, 11 personajes del sueño, metro), la isla (La Playa y La Selva), los jefes (Rey Viejo y Faraón) y el Developer. **Había dos FASE 5B: se quedó la de la carpeta de Oier** (textos, `trozos.js`, `CIUH.reto`, ático en `atico.js`), porque es la que le gusta; de la otra vienen los sitios, el marco vacío del ático, los brillos y «No puede ser casualidad». El detalle antiguo (cómo se hizo cada cosa, El Puerto, ideas descartadas) está en `HISTORIAL.md`: ábrelo solo si lo necesitas, y si algo choca, manda este archivo.

## 1. Reglas de Oier
- Responde en español, corto y directo. Cambia solo lo que pida.
- No leas todo el repo. En `index.html` (5,9 MB, líneas de hasta 1,9 MB): `grep -n` con `cut -c1-200`, y rangos cortos. No lo abras en un editor que reformatee.
- Trabaja en una rama sacada de `main`, prueba, enseña capturas y di qué no has probado. **A GitHub solo cuando él lo diga.** Nunca `--force`.
- No borres archivos sin preguntar. No toques El Centro (`ciudad/plaza/`) salvo que lo pida.
- Nunca pidas contraseñas. En sus Descargas hay `Gemini_Generated_Image_*` y `.mp3` que puedes usar; no abras documentos personales.
- **El proyecto está en Descargas** (`Descargas\KNIGHT JOURNEY\the-kinghts-journey-main`): se trabaja ahí o se copia ahí cada cambio terminado.
- **Los archivos que pida Oier (dibujos de Gemini, música…) los descarga Claude con Chrome** (Claude in Chrome, con las cuentas de Oier ya abiertas). Caen en Descargas; de ahí se cogen, se recortan y se meten en el proyecto. Solo lo que él pida, y si una web pide contraseña, la pone él.
- Transiciones rápidas. Puzles que no sean siempre rellenar figuras. Casillas de 44 px o más en el móvil.
- Descartado, no repetir: fondos en espejo, modo Pixel Art, modo 8×16, skins dibujadas genéricas, Centro con calles en cruz, cruzar la carretera a caballo, edificios todos iguales o apagados, botones «Entrar/Volver» en el mapa.

## 2. Dónde está cada cosa
- **Repo** `oierbeast/the-kinghts-journey`. Ramas: `main` (el juego de ahora) · `main-antiguo` (antes de la ciudad y el sueño, `0d9d29c`) · `union-centro` (de donde salió la última subida a `main`, 30-12-2026) · `ciudad-v2`, `leyenda-y-sueno`, `fase-5`, `charlas` y `centro` (ya dentro de `main`).
- **Ordenador de Oier:** `Descargas\KNIGHT JOURNEY\the-kinghts-journey-main` tiene el mismo juego que `main`, salvo parte de `editor/` (fuentes y pruebas), pero no es un clon de git: lo que cambie ahí no se sube solo. Dentro, `_antes-de-la-isla/` y `_antes-de-centro/` son copias de seguridad. `-prueba` y `-antes-2026-12-29` son copias viejas: no trabajar ahí.
- **Juego en línea** (artifact de Claude): versión vieja, de otra cuenta y con tope de 512 archivos; el juego tiene unos 700 sin `editor/`. Propuesto a Oier: GitHub Pages desde `main`. Sin activar que se sepa.
- **Stack:** HTML y JS sin frameworks ni build. three.js r128 por CDN; canvas 2D para mapas y ciudad. Se prueba con Live Server (con doble clic no carga la ciudad).

| Archivo | Qué es |
|---|---|
| `index.html` | menús, niveles (`LEVELS`), mapa de campaña, música (`musSync`, `ZMUS`), carga de la ciudad (`ciugCarga`, `ciuGran`) |
| `inicio/leyenda.js` | la leyenda, la primera vez que se pulsa Campaña (`SET.ley`) |
| `cine/final.js`, `cine/desmayo.js`, `cine/sueno.js`, `cine/creditos.js` | «The End», el desmayo en el Jardín, la pregunta con los ojos, los créditos |
| `cine/muda.js`, `nova/huida.js` | el cine mudo que explica qué ha pasado, recién llegado al mapa de la Película; la huida de la estrella, antes del nivel 25 (una vez cada una; se ven en Developer → Escenas) |
| `jefes/rey-viejo.js` | el Rey Viejo (Lava). Las casillas vuelven solas (`VUE`), nunca te quedas sin salida (`socorre`) y al empezar salen las reglas (`reglas()`) |
| `jefes/faraon.js` | el Faraón (**Nieve**): se entra por el pingüino faraón junto al agujero del lago helado; el hielo se rompe (`faMap`, `faIn` en `index.html`; `SET.done[108]`), desde que se acaba la Nieve. Premio: la Momia. Reglas en `FARAONR`; prueba: `node editor/herramientas/prueba_faraon.js`. Dibujos: `editor/s/faraon/` y `recorta_faraon.py` |
| `cine/despegue.js`, `ciudad/pozo.js`, `cine/caida.js` | el viaje del cohete, la alcantarilla que se traga el mapa y la caída al mundo clásico (ver 3b) |
| `mapa/marble-caras.webp` | 8 expresiones nuevas, solo del Caballo Principal: sorpresa, miedo, tristeza, risa, furia, duda, sueño, orgullo |
| `ciudad/mapa.js` | La Ciudad: selector de zonas |
| `ciudad/hd.js` | **motor común** de los mapas pintados: `CIUHD(C,o)`. Cada zona es un `.js` con su configuración `C` |
| `ciudad/distrito/`, `parque/`, `puerto/`, `oficina/` + `oficina-entrada/` + `oficina-piso/` | las zonas: su `.js`, 4 trozos, `foreground.webp` y `-nav.json` |
| `ciudad/plaza/` | El Centro. `plaza.js` está GENERADO: se cambia en `editor/herramientas/motor.js` y luego `monta.py` |
| `ciudad/charlas.js`, `ciudad/charlas/` | charlas de cerca (`CIUCHARLA`): sale solo quien te habla, nuestro caballo no aparece (Oier lo pidió); ficha, voz y pose de cada frase de 10 personajes. La abre `habla()` de `hd.js`; sin ficha o sin dibujo, bocadillos. Frase nueva: apuntar su pose en `PO` |
| `ciudad/plaza/vecinos.js` | charlas de los 21 vecinos de El Centro, Vera y Don Massimo (el chef): ficha, voz, turnos de charla. Dibujos `ciudad/charlas/v<n>.webp` |
| `ciudad/ecos.js`, `ciudad/ecos/` | 11 personajes del sueño que viven en la ciudad (`CIUECOS`): primero los ves como te los imaginas, cierras los ojos y al abrirlos son normales. Lista, dibujos y reglas en `FUSIONAR.md`. Guardado: `tkj_ecos` |
| `ciudad/plaza/cartelera.js`, `ciudad/plaza/cine/` | el cine por dentro: cartelera y películas (4 viñetas cada una). Otra película = 4 imágenes 16:9 y una entrada en `F` |
| `ciudad/plaza/pizza.js`, `ciudad/plaza/pizza/` | HorsePizza: turno de 5 pedidos, 5 monedas por pizza y hasta 5 de propina. Prueba: `editor/herramientas/prueba_pizza.js` |
| `ciudad/metro/metro.js` | plano del metro: la M de la esquina en las cuatro zonas y la boca de El Distrito. Señala la estación que toca en la historia |
| `dev/dev.js` | **Developer (la D)**: hoja para móvil. En el mapa principal, avanzar o elegir nivel; en la ciudad y la isla, pasos de la historia (`PASOS`), sitios (`SITIOS`) y puzles (`PUZ`). Al añadir un paso, un sitio o un puzle, apuntarlo ahí. Guarda tu partida en `SET.dv2` antes del primer cambio. «Ganar»: en `retos.js` (puzles), `window.DVGANA` (niveles grandes y jefes) y `#test` (niveles normales, con «Siguiente») |
| `ciudad/casa/` | tu apartamento (`CIUCASA`): se entra por tu portal, con la cama dentro. Desde el paso 5 usa los trozos `tiza-` |
| `ciudad/isla/viaje.js`, `isla.js` | la animación del viaje (`CIUVIAJE`), el ruido del mar (`CIUOLAS`) y el mapa de La Isla (`CIUISLA`, sitios en `SI`). Pasar de un sitio a otro: `CIUPASA` (transición; sitios en `PT`) y `CIUPASOS` (los botones del borde) |
| `ciudad/playa/playa.js`, `marea.js` | La Playa (`CIUPLAYA`) y su puzle (`CIUMAREA`, prueba: `node editor/herramientas/prueba_marea.js`). `CIUMUESTRA(A,imagen,texto)` enseña un objeto de cerca |
| `ciudad/selva/selva.js`, `reyes.js` | La Selva de los Reyes Caídos (`CIUSELVA`), su sonido (`CIUGRILLOS`) y el puzle de los reyes de piedra (`CIUREYES`, prueba: `node editor/herramientas/prueba_reyes.js`) |
| `ciudad/escenas/escenas.js`, `cama.js` | escenas (`CIUESCENA`) y la cama (`CIUCAMA`) |
| `ciudad/intro/intro.js` | el traveling (`CIUINTRO`) |
| `ciudad/atico/` | el ático del Hermano (`CIUATICO`, zona `atico`); los `vacio-*` son el mapa con el marco vacío, desde el paso 5 |
| `ciudad/trozos.js` | los cinco trozos del mapa: `CIUTROZOS.ver({n,texto,entero})`; el botón, arriba a la izquierda, está en `hd.js` |
| `ciudad/sitios/sitios.js` | los puzles de los sitios escondidos: `CIUSITIOS.entra(nombre,A)`. Los mapas por dentro, en `ciudad/sitios/lugares.js` |
| `ciudad/retos.js` | los puzles (`CIURETO(nombre,nivel,{snd,piel})`, promesa con `true` si se gana) |
| `ciudad/explica.js` | lo común de los puzles (`CIUEX`): tarjeta de 3 pasos con dibujos animados antes de empezar (sale hasta que se gana una vez, `tkj_exp_<nombre>`, y con «?»), tablero de losas azules como la campaña (`bloque`), sitio pintado de fondo (`escena`), objetivo y flecha dorada. **Puzle nuevo: su entrada en `I`** |
| `ciudad/guia.js` | a dónde ir en la ciudad: tarjeta abajo (al tocarla, el caballo va solo), flecha encima del sitio o en el borde, en todos los mapas y en el selector. Cada zona lo dice con `A.objetivo(texto)` y `A.meta({x,y}` o `{id})` |
| `ciudad/parque/niveles.js`, `dibujos.js` | reglas y dibujo de las chapas del Parque |
| `editor/s/<zona>/` + `editor/herramientas/mapa_hd.py` | fuentes de cada mapa: `datos.py` (alturas y choques) y `oclu.py` (transparencia) generan `salida/` |

Al cambiar un `.js` de la ciudad, sube su `?v=` en `index.html`.

## 3. Cómo va el juego ahora
Campaña → última partida → «The End» → la película se quema y el caballo cae en el Jardín → dos saltos → **el desmayo** (`cine/desmayo.js`, `desmayoVer`; solo la primera vez, `SET.prg`): se apaga la música, suena un despertador lejos, se van los colores y las cosas, el mapa se cae a trozos, «Tengo sueño…», cae de lado, parpadea y en negro una voz dice «Eh. Despierta.» → «¿Y si todo fue un sueño?» → **¿seguir soñando o despertar?** Se puede saltar. Lo pidió Oier: antes la pregunta salía de golpe.
- **Seguir soñando:** se abren los ojos en el Jardín. La primera vez vuelve casilla a casilla y el caballo se levanta (`DESMAYO.vuelve`). La luna del Jardín (`#lunaB`) repite la pregunta.
- **Despertar:** se abren en tu cama → despertador → traveling → negro → El Distrito de día, y empieza la historia → … → zarpar con Salitre → **créditos** → La Ciudad.
- **Dormir:** despierto, en la cama de tu apartamento (tu portal de El Distrito), «Dormir» o «Salir». Se cierran los ojos y se abren en el Jardín. En el paso 5 no se puede dormir.
- **Despierto** (`SET.desp=1`): Campaña abre la ciudad (`ciuSigue`); el atrás de La Ciudad dice «Solo se vuelve durmiendo», con «Menú principal» (`ciuQueda`); los taxis no llevan al sueño.
- **Dormido** se puede visitar la ciudad por la alcantarilla, pero no hay cama ni empieza la historia.
- `window.CIUDES` es una promesa que se cumple al abrirse los ojos; El Distrito la espera en `entra`. La pregunta tras el final sale una vez (`SET.prg`).

**Ciudad:** La Ciudad, El Centro, El Distrito, El Parque, El Puerto, la Oficina (entrada y piso 27), con música propia por zona. **Ropa** (`ropa()` en `hd.js`): traje; corbata floja desde el paso 3; camisa desde el 5; mármol desde el 8.

**El Parque:** 5 chapas, 5 herraduras escondidas, 3 caballos con quien hablar y Eusebio.

**Se guarda en** `tkj_set` (`SET`), `tkj_best`, `tkj_ciudad` (historia, `CIUH`), `tkj_parque` y `tkj_reto_*`.

**Developer** (se activa en Ajustes; en Campaña, botón «D»): **«Pasar todo y ver el final»** pasa los 32 niveles, pone la historia a cero y va al final. «Reiniciar a 0» lo borra todo. También «Sueño», «Ciudad», «Créditos»…

**El Caballo Principal** (mármol) es el único que sale en escenas, vídeos y jefes, lleves la skin que lleves (`PRIN`, `prinPiel` en `index.html`). En la ciudad, él con la ropa de la historia (`ciuPiel`), y ahí no se cambia de skin. Las skins, solo en el mapa de campaña y en los niveles. En las charlas de cerca no aparece.

**Tienda de skins:** todo bloqueado por ahora (`TNDBLO=true` en `index.html`; con `false` vuelve a vender).

**Orden tras la Lava:** nivel 20 → corona del Rey Viejo (17) → observatorio → cohete. Lo guía `guiaShow` en `index.html`.

**Tiempos que ha elegido Oier (30-12-2026):** saltos del mapa rápidos y a velocidad constante, sin acelerar ni frenar; el estreno de un nivel o un mundo, lento; dentro de los niveles, salto de 0,30 s y se recuerda el toque en pleno salto (en el cine 0,42 s: cada salto es una nota). Candado en todos los niveles cerrados que se ven.

## 3b. LO SIGUIENTE QUE HAY QUE HACER (órdenes de Oier, 31-12-2026)
Hazlas en este orden. Al acabar cada una: pruébala en móvil (390×844) y ordenador (1280×800), enséñale capturas y di qué no has probado. No la subas hasta que él lo diga.

**A. El principio de la ciudad: HECHO y en `main` (31-12-2026).** `despierta` en `ciudad/escenas/escenas.js` (sale con `cuarto1`), 8 s, en planos: duerme → suena y abre los ojos → el despertador de cerca → susto, bostezo, enfado → salta y aplasta el despertador → va a saltos a la ventana, mira la corona del perchero y mira fuera → la cámara sale por la ventana y **el último fotograma es el primero del traveling** (`{sigue:1}`, `enlaza`, `window.CIUPASO`). Los tiempos, en `T`. Si se cambia el arranque de `intro.js`, cambiar igual el dibujo de la ciudad en `despierta`. Fuentes en `editor/s/escenas/` y recortes con `editor/herramientas/recorta_despertar.py`.

**B. El metro por dentro: HECHO y en `main` (31-12-2026).** `#citv` en `ciudad/metro/metro.js`: `vagon.webp` (ventanas transparentes, el túnel pasa por detrás) y `gente.webp` (5 oficinistas; sitios y tamaños en `GE`, agarraderas en `AG`). Dura al menos 1,2 s, espera a que cargue el mapa y entonces frena 0,85 s en la estación (clase `fr`). Fuentes en `editor/s/metro/`.

**Sin probar en A y B:** móvil de verdad y sonido (el timbre y el porrazo son nuevos, hechos con código).

**Gemini:** si falta un dibujo, no le preguntes: ábrelo con Chrome (sus cuentas ya están abiertas), sube como muestra un dibujo del juego para que salga el mismo estilo, pide fondo liso magenta o verde, descárgalo y recórtalo. En las escenas sale siempre el Caballo Principal.

**Hora punta, la entrada: HECHO (31-12-2026).** Oier lo probó en su móvil y se quedaba clavado en la puerta: la flecha señalaba el suelo de delante y tocar ahí no abría nada. Ahora, en todas las zonas de `hd.js`, a la puerta del objetivo se entra tocando la puerta, la flecha o el suelo de delante, o llegando andando (`pObj`, `tocaP`, `entraP`). En la oficina, antes del puzle, `ciudad/distrito/choque.js` (`CIUCHOQUE`, 2,9 s, un toque la salta): los oficinistas te empujan, el café, el maletín y la tarjeta salen volando y la cámara acaba en el encuadre del puzle. Si sales del puzle y vuelves, se entra directo.

**El viaje del cohete y la alcantarilla: HECHOS y en `main` (31-12-2026).**
- **Cohete:** `cine/despegue.js` (`DESPEGA`, 9 s, un toque lo salta): cuenta atrás, sale disparado con la cámara detrás, nubes, se apaga el motor y flota entre planetas, su cara de cerca en la ventana, el ovni al lado y segundo acelerón. Tiempos en `T`. Cielo: `mapa/cielo-cohete.webp`. Lo llama `launch()`; si no carga, sale la escena vieja (`escena`).
- **Alcantarilla:** `ciudad/pozo.js` (`CIUPOZO`: `pon`, `respira`, `traga`): la tapa salta, el agujero se ilumina y se traga al caballo y el mapa entero; túnel mientras carga la ciudad. Sitio en `CIUP`. La primera vez sigue llevando al nivel de las ratas (`ciuAbre`). Dibujos `ciudad/alc-*.webp`, fuentes en `editor/s/alcantarilla/` y `editor/s/cohete/`, recorte con `recorta_tapa.py`.
- **Sin probar:** móvil de verdad y sonido.

**El nivel 1 se aprende jugando: HECHO y en `main` (1-1-2027).** `inicio/ensena.js` (`ENSENA`): mano, flecha en L y avisos encima del tablero, solo la primera vez (`SET.tut1`). La tarjeta de antes (`tutoVer`) queda de reserva y en Developer. **Sin probar:** móvil de verdad.

**El Rey Viejo no te da la corona: se escapa** (1-1-2027). El cartel de después (`guiaShow`) dice «¡La corona se ha escapado!», como en la escena: se hace estrella y se va a la galaxia. No volver a decir que es tuya antes del final.

**La corona de las 7 piezas (Easter egg): HECHA y en `main` (1-1-2027).**
- `corona/corona.js` (`CORONA`): cada mundo con todos sus niveles en dorado da una pieza (`SET.cor7` = las ya enseñadas). Con las 7, la lleva **solo el Caballo Principal**: encajada entre las orejas en los niveles y el mapa; con traje de astronauta o en la Película, flotando encima. El botón del mapa sale desde la primera pieza.
- En la pantalla principal (`corona()` en `inicio/inicio.js`) va suelta: levita, le sigue con 0,2 s de retraso, se inclina al quedarse atrás y suelta brillitos.
- Los dibujos salen de `jefes/corona.webp` (es pequeña: si Oier la hace en grande, se cambia `corona/corona.webp` y se pasa `editor/herramientas/corta_corona.py`).
- **Sin decidir:** si la corona del Rey Viejo se rompe en las 7 piezas al ganarle. **Sin probar:** móvil de verdad y sonido.

**La niebla de los mundos cerrados y la caída al mundo clásico: HECHAS y en `main` (31-12-2026).**
- **Niebla:** `zClouds(z)` en `index.html` con `mapa/niebla.webp` (6 bancos de Gemini, 512×300). Tapa el mundo entero (también los lados en ordenador): color, resplandor, ojos y susurro de cada mundo en `NIE`. Al abrirse, los bancos se apartan (`.zc.open`).
- **Caída:** `cine/caida.js` (`CAIDA`): túnel del agujero negro, tira de cine con el 3-2-1 donde pierde el color y se vuelve el caballo antiguo, cae, se estampa, se mira y le encanta. Entera la primera vez (10,5 s, `SET.cai`), corta las demás (5 s); un toque la salta. La llama `caidaVer` tras la estrella y al entrar por el aro. **Sustituye a la tele y a la cuenta** (`teleOn`, `cuenta`), que quedan de reserva si no carga o con movimiento reducido. Verla: Developer → Escenas → «Caída al clásico».
- Dibujos: `cine/caida-poses.webp` (6 poses de 460×460), `cine/caida-fondo.webp`. Fuentes en `editor/s/niebla/` y `editor/s/caida/`; recorte con `recorta_caida.py`.
- **Sin probar:** móvil de verdad (sobre todo la fluidez con la niebla) y sonido.

**La Galaxia por capas y el pueblo amurallado: HECHOS (31-12-2026).**
- **Galaxia:** `mapa/galaxia.js` (`GALAXIA.pon`), un dibujo suelto por objeto en `mapa/gal/`, en la misma posición que antes. La lista `L` es el orden de las capas: espacio, cometas y agujeros negros, planetas, luna con su base, estación, piezas flotando, nubes, satélites y, encima de todo, camino y plataformas. Para mover algo se cambia su x o su y; qué se anima y cuánto, en `V`. Marcados con `1`: solo salen después de la supernova.
- **Se mueven:** cometa (quieto en su sitio, con la cola viva), bandera, satélites, piezas y rocas, astronauta, planetas, estación, agujeros negros, portal y nubes. El planeta rojo late, tiembla y echa chispas. **Quietos:** luna, base, cúpulas, camino y plataformas.
- La lunita de debajo de la plataforma del cohete se borró (también de `mapa/despegue-w.webp`). Los dibujos enteros (`6-espacio*.webp`, `espacio-izq/der.webp`) ya no los usa el mapa, pero sí la huida, los ecos y las propuestas, y de ellos salen los recortes: no borrarlos.
- Recorte: `editor/herramientas/galaxia_capas.py`, fuentes en `editor/s/galaxia/`. La presentación del mundo (`intros/espacio-*`) sigue con el planeta y los dibujos de antes.
- **Pueblo:** debajo del nivel 1, `mapa/pueblo.webp` (móvil) y `mapa/pueblo-w.webp` (ordenador). Alto en `PUEB` (`index.html`).
- **Pantalla completa:** `cine/despegue.js`, `caida.js`, `desmayo.js` y `ciudad/pozo.js` se vuelven a medir al cambiar la pantalla (`mide`), y el mapa sigue mirando al mismo sitio (`mapMira`, `mapCentra`). Toda escena nueva tiene que hacer lo mismo.
- **Sin probar:** fluidez de las capas en un móvil de verdad.

**Los cuatro niveles elegidos, EN LA CAMPAÑA (31-12-2026). Ahora son 32:** Espacio 21-25, Película 26-32.
- **24, Agujero de gusano** (`gusVer` en `index.html`): se juega con el jugador de `propuestas/propuestas.js` (`solo`), no en 3D. El Agujero negro, con la estrella, es el **25**.
- **29 Corazón, 30 Iglú, 31 Satélite:** en 3D como los demás, con brillo y adorno pintados encima (`trAdorno`). La Chistera es el **32**; los trucos quedan en 26 foco, 27 palomitas, 28 toma 2 y 32 chisteras.
- **La Película se colorea:** la tecla pisada coge el tono apagado de su nivel (`TIN`, en `index.html`) y, al ganar, sale la figura entera en color.
- **Los mundos ya no tienen todos 4 niveles.** Nunca usar `>>2`, `&3` ni `%4` con niveles: `zn(i)` = mundo, `lu(i)` = puesto, `pri(n)` = primero de su mundo, `ZI` = dónde empieza cada uno.
- **Partidas guardadas:** se convierten solas (`SET.cv` 11 → 12). Quien ya había acabado la Película no pierde nada; los niveles nuevos le salen abiertos.
- **Mapa:** discos nuevos `mapa/c-disco.webp` (`DSC`), plataforma pequeña `mapa/gal/plataforma.webp`. Dos Peones y la alcantarilla salen al llegar al 28 y al ganarlo.

**35 niveles nuevos: PROPUESTOS y jugables aparte, sin meter en la campaña, menos los cuatro que eligió Oier (abajo).** 5 por mundo: dos figuras y tres con regla propia (setas que rebotan, corriente, 4 gotas de agua, hielo, lava que respira, agujeros de gusano); en la Película, cinco figuras normales.
- Se juegan en Developer (la D, en el mapa) → Propuestas, o abriendo `propuestas/index.html` con Live Server. «Me gusta» / «No me gusta» en cada uno y «Copiar mi lista». Guardado: `tkj_prop`.
- `propuestas/propuestas.js` está GENERADO: se cambia `editor/propuestas/propuestas.src.js` (código) o `niveles35.json` (tableros, de `niveles35.py`) y luego `python3 editor/propuestas/monta.py`. Prueba: `node editor/herramientas/prueba_propuestas.js`.
**Nombre nuevo para el Rey Viejo: por elegir** (propuestos: Rey Ceniza, Rey Sin Trono, Rey Rescoldo, Don Basalto, Rey Olvidado).

**C. También pendiente:** revisar con Oier los puzles de la ciudad uno a uno (punto 3 de abajo) y los tres primeros vídeos para Instagram y TikTok (apartado 4b).

## 4. Qué falta, por orden
1. **Que Oier lo pruebe en un móvil de verdad y escuche el sonido.** Nada de esto se ha probado así: fluidez, tacto, memoria, las canciones y sus bucles, la nana y el despertador. Tampoco se ha oído la música y los efectos del Faraón, ni se ha jugado su combate entero a mano, ni los niveles 27, 28 y 32 enteros con el salto que recuerda el toque.
2. **FASE 5B: HECHA.** Los seis puzles, el ático, los cinco trozos y las partidas viejas (`v:2` en `tkj_ciudad`). Los niveles medio y difícil existen en `retos.js`, pero la historia solo abre el fácil.
   - El botón de los trozos no sale en El Centro (no se toca ese mapa).
   - `monta.py` ya no reproduce el `plaza.js` de ahora: `peli()` se cambió a mano, igual, en `motor.js` y en `plaza.js`. No regenerar sin comparar antes.
3. **Niveles de la ciudad: HECHOS los 19 puzles, incluidos `flores`, `tiovivo` y `turno` del Parque** (el perro ya es un dibujo, `r-laika`). Oier los está revisando uno a uno: **si uno no se entiende, hacerlo más sencillo**, como Hora punta. En `tiovivo` caes y DESPUÉS gira todo contigo encima. En `turno` (`varios`) la jugada es `[desde, hasta]`.
   - **Estilo:** losas azules en alto, verde donde puedes caer, el sitio pintado de fondo, título, objetivo y «Reintentar» como en la campaña. Guardan su dibujo propio `sello`, `jaque`, `nenufares`, `marea` y `reyes` (`LIB` en `retos.js`).
   - **Verlos:** ciudad → D → Ir a → Puzles.
   - **Ideas para el principio del juego, sin aprobar:** aligerar la primera carga (baja casi 16 MB, con la música de todos los mundos), «Toca para empezar» más visible y menos botones el primer día.
4. **FASE 5C: HECHA.** Historia de 0 a 8 jugada de forma automática en 390×844 y 1280×800, sin errores ni 404 (saltando las escenas).
5. **Charlas de cerca que faltan:** el Primo (sale en una escena; poses y fondo hechos, en `editor/s/charlas/`) y los de los sitios nuevos (Paquita, Paloma, Silvio, Tino, Martita, Nereida, caballo negro), que hoy hablan con bocadillos.
6. **La isla.** Hecho: desde el paso 8, Salitre te lleva en barca (el viaje entero, solo la primera vez: `d.vio`) → mapa de La Isla → **La Playa** (`d.pl` 0 a 5, `d.mar` niveles de marea). La corbata rota es la primera pista de que Salitre ya vino, con su hermano. → **La Selva** (`d.se` 0 a 5, `d.rk` niveles de los reyes, `d.velas` velas para el altar, `d.si` = Salitre ya sabe lo del pedestal). El Rey Potro te da la primera de las cuatro velas; en el pedestal vacío, Simón (el hermano de Salitre) dejó escrito «espérame en la barca, vuelvo rey». Falta, por orden: Pueblo de los Mil Reyes, río de lava y **el altar** (velas de los cuatro reyes y tres finales). Fondos y reyes dibujados en `editor/s/charlas/`. En Developer: «Viaje a la isla».
7. **Más adelante:** el final, niveles de El Puerto, barcos y oleaje en movimiento.

**Taxi bloqueado (lo pidió Oier):** no lleva a ningún mapa antiguo (Jardín, Lava, Luna, Sabana) hasta que él avise. Para abrirlo: `TXBLO=false` en `index.html`.

**Decisiones pendientes de Oier**
- **Propuestas de Claude, sin aprobar.** Isla: playa con huellas en L; selva con reyes de piedra (el suelo se hunde donde ya has pisado); pueblo donde todos se creen reyes (colocarlos sin que se ataquen); el naufragio es el barco de Salitre, que ya vino y lo calló; puente y lava que sube una fila cada dos saltos; templo con el Rey Viejo y tres finales (ponértela y ser de piedra, devolverla, enterrarla). Ciudad: apagón con Aurora, pizza de Rafa al ático, maleta de Nico, corona falsa en la grúa de Bruno, despedida de Alba y Teo.
- La escena `calle` (los oficinistas de frente) ya no sale. Propuesta: la primera vez que vas a la oficina.
- ¿Acortar la escena de la cama (7 s) y el traveling (9 s)? Las dos se pueden saltar.
- ¿Salitre es de fiar? ¿Cómo llegó la corona a la isla? ¿Final con tres opciones?
- Personajes en los sitios: Martita, Tino, Nereida, Paquita, Paloma, Silvio y el caballo negro (`editor/s/personajes/nuevos/`).

## 4b. Plan para sacarlo (hablado con Oier el 31-12-2026, nada empezado)
Quiere que sea un juego de **Android** y después de **Steam**. Orden que ha elegido él: **primero Instagram y TikTok, luego Play Store.** Lo demás son propuestas de Claude sin aprobar.
- **Vídeos:** verticales, de 10 a 20 s, lo mejor en el primer segundo y texto grande. Los tres primeros propuestos: el desmayo cortado en «Eh. Despierta.», «¿Puedes pasar este nivel?» y cortes rápidos de los mundos. Publica él desde sus cuentas.
- **Android:** con Capacitor, sin rehacer el juego. Falta: que funcione sin internet (three.js y las letras vienen de fuera), icono, botón atrás, guardado seguro y bajar de peso (126 MB). Google cobra 25 $ una vez y, a cuentas personales nuevas, pide 12 probadores durante 14 días seguidos.
- **Steam:** con Electron. Falta: teclado y mando, pantalla completa, logros e inglés. 100 $ por juego, 30 días de espera y la página «Próximamente» dos semanas. Hay que avisar de que los dibujos son de IA (Gemini).
- **Precio (idea):** Android gratis hasta las Islas y un pago único de 3 o 4 €, sin anuncios; Steam, 5 a 8 € con demo.
- **Sin responder:** de dónde ha salido la música y si se puede vender. Repasar que ninguna skin se parezca a un personaje famoso.
- **Siguiente paso útil:** una app de prueba para su móvil.

## 5. Historia v2: «El mapa de los saltos» (aprobada por Oier, 29-12-2026)
Está hecha. El borrador anterior está en `HISTORIAL.md`.

**Pasos en el código** (`CIUH.st`): 0 aún no ha despertado · 1 oficina (`punta` en la puerta, `sello` en la mesa) · 2 cine y `jaque` · 3 Eusebio, `mesas` · 4 ático, `espejo` · 5 casa · 6 Puerto: la carta y, con ella cerrada, Teo y `faro` · 7 llave y Salitre · 8 zarpar. Marcas sueltas: `punta`, `peli` (película ya vista) y `faro`. `CIUH.trozos` dice cuántos trozos llevas.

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
- **Los recuerdos** (vapor, Don Fausto «¡Bu!» (antes un fantasma), plano del metro) son detalles opcionales del Distrito desde el paso 2.
- **El traje** se va deshaciendo (pendiente de dibujo): corbata floja al salir del cine, sin chaqueta al zarpar.
- Quien ya tenga un `tkj_ciudad` guardado con la historia vieja debe seguir pudiendo entrar: añadir `v:2` y, si falta, empezar la nueva desde 0 sin tocar nada más.

## 6. Puzles de la ciudad (diseño; soluciones comprobadas por ordenador)
Ninguno es de rellenar figuras. Todos: solo te mueves en L; se tocan las casillas; botón Reintentar; sin límite de tiempo; tres niveles por zona como mucho (fácil, medio, difícil) y **solo el fácil es obligatorio** para la historia. Casillas como (columna, fila) desde arriba a la izquierda, empezando en 0. Las soluciones son para las pruebas, no para enseñarlas.

1. **Hora punta (Distrito).** Tablero 5×6. Coges el café, el maletín y la tarjeta (en cualquier orden) y se abre la puerta (2,0). La gente está quieta y no se pisa; no se puede fallar. Sustituye al de las filas que avanzaban: Oier dijo que no se entendía nada. No volver a él.
   - Fácil 7 saltos (2,5)(3,3)(2,1)(4,2)(3,4)(2,2)(0,1)(2,0), medio 9, difícil 11. Tableros en `ciudad/retos.js`.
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

## 6b. Sitios escondidos y tiendas
Mapas pequeños por los que se anda, como la Oficina (`ciudad/sitios/lugares.js`; zonas `cueva`, `invernadero` y `almacen`). No hacen falta para la historia. Se entra tocando la puerta en la calle; el puzle se abre al tocar lo del centro (`ciudad/sitios/sitios.js`). Brillan hasta que se pasan; 40 monedas la primera vez. Se guardan en `tkj_sitios`. Fuentes en `editor/s/<sitio>/` (pintura de Gemini, `datos.py`, `oclu.py`).
- **La cueva** (El Parque, detrás del tiovivo; dentro, Tino): el número de cada casilla dice cuántos abismos hay a un salto. Se saca sin adivinar. 7 saltos.
- **El invernadero** (El Parque; dentro, Martita): la enredadera crece una casilla por salto; las tijeras la cortan. 3 orquídeas y la puerta. 8 saltos.
- **El almacén** (El Puerto, junto a la grúa; dentro, Nereida): si caes en una caja, se corre hacia la pata corta de la L. 7 saltos.
- **Las tiendas de El Distrito.** Puzles en `ciudad/sitios/tiendas.js`, 9 saltos cada uno:
  - **El café** (El Distrito, junto a tu casa; Paquita): lleva cada taza a la mesa de su color, de una en una.
  - **El hotel** (El Distrito, donde Nico; Paloma y el caballo negro): cada llave abre las puertas de su color; llega a la 64.
  - **La relojería** (El Distrito, tienda de la esquina; Silvio): toca las campanas 1 a 4 en orden; el péndulo barre una columna por salto.
- **Para añadir otro sitio:** pintura en `editor/s/<sitio>/<sitio>-hd.webp`, `datos.py`, `oclu.py`, `mapa_hd.py`, y `repasa_sitios.py <sitio>` para ver la transparencia con caballos en todos los bordes; copiar `salida/` a `ciudad/sitios/<sitio>/`; entrada en `L` y `SALE` de `lugares.js`; reglas, dibujo y textos en `tiendas.js`; la puerta en su zona; y su nombre en la expresión `/^(of|atico|…)/` de `index.html` (sale dos veces).
- **Ideas sin hacer:** la torre en ruinas y la caseta de barcas (Parque), el paso bajo la vía (Distrito), los arcos del ancla y el barco de vapor (Puerto).

## 7. Cómo probar
- Reglas: `node editor/herramientas/prueba_retos.js` y `node editor/herramientas/prueba_parque.js` y `node editor/herramientas/prueba_sitios.js` (todo «bien»).
- Puzles sueltos: abre `editor/retos.html` con Live Server.
- En el navegador, con Playwright: `editor/herramientas/prueba.py`. Sin acceso al CDN, `THREE=/ruta/three.min.js`.
- En la consola: `CIUH.st` (paso), `CIUH.pon({st:3})` (saltar a un paso), `ciuGran(null,0,'parque')` (abrir una zona: `centro`, `distrito`, `parque`, `puerto`, `ofent`, `ofpiso`, `atico`), `CIMAP.dbg` (posición, zonas, transparencia).
- Comprobado el 29-12-2026 en Chrome simulado, sin errores: leyenda, final, ojos, despertar, dormir, créditos, las zonas con su música, los seis puzles y las chapas 1 y 4. **Sin comprobar:** móvil real, sonido y la historia seguida de principio a fin después de estos cambios.
