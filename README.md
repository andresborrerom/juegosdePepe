# Juegos Locos de Pepe

La app con los juegos que hacemos Pepe (9 años, diseñador jefe), Andrés y Claude.

**Jugar en internet:** https://andresborrerom.github.io/juegosdePepe/

## ¿Cómo hacemos los juegos?

Los hacemos con **HTML + JavaScript**, el mismo lenguaje de las páginas web.
Su gran ventaja: **el mismo juego funciona en PC, iPad y iPhone sin cambiar
nada**. La app se instala en la pantalla de inicio como cualquier otra.

Cómo está organizado:

| Archivo o carpeta | Qué es |
|-------------------|--------|
| `index.html` | El menú de la app "Juegos Locos de Pepe", con una tarjeta por juego |
| `rompe-ladrillos/` | Juego 1: el balón rebota en la barrita y rompe ladrillos |
| `iconos/` | El icono de la app (balón sobre franjas blaugrana) |
| `manifest.json` y `sw.js` | Lo que hace que la web se comporte como app y funcione sin internet |
| `.github/workflows/pages.yml` | Publica la app automáticamente cada vez que subimos cambios |

Para agregar un juego nuevo: se crea una carpeta con su `index.html` y se
añade una tarjeta en el `index.html` del menú.

## Instalar la app en el iPhone o el iPad

1. Abre https://andresborrerom.github.io/juegosdePepe/ en **Safari**.
2. Toca el botón **Compartir** (el cuadrado con la flecha hacia arriba).
3. Toca **"Añadir a pantalla de inicio"** y luego **Añadir**.
4. Aparece el icono "Juegos Locos" junto a las demás apps. Se abre a pantalla
   completa y funciona aunque no haya internet.

Cuando subimos una versión nueva, basta con abrir la app con internet y la
próxima vez ya tiene los cambios.

## Jugar en la PC

Abre la misma dirección en el navegador, o haz doble clic en el archivo
`index.html` del repositorio.

## Rompe Ladrillos (edición Pepe)

- El balón es de fútbol y la barrita lleva la camiseta del Barça.
- Cada nivel es un país que Pepe ha visitado, con los ladrillos en los colores
  de su bandera: Italia, Grecia, Alemania, Francia, Bélgica, España, China y
  Suiza. Cada país va un poquito más rápido.
- 3 capas de 8 ladrillos por país. Cada ladrillo vale 10 puntos y terminar un
  país da 50 de bono.
- El balón rebota en la barrita según **dónde la golpea** (centro = sube recto,
  orilla = sale inclinado), según **hacia dónde se mueve la barrita** (lo
  empuja) y **cada rebote va un poquito más rápido**.
- Si el balón se cae, pierdes una vida. Hay 3 vidas.
- Ladrillos especiales (ideas de Pepe):
  - Corazón con borde dorado, 2 por país: al romperlo ganas una vida.
  - Flechas con borde azul, 2 por país: la barrita se vuelve más grande.
  - Calavera con borde rojo: ladrillo malo. La barrita se encoge y el balón se
    acelera. Solo aparecen algunas veces (en la mitad de los países, más o
    menos), y cuando aparecen son 2.
  - Al perder una vida, la barrita vuelve a su tamaño normal.

Controles:
- **PC:** ratón o flechas para mover, clic o espacio para lanzar.
- **iPhone / iPad:** arrastra el dedo para mover, toca para lanzar.

Para cambiar el juego, abre `rompe-ladrillos/index.html` y busca la sección
**"Configuración del juego"**: ahí están los países, los colores, la velocidad,
las vidas y el número de filas.
