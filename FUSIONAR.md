> **Cumplido el 30-12-2026: ya está dentro de `main`.** Queda solo de referencia (los 11 personajes del sueño); lo que manda es `CONTEXT.md`.

# Para Claude Code: qué trae la rama `centro` y cómo juntarla

**30-12-2026.** Esta rama sale de `main` en el commit `950099a` («Charlas de cerca: ya no aparece nuestro caballo»). Nada de esto está en `main` todavía. Sirve para juntar esta versión con la de otro chat sin perder nada de ninguna de las dos.
Lee también `CONTEXT.md` (cómo es el juego entero). Este archivo se puede borrar cuando esté juntado.

## Reglas de Oier
- No subir nada a `main` hasta que él lo diga. Nunca `--force`. No borrar archivos sin preguntar.
- Hablarle en español, corto y directo, y decir qué no se ha probado.

## Cómo juntar
```
git fetch origin
git switch -c union-centro origin/main     # o la rama del otro chat
git merge --no-commit origin/centro
git diff --name-only --diff-filter=U       # lo que choca
```
1. Si hay cambios sin guardar del otro chat, guárdalos antes en un commit de su rama.
2. Los archivos **nuevos** de esta rama entran tal cual. Solo pueden chocar los ocho **modificados** (tabla de abajo).
3. En un choque quédate con **las dos** partes: busca el texto de la columna «qué cambia» y vuelve a ponerlo sobre la versión del otro. No elijas un archivo entero.
4. `index.html` pesa casi 6 MB y tiene líneas larguísimas: git marcará una línea entera como choque aunque solo cambie un trozo. No lo abras entero; cambia el trozo con un script (`replace` exacto, comprobando que aparece una sola vez).
5. En la lista de cargas de `index.html`, si los dos habéis tocado el mismo `.js`, súbele el `?v=` por encima de los dos números. Si no, el navegador usa el viejo.
6. `node --check` a cada `.js` cambiado y pasa las pruebas del final. Enséñaselo a Oier antes de llevarlo a `main`.

## Qué hay de nuevo

### 1. Gente del sueño en la ciudad (11 personajes)
La idea, en palabras de Oier: te los imaginas como en el sueño, cierras los ojos y al abrirlos los ves normales, un punto intermedio entre el personaje y una pieza corriente.
Orden de la primera charla: el que te imaginas → a pantalla entera quién era en la campaña → se cierran los ojos → el normal, con la foto del sueño en la esquina → aviso «Recuerdo n de 11» y 10 monedas. Desde entonces en el mapa y en las charlas sale siempre el normal. Con los 11 hay una charla final corta.

| clave | en la ciudad | en el sueño | sitio |
|---|---|---|---|
| `viejo` | Don Fausto, vende paraguas | Rey Viejo | Distrito |
| `peones` | Los del abrigo, dos peones | Los Dos Peones | Distrito |
| `metal` | Brasas, músico | Metalero | Distrito |
| `pingu` | Pío, heladero | Pingüino perdido | Parque |
| `rudo` | Rudi, skater | Gamberro (el reno) | Parque |
| `laika` | el perro, uno de la calle | Laika | Parque |
| `alien` | Ojales, buzo | Alien | Puerto |
| `mex` | Don Siesto, pescador | El Bigotes | Puerto |
| `momia` | Tomás, vendado | Momia | Puerto |
| `mimo` | el mimo | El rey en blanco y negro | Centro |
| `cebra` | Rayan, con sueño | Cebra | Centro |

- Todo está en `ciudad/ecos.js` (`CIUECOS`): sitio, frases, voz. Para añadir uno, otra entrada en `E`.
- Dibujos: `ciudad/charlas/e-<k>.webp` y `ciudad/pers/e-<k>.webp` (como te lo imaginas); los mismos con `r-` (el normal); `ciudad/ecos/s-<k>.webp` (en el sueño). En El Centro, en el mapa: `ciudad/vec/26` y `27` (imaginados), `28` y `29` (normales).
- El león se quitó: Oier dijo que sobraba. El caballo fantasma que flotaba por El Distrito también: ahora es Don Fausto. **No los vuelvas a poner al juntar.**

