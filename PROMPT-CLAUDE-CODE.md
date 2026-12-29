> **Cumplido, solo de referencia.** Lo que manda ahora es `CONTEXT.md`.

# Prompt para Claude Code (VS Code)

Abre VS Code en la carpeta `the-kinghts-journey-main` y pega esto:

```
Lee CONTEXT.md, sobre todo «Reglas», «Hecho el 29-12-2026», «Historia v2», «Puzles de la ciudad» y «Material listo». No leas index.html entero: usa grep -n con cut -c1-200 y rangos cortos (la ciudad se carga en las líneas 4126-4142). No escanees el resto del repo.

OBJETIVO: meter en el juego El Parque, la Oficina, la intro, la música y los puzles de la ciudad, con la Historia v2.

REGLAS
- Trabaja por fases, en este orden. Al acabar cada una: pruébala, enséñame capturas en móvil (390×844) y ordenador (1280×800), di qué no has probado y PARA hasta que yo diga «vale».
- Antes de empezar, mira si la carpeta es un repositorio git (git status). Si lo es, crea la rama `ciudad-v2`; si no, trabaja en una copia de la carpeta terminada en `-prueba`. No hagas push ni toques `main` hasta que te lo pida. Nada de --force.
- Hay cambios locales de El Distrito y la historia que aún no están en GitHub: no los pises ni los descartes.
- El Centro (ciudad/plaza/) no se toca, salvo lo que ya hace peli() al entrar en el cine. Si cambias algo ahí, cámbialo también en editor/herramientas/motor.js, porque plaza.js es generado.
- No borres archivos sin preguntarme. No inventes personajes ni dibujos: si falta uno, usa los de ciudad/pers/ y apúntalo en una lista.
- Sin frameworks ni build. Mismo estilo que los archivos vecinos. Sube el ?v= de index.html y el v: de cada zona cuando cambien.
- Los colores de alturas y transparencia son solo de control: nunca se ven en el juego.

CÓMO FUNCIONA (ya está hecho, reutilízalo)
- ciudad/hd.js es el motor común: CIUHD(C,o). Cada zona es un .js con su configuración C; copia el patrón de ciudad/distrito/distrito.js (dir, nav, v, alto, vecinos, intro, pers, puertas, toca, entra, vuelve).
- El json de cada mapa lo genera editor/herramientas/mapa_hd.py a partir de editor/s/<zona>/datos.py y oclu.py.
- El estado de la historia es CIUH (en distrito.js, localStorage tkj_ciudad). Las escenas son CIUESCENA(nombre) en ciudad/escenas/escenas.js.
- Para una zona nueva hay que tocar en index.html: la lista de scripts (4129), zona→constructor (4137) y las marcas de primera visita cgp/cgd/cgz (4137 y 4139). El selector es ZN, línea 13 de ciudad/mapa.js.

FASE 1 · El Parque
Copia editor/s/parque/salida/ (menos las dos .jpg) a ciudad/parque/ y crea parque.js con CIUPARQUE, alto 112. Ábrelo en el selector (hoy sale «Pronto», con k vacía). Pon a Eusebio junto al quiosco. Comprueba con CIMAP.dbg que se llega a todas las zonas y que nada tapa mal al caballo.

FASE 2 · La Oficina
Dos mapas pequeños que no salen en el selector: se entra por la puerta giratoria del Distrito y se sale al mismo sitio.
- Fondos: editor/s/oficina/oficina-entrada.jpg y oficina-piso.jpg (2720×1530). Guárdalos como oficina-entrada-hd.webp y oficina-piso-hd.webp en editor/s/oficina-entrada/ y editor/s/oficina-piso/, y escribe ahí datos.py y oclu.py mirando la imagen con una cuadrícula encima. Pasa mapa_hd.py y enséñame las imágenes de zonas y transparencia ANTES de seguir.
- Referencias, en píxeles (x,y de los pies). Entrada: puerta giratoria (1940,810), mostrador (1780,900), tornos en línea de (1160,980) a (1380,880), ascensores (710,740) y (920,630) sobre un rellano de escalones. Piso: ascensores (830,740) y (985,680), tu mesa (2090,960), despacho del jefe a la izquierda con dos escalones, café (1230,1300), reloj (1270,310).
- Tapan al caballo: columnas, mostrador, tornos, mesas, archivadores no (están contra la pared), cristalera del jefe, café, planta y murete delantero.
- Escala: el caballo debe medir algo menos que una puerta de ascensor; empieza con alto 165 y ajústalo a ojo.
- Ascensor: panel con todos los pisos; solo se encienden «Entrada» y «27». Los demás dicen «Sin autorización».
- Ambiente monótono: oficinistas en las mesas moviéndose todos al mismo ritmo, reloj que hace tic, frases cortas y aburridas. Usa oficinista.webp hasta que existan los caballos oficinistas.
- Al tocar la ventana junto a tu mesa se ve la ciudad a pantalla completa: oficina-vistas-dia.jpg o, desde el paso 4, oficina-vistas-noche.jpg, con un barrido lento de cámara hacia la Estatua y el faro.

FASE 3 · Día y noche, intro y música
- El Distrito usa editor/s/intro/distrito-de-dia.jpg en los pasos 0 y 1 y el mapa actual después. Encaja al píxel: mismo json. Amplíala a 4889×2750, pártela en los mismos 4 trozos y genera su foreground con las mismas máscaras (alfa) que el de noche. Carga solo un juego de trozos a la vez.
- Intro nueva del paso 0, antes de entrar en tu cuarto: empieza en el cielo de intro-ciudad-completa.jpg y baja hasta tu ventana. El mapa empieza en y=1815 a escala 0,5498, y la ventana está en (960,1375) del mapa, es decir (528,2571) de la tira. Redúcela a la mitad para el móvil, funde con el mapa HD en el mismo encuadre y libera la imagen al acabar. La tira es de noche: si choca con el Distrito de día, haz que amanezca durante la bajada y dime cómo queda. Se puede saltar tocando.
- Música: copia a audio/ las tres canciones de editor/s/musica/. ciudad-noche en el Distrito y El Parque, oficina en la Oficina, puerto en El Puerto; El Centro sigue con ciudad.mp3. Amplía musSync (líneas 5557-5561) con el mismo sistema de ciuBuf. Fundido corto entre pistas y respeta SET.music.

FASE 4 · Puzles
- Un solo archivo, ciudad/retos.js: CIURETO(nombre,nivel,{snd,piel}) pinta encima de todo, como CIUESCENA, y devuelve una promesa con true si se gana. Tableros, reglas y soluciones, en CONTEXT.md. No son de rellenar figuras.
- Antes de pintar nada, escribe una prueba que recorra cada tablero con búsqueda y confirme que tiene solución y que la solución apuntada vale. Si alguna no sale, dímelo: no la cambies en silencio.
- Aspecto propio de cada uno: paso de peatones, papel sellado, pantalla de cine en blanco y negro, mesa de piedra del parque, despacho de cristal, agua de noche con el haz.
- Se entiende sin leer: un gesto animado la primera vez y una frase como mucho. Casillas de 44 px o más en el móvil. Botones Reintentar y Salir. Tras 3 fallos, ofrece una pista.
- Primero hazme solo Hora punta y Jaque al Rey, y PARA. Los otros cuatro, cuando dé el vale.

FASE 5 · Historia v2
- Cambia los pasos de CIUH a la tabla de CONTEXT.md, con objetivo y flecha en cada uno. Partidas viejas: v:2, como dice allí.
- Los trozos del mapa se ven en una tira pequeña que se abre al tocarla. El ático del Hermano aún no tiene mapa: de momento se entra desde el ascensor y va directo a su conversación y al puzle.
- Juega la historia entera de forma automática, del 0 al 8, en los dos tamaños, y dime si hay errores en consola o archivos que no cargan.

AL TERMINAR: actualiza CONTEXT.md (qué hay, qué falta, qué no se ha probado en un móvil real), recuerda que el artifact admite 512 archivos y dime cuántos hay, y pregúntame antes de subir nada a GitHub.

Empieza por la FASE 1.
```

