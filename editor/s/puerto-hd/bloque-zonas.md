## 6. Zonas de ciudad: diseño y construcción (El Centro y El Puerto)

### Estado
- El Centro: el juego es PLANO (plano H). Las cotas 0/1/2 y sus E1–E6 son solo diseño (`editor/s/centro-plano/`), sin implementar y sin aprobar.
- El Puerto: implementado en `ciudad/puerto/`, sin vale todavía. Manda `puerto-nav.json`.

### Diseño
- Desniveles claramente más altos que el caballo. Nada de cuadrícula simétrica.
- Se mantienen los establecimientos fijos de El Centro (Cine Jaque al Rey, Pizza, Skins, Teatro, Hotel, Donut, Rey). No moverlos, quitarlos ni renombrarlos sin permiso.
- Sin blanco puro (#FFFFFF) en arte, luces ni bocadillos: usar marfil (#F0E8D2). Las luces son halos cálidos que no queman la escena.
- En el juego no salen marcas de depuración: ni rótulos E#/P#/INICIO/SALIDA, ni polígonos, rejillas o puntos de colores. Solo en planos.
- Personajes y adornos no tapan al caballo, las escaleras ni los pasos, y no cambian sus colisiones.

### Cotas
- El Puerto (0 = agua, 5 = calle):
  - 5 ciudad · 4 rellano_alto · 3 rellano_oeste, rellano_este
  - 2 plaza, arco, malecon_este, patio_grua, puente, faro
  - 1 malecon_bajo, muelle_este, rellano_faro
  - 0 grada, muelle_oeste, muelle_central, embarcadero_faro
- El Centro (propuesta): 0 calle y plaza de la fuente · 1 (+120 px) terraza del cine · 2 (+300 px) terraza alta.

### Nombres
- `E#` = conector entre dos cotas, en los dos sentidos, numerado por zona. Define `alto` y `bajo`. Solo se cambia de cota por un `E#`.
- `INICIO` = `spawn` · `SALIDA` = `salida` (con radio).
- `P1`/`P2` = puntos de control.
- Excepción actual: en `puerto-nav.json`, `P1_paso_cadena` y `P2_paso_muelle_este` son PASOS (conectores), no puntos de control. No renombrarlos sin permiso; en zonas nuevas no usar `P#` para pasos.
- `foreground` = capa de oclusión (`foreground.webp` + `oclusores`, cada uno con su línea `base` y sus `zonas`). El caballo se tapa solo si sus pies quedan por detrás de esa línea.
- Todo personaje u objeto nuevo lleva: zona o cota, punto de los pies, base de oclusión y radio de bloqueo.

### Flujo obligatorio antes de tocar código
1. Concepto: propuesta de volumen, reparto y ambiente. Esperar el visto bueno.
2. Plano cenital o técnico: cotas, bloqueos, E#, INICIO, SALIDA, P#, oclusiones. Comprobar que todo es alcanzable y que sin escaleras no se cambia de cota. Esperar el visto bueno.
3. Implementación en una copia de prueba. Enseñarla y decir qué no se ha probado.
4. Al juego y a GitHub solo con «Ya», «vale» o similar.

Un visto bueno vale solo para el paso que se ha enseñado.