### 2. El Centro
- `ciudad/plaza/vecinos.js`: charlas de cerca de los 21 vecinos, Vera (taquilla) y Don Massimo (pizzería).
- `ciudad/plaza/cartelera.js` y `ciudad/plaza/cine/`: cartelera con cinco películas.
- `ciudad/plaza/pizza.js` y `ciudad/plaza/pizza/`: HorsePizza, trabajo de minijuego que da monedas.
- `ciudad/metro/`: plano del metro para elegir a dónde ir (botón verde M).
- Taxi: los mapas antiguos están **bloqueados** hasta que Oier avise. Se abren con `TXBLO=false` en `index.html`.

## Archivos que ya existían y cambian (aquí puede haber choques)

| archivo | qué cambia |
|---|---|
| `index.html` | 1) en `CIUG=Promise.all([…])` se cargan `plaza/vecinos.js`, `ecos.js`, `plaza/cartelera.js`, `plaza/pizza.js` y `metro/metro.js`, todos **después** de `charlas.js` y **antes** de `hd.js`, y suben varios `?v=`; 2) el taxi: `const TXBLO=true`, las frases `blo:` de `TXF`, `&&!TXBLO` en los botones y `if(TXBLO){di(de(TXF.blo));return}` |
| `ciudad/charlas.js` | cada línea de charla admite un cuarto dato, el recuerdo `{im,fo,y,n,m,e,r}`; funciones `sueno`, `ojos` (párpados), `normal` y `foto`; estilos `.su`, `.pa`, `.de`, `.po` |
| `ciudad/hd.js` | `charlaA`: si el personaje tiene `eco`, abre `CIUECOS.habla` y cambia su dibujo al normal; brillo cada 2,4 s en los que no has descubierto (`ECT`); botón del metro |
| `ciudad/distrito/distrito.js` | fuera el fantasma `viejo` de `pers`; entra `...CIUECOS.en('distrito')`; al hablar con Don Fausto se cumple `resto(A,'viejo')`; metro |
| `ciudad/parque/parque.js`, `ciudad/puerto/puerto.js` | `...CIUECOS.en('parque')` / `en('puerto')` al principio de `pers` |
| `ciudad/plaza/plaza.js` | `VEC` con 25 a 29; los dos dobles se ponen cerca de la entrada y no andan; al tocarlos tienen preferencia (`e.n>25`); `cercaDe` abre las charlas; puertas de cine y pizzería abren lo de dentro (`entra(…,medio,…)`); metro |
| `CONTEXT.md` | tabla de archivos y estado |

Lo guardado en el navegador es nuevo y no choca con lo de antes: `tkj_ecos` (recuerdos), `tkj_cine`, `tkj_pizza`. `tkj_ciudad` (historia) no cambia de formato.

Lista completa: `git diff --stat 950099a origin/centro`

## Qué comprobar al acabar
1. El Distrito, El Parque y El Puerto abren, y sale un personaje de cada (por ejemplo Don Fausto, el perro y Ojales): charla, ojos, versión normal y aviso.
2. Sales y vuelves a entrar: siguen siendo los normales.
3. El Centro: el mimo, un vecino, el cine, la pizzería y el metro.
4. El taxi dice que los mapas están cortados.
5. La historia entera sigue pasando. En el paso del Distrito, hablar con Don Fausto cuenta como el recuerdo `viejo`.

## Probado y sin probar
- Probado en Chrome automático, sin errores: los 11 en tamaño móvil y ordenador, que al volver sigan siendo los normales, y la historia entera en móvil.
- Sin probar: un móvil de verdad, el sonido, y la historia entera en ordenador con los 11 personajes puestos.
