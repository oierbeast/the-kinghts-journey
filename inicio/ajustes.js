/* ===== Ajustes de la animacion de la pantalla principal =====
   Cambia un numero, guarda y recarga. Con Developer encendido puedes moverlos en directo desde la "D" de la pantalla principal. */
window.INICIO_AJUSTES={
 orden:['jardin','navidad','desierto','lava','espacio','islas'], // quita o cambia de sitio los que quieras
 duracion:8,        // segundos en cada escenario
 fundido:1,         // segundos del fundido entre uno y otro
 velocidad:1,       // velocidad de todo el avance (1 = normal)
 capas:{cielo:.015,lejos:.10,medio:.34}, // parallax: cuanto se mueve cada capa respecto al suelo (el suelo es 1)
 aplastado:1,       // 0 = nada, 1 = tortita, 1.3 = locura
 salto:1,           // altura del salto
 colinas:1,         // altura de las colinas (0 = suelo plano)
 olas:1,            // altura del mar
 olaGrande:6.5,     // cada cuantos segundos llega una ola grande
 viento:1,          // fuerza del viento en el barco y en la arena
 particulas:1,      // cantidad de nieve, arena, brasas, polvo...
 // lo propio de cada escenario
 mundos:{
  jardin:{colinas:32,paso:154,salto:108,aire:.70,suelo:.46},
  navidad:{colinas:33,paso:148,salto:104,aire:.70,suelo:.46},
  desierto:{colinas:40,paso:160,salto:112,aire:.72,suelo:.46},
  lava:{colinas:37,paso:156,salto:112,aire:.70,suelo:.46},
  espacio:{colinas:35,paso:104,salto:176,aire:1.75,suelo:.5}, // poca gravedad
  islas:{olas:15,paso:92}
 }
};
