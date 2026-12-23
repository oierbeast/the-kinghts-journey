# The Knight's Journey

Puzzle móvil del **recorrido del caballo** (knight's tour): pisa todas las casillas del tablero sin repetir y sin quedarte sin movimientos.

Un solo archivo (`index.html`) con three.js (r128, por CDN). Ábrelo en el navegador, mejor en móvil.

## Modos
- **Arcade:** el botón grande lanza 4 etapas seguidas, con las casillas pisadas cayendo: 3×3 con hueco, Diana, 4×4 sin esquinas e Islas (7×7). Al pasar una etapa se felicita y empieza la siguiente sola.
- **Elegir modo:** tableros de 5×5 a 8×8 en **Arcade** o **Contrarreloj** (+2 s por salto). El 7×7 se desbloquea ganando el 5×5 y el 6×6, y el 8×8 ganando el 7×7. Se elige el tamaño y aparece el botón *Jugar*.
- **Campaña (19 niveles):** formas con huecos (anillos, Corazón, Diana, Calavera, Fantasma, Carita, cruces…), un nivel 8×8 con piezas de ajedrez que se caen y dos niveles de dos pisos (*El templo* y *El templo II*) con trampilla. Las casillas se ponen verdes en vez de caer. Se puede **repetir una casilla una vez** (se pone amarilla y se agrieta); a la segunda repetición se pone roja y se hunde rápido al salir. Pasar un nivel repitiendo casillas lo tiñe de amarillo en el mapa y no da skin; limpio, de verde.
- **Arcade con 3 vidas**, números opcionales en las casillas y un modo *Developer* en Ajustes (botones de prueba).
- **Skins:** Mármol y Dorado desde el inicio; Pixel, Unicornio, Sombrero y Cebra se desbloquean pasando los primeros niveles de Campaña. Cada una con su sonido.
- **Cómo se juega:** demostración animada y práctica interactiva.

Al terminar, el caballo se rellena como una barra de líquido hasta tu porcentaje (verde, o amarillo si repetiste casillas). Si falló, se pone rojo; si hay skin nueva, el caballo explota y la revela.

## Jugar en línea
Con GitHub Pages activado (Settings → Pages → rama `main`, carpeta `/`), el juego queda en `https://oierbeast.github.io/<nombre-del-repo>/`.

## Música
"Before the First Level" (música del menú), incluida en el propio `index.html`.
