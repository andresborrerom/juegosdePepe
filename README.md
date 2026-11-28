# Juegos de Pepe

Aquí vamos a guardar los juegos que hacemos Pepe, Andrés y Claude.

## ¿Cómo hacemos los juegos?

Los hacemos con **HTML + JavaScript**. Es el mismo lenguaje con el que están
hechas las páginas web, y tiene una gran ventaja: **el mismo juego funciona en
PC, iPad y celular sin cambiar nada**. Luego, cuando un juego nos guste, lo
convertimos en app con un icono en la pantalla de inicio.

Cada juego vive en su propia carpeta:

| Carpeta | Juego |
|---------|-------|
| `rompe-ladrillos/` | Una barrita, una bola y capas de ladrillos que hay que romper |

## ¿Cómo jugar?

### En la PC
Abre el archivo `index.html` del juego con doble clic (se abre en el navegador).
- Mueve la barrita con el **ratón** o con las **flechas** del teclado.
- Lanza la bola con un **clic** o con la **barra espaciadora**.

### En el iPad o el celular
Para que el juego llegue al iPad hay que "publicarlo" en internet (gratis, con
GitHub Pages). Una vez publicado:
1. Abre la dirección del juego en Safari (iPad / iPhone) o Chrome (Android).
2. Toca el botón de **Compartir** y luego **"Añadir a pantalla de inicio"**.
3. Aparece con su icono, como una app más, y se juega a pantalla completa.
- Mueve la barrita **arrastrando el dedo**. Toca la pantalla para lanzar la bola.

## Rompe Ladrillos - versión 1

Lo que ya hace:
- 3 capas de ladrillos de colores (8 por fila).
- La bola rebota en la barrita según **dónde la golpea** (centro = sube recto,
  orilla = sale inclinada), según **hacia dónde se mueve la barrita** (la
  empuja) y **cada rebote va un poquito más rápido**.
- Al subir rompe ladrillos y desaparecen. Cada ladrillo vale 10 puntos.
- Si la bola se cae por abajo, pierdes una vida. Hay 3 vidas.
- Si rompes todos los ladrillos, ganas.

Para cambiar el juego, abre `rompe-ladrillos/index.html` y busca la sección
**"Configuración del juego"**: ahí están los números para cambiar el número de
filas, los colores, la velocidad de la bola, las vidas, etc.