---

# FASE 5 (versión del 29-12-2026, noche; sustituye a la FASE 5 de arriba)

Se trabaja en una rama nueva sacada de `main`, por ejemplo `fase-5`. Un commit por parte y PARAR tras cada una hasta el «vale» de Oier. Sin push ni `main` sin permiso.

**5A · La cama. HECHA en la rama `fase-5`.** (Era: hacer SOLO lo que pone en «FALTA» en `CONTEXT.md`, punto 0, «Dormir y despertar». El despertar, el traveling y los créditos ya están hechos: no tocarlos.)
- Puntos de entrada: `casa` en `ciudad/distrito/distrito.js`; `startMode`, `salir`/`fuera` de `ciuGran` y `txMenu` en `index.html`; la frase del aviso en `cine/sueno.js`.
- Probar: despertar, dormir y volver a despertar; cerrar y abrir el juego despierto; entrar por la alcantarilla sin despertar.

**5B · Los puzles en la historia.** La tabla de «Historia v2».
- `punta` al llegar a la puerta de la oficina (paso 0→1); `sello` en tu mesa del piso 27; `jaque` al acabar la película; `mesas` con Eusebio en El Parque; `espejo` en el ático; `faro` con Teo en El Puerto. Solo el nivel fácil es obligatorio.
- El ático ya tiene mapa: `editor/s/atico/salida/` → `ciudad/atico/`, alto 165, Hermano en (1880,775), zona `tarima`. Se sube desde el ascensor de la Oficina en el paso 4.
- Trozos del mapa: tira pequeña que se abre al tocarla. El 4 está en `editor/s/atico/trozo-4.png`; los otros, dibujados con el mismo estilo.
- Quitar a Eusebio de El Distrito cuando la historia lo necesite en El Parque.

**5C · Repaso.** Jugar la historia de 0 a 8 de forma automática en 390×844 y 1280×800, sin errores ni archivos 404, y actualizar `CONTEXT.md`.
