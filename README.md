# The Knight's Journey

Juego móvil del **recorrido del caballo** (knight's tour): pisa todas las casillas del tablero sin quedarte sin movimientos. Un caballo de mármol, veterano y sereno, persigue una estrella fugaz por varios mundos.

Está hecho a mano en un solo `index.html` con three.js (r128, por CDN), más las carpetas de dibujos, música y escenas. Ábrelo en el navegador, mejor en el móvil.

## Campaña
- **Cinco mundos y el Espacio:** Jardín, Islas, Desierto, Nieve y Lava, y después el Espacio, con su intro cada uno. Además hay una película antigua y varios niveles escondidos.
- **Repetir casilla:** se puede una vez, y se agrieta. Si terminas sin repetir, el nivel queda en dorado.
- **Materiales:** cada nivel terminado da un material de su mundo (roble, chapa de barco, cristal, hielo azul o acero de lava). En dorado, da el doble.
- **El Rey Viejo:** el jefe fantasma de la Lava. Hay que caerle encima tres veces. Sopla hielo, embiste, desaparece y, cuando entra en furia, es invencible y quema en cruceta las casillas donde estás. Las casillas que pisas se hunden y vuelven solas a los pocos saltos.
- **El Faraón:** el jefe de la Nieve, escondido bajo el lago helado. Un pingüino vestido de faraón te enseña la entrada. Coge los escarabajos de oro para liberar a los pingüinos esclavos: ellos le atacan. Premio: la Momia.
- **El observatorio:** junto al nivel 20. El profesor explica qué ha pasado con la estrella y, con todos los materiales, construye el cohete para subir al Espacio.

## La ciudad y la isla
Al acabar la campaña puedes despertar en la ciudad: la historia de los cinco trozos del mapa, con sus puzles, el cine, la pizzería, el metro, tiendas y sitios escondidos. Después, en barca con Salitre, la isla: La Playa y La Selva de los Reyes Caídos.

## Otros modos
- **Arcade:** tableros seguidos con 3 vidas.
- **Contrarreloj** y **Jaque al Rey**.

## Skins
Mármol (el protagonista), Potro (él mismo, de joven), Oro, Pixel, Unicornio, Sombrero, Cebra, Cartoon, Gamberro, Metalero, Alien, Momia, Dos peones y Rey Viejo. Muchas tienen animaciones y sonidos propios, y en el Espacio llevan traje de astronauta.

## Carpetas
| Carpeta | Qué hay |
| --- | --- |
| `index.html` | El juego: tableros, menús, mapa y escenarios 3D |
| `mapa/` | Dibujos de los mapas y de las skins |
| `intros/` | Láminas de la intro de cada mundo |
| `jefes/` | El Rey Viejo y el Faraón |
| `obs/` | El observatorio y el profesor |
| `luna/` | La escena de la luna |
| `inicio/` | La animación de la pantalla de inicio |
| `cine/` | La película antigua, los bandidos y los créditos |
| `nova/` | La supernova |
| `sabana/` | La Sabana y el Rey León |
| `ciudad/` | La gran ciudad por zonas, sus puzles y tiendas, y la isla |
| `dev/` | El modo Developer (la D) |
| `editor/` | El editor de mapas de El Centro y las herramientas que montan la plaza |
| `audio/` | Canciones |

Para retomar el proyecto en otra conversación, empieza por `CONTEXT.md`.

## Probarlo en el ordenador
Hace falta un servidor local, porque carga archivos aparte:

```
python3 -m http.server
```

Y abre `http://localhost:8000`.

## Jugar en línea
Con GitHub Pages activado (Settings → Pages → rama `main`, carpeta `/`), el juego queda en `https://oierbeast.github.io/the-kinghts-journey/`.
