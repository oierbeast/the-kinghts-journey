# CONTEXT: The Knight's Journey (29-12-2026)

## 1. Proyecto
- Juego móvil del recorrido del caballo: campaña por mundos, Arcade, Contrarreloj, Jaque al Rey, jefes, skins y una ciudad con taxis y tienda.
- Stack: HTML + JS sin frameworks ni build. three.js r128 por CDN para tableros y escenas 3D; canvas 2D para mapas y ciudad. Progreso en `localStorage` (`tkj_set`, `tkj_best`).
- `index.html` (5,9 MB, con líneas de hasta 1,9 MB) lleva menús, niveles y mapa de campaña. Cada escena extra es un `.js` que se carga al entrar en ella.
- Repo: `oierbeast/the-kinghts-journey`, rama `main`. Juego en línea: https://claude.ai/artifact/DQYS1zdWVTkYLCJcQ7MbuT (versión `1798503032-6f36`, igual que este repo). Desde otra cuenta no se puede editar ese artifact: trabaja en el repo.

## 2. Hecho (probado en móvil y ordenador simulados, no en un móvil real)
- Niveles: `index.html` línea 3562 (`LEVELS`). Skins: línea 1359. Lista de niveles: línea 5109. Carga de la ciudad: líneas 4129-4159.
- Inicio animado `inicio/` · Rey Viejo `jefes/` · observatorio `obs/` · luna `luna/` · supernova `nova/` · película y bandidos `cine/` · Sabana y Rey León `sabana/`.
- Ciudad: mapa general `ciudad/mapa.js` + `edificios.js`; niveles con coches `ciudad/ciudad.js`; tienda `ciudad/tienda.js`.
- El Centro nuevo: `ciudad/plaza/plaza.js` (GENERADO, no editar a mano) y sus `.webp`. Cine, pizzería, tienda, taxis, tren, monedas, 4 niveles y alcantarilla.
- Editor del Centro: `editor/` (`editor.js`, `fachadas.js`, `feria.js`, `disenos.js`). El Centro del juego es el plano H.

## 3. Dónde nos quedamos
- Último cambio: plaza nueva metida en el juego; edificios de detrás solo un poco apagados y los de abajo en penumbra. No hay ningún error conocido pendiente.
- Toca ahora: que Oier la pruebe en su móvil y diga qué cambiar. Falta ver fluidez, tacto y sonido reales.
- Se perdió respecto al Centro viejo: palomas, hojas cayendo, acomodador y metro. Ideas sin empezar: zonas Parque y Puerto.
- Para cambiar la plaza: lógica en `editor/herramientas/motor.js` y luego `python3 editor/herramientas/monta.py`. Si cambia el plano o los edificios, antes `exporta.py` (instrucciones en su primera línea). Prueba: `prueba.py`.

## 4. Entorno y accesos
- Puedes usar la carpeta `Descargas` de Oier si necesitas un recurso (`Gemini_Generated_Image_*`, `.mp3`, subcarpeta `EXTRA`). Busca por nombre y no abras documentos personales.
- Hay conversaciones de apoyo en su Gemini (imágenes y canciones). Consúltalas si tienes acceso por navegador o MCP; si no, pídeselo a Oier. Nunca pidas contraseñas.

## 5. Reglas
- NO leas todo el repo: abre solo los archivos de arriba que toquen. En `index.html`, `grep -n` con `cut -c1-200` y rangos cortos; nada de regex sobre el archivo entero (se cuelga).
- Español, directo y corto. Cambia solo lo pedido, en una copia de prueba, enséñalo y no lo metas en el juego ni en GitHub hasta que Oier diga «Ya», «vale» o similar. Di qué no has probado.
- Descartado, no repetir: fondos en espejo, modo Pixel Art, modo 8×16, skins dibujadas genéricas, Centro grande con calles en cruz, cruzar la carretera a caballo, edificios todos iguales o todos muy apagados, botones «Entrar/Volver» en el mapa.
- El artifact admite 512 archivos (hay 500): si añades dibujos, júntalos o borra los que no se usen.
