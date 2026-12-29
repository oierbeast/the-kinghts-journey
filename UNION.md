> **Cumplido, solo de referencia.** Lo que manda ahora es `CONTEXT.md`.

# Unir la ciudad con el otro proyecto (el del mapa principal)

Reparto: el **mapa principal** (`mapa/` y su código en `index.html`) es del otro proyecto y manda su versión. La **ciudad** (`ciudad/`) es de este y manda la nuestra.

## Cómo unirlos
1. La base es la carpeta del otro proyecto, en una copia nueva. No se pisa ninguna de las dos originales.
2. Se copia entera nuestra carpeta `ciudad/` y las canciones `audio/ciudad-noche.mp3`, `audio/oficina.mp3` y `audio/puerto.mp3`.
3. **No** se copia `mapa/` ni nuestro `index.html`: se pasan a mano los 6 cambios de abajo.
4. Se compara con el commit común `0d9d29c`. Si el otro proyecto también tocó `ciudad/` o alguno de estos 6 puntos, se para y se pregunta a Oier.

## Los 6 cambios de la ciudad en `index.html` (líneas del commit 0d9d29c)
| Línea | Qué es |
|---|---|
| 4129 | `ciugCarga`: lista de scripts de la ciudad (con `parque/niveles.js`, `retos.js` y `parque/dibujos.js`), y el sonido `tic` en `CIUSON` |
| 4137 | zona → constructor (`parque`, `ofent`, `ofpiso`) y la marca de primera visita |
| 4139 | guarda la marca de primera visita (`cgk`, `cgo`) |
| 5541 | `ZMUS`, `zonBuf` y `zonPide`: música de cada zona (3 líneas nuevas) |
| 5543-5544 | `zona:` en el arranque de la música |
| 5561 | `musSync`: la zona de la ciudad elige canción |

Cualquier cambio nuevo de la ciudad en `index.html` se apunta en esta tabla.

## Lo que la ciudad usa del mapa principal
Si el otro proyecto lo ha movido o cambiado de nombre, se rompe: `mapa/marble-*.webp` (la piel de mármol), `mapa/primo-s*` y `mapa/toon*`. También `alMapa`, `irisM`, `MSR`, `monHay`, `monMas`, `txMenu`, `tndAbre`, `SET` y `store`.

## Lo que se guarda
`tkj_ciudad` (historia), `tkj_parque` (niveles y herraduras), `tkj_reto_*` (gesto visto) y, en `SET`: `cgp`, `cgd`, `cgz`, `cgk`, `cgo`, `cg2`. El otro proyecto no debe usar esos nombres.

## Comprobar al acabar
Mapa principal → ciudad → cada zona → volver al mapa principal, en 390×844 y 1280×800, con partida nueva y con una vieja. Sin errores en consola ni archivos 404. Contar archivos: el artifact admite 512.
