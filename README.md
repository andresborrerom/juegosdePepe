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
| `cuida-al-bebe/` | Juego 2: el bebé gatea hacia los peligros y hay que rescatarlo |
| `guardian-de-llamas/` | Juego 3: alimenta las llamas y espanta a los bandidos con armas locas |
| `cocina-de-pepe/` | Juego 4: cocina para los clientes y compra ingredientes nuevos |
| `calcetin-navideno/` | Juego 5: atrapa trofeos con un calcetín del Barça, sin tocar las bombas |
| `ninos-al-colegio/` | Juego 6: tipo Lemmings, lleva a los niños del colegio hasta la salida |
| `embolille/` | Juego 7: batalla de siete contra siete, contra la máquina o contra un amigo |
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

## Cuida al Bebé (idea de Pepe)

- Eres el niñero. El bebé gatea desde la alfombra hacia uno de los peligros de
  la casa. Se empieza con 4 (la ventana, el enchufe, la estufa y la escalera) y
  cada 3 rescates se despierta uno nuevo: la puerta de la calle, la piscina,
  las tijeras y la bañera. En total son 8.
- El perro de la familia es aliado: ronda alrededor de la alfombra y, si el
  bebé pasa cerca, va por él y lo empuja de vuelta. Es más lento que el niñero
  y después de cada ayuda descansa 6 segundos, así que ayuda pero no hace el
  trabajo solo.
- Corre hasta el bebé y tócalo para llevarlo de vuelta a la alfombra. Cada
  rescate vale 1 punto y el bebé gatea un poquito más rápido la próxima vez.
- El rescate solo cuenta cuando el bebé ya salió de la alfombra, y el bebé casi
  siempre se va hacia el peligro que queda más lejos del niñero. Así no sirve
  quedarse parado en el medio.
- Si el bebé llega a un peligro, se pone a llorar y pierdes un corazón. Con
  3 corazones perdidos, llega mamá y termina el juego.
- De vez en cuando aparece un biberón: si lo recoges, ganas una vida.

Controles:
- **PC:** el niñero corre hacia el ratón, o se mueve con las flechas.
- **iPhone / iPad:** el niñero corre hacia donde pones el dedo.

Los números para cambiar (velocidad del bebé, cuánto acelera, vidas, qué tan
seguido salen biberones) están en la sección **"Configuración del juego"** de
`cuida-al-bebe/index.html`.

## Guardián de Llamas (idea de Pepe)

- Tienes 3 llamas en un corral. Cada una tiene una barra de hambre que baja con
  el tiempo. Para darle comida a una llama, tócala (o haz clic sobre ella)
  estando a 1 metro de ella. Si estás más lejos, el guardián corre hacia la
  llama y avisa. Si una llama se queda sin comida, se va triste.
- Los bandidos entran por los bordes, agarran una llama y corren a llevársela.
  Si salen de la pantalla con ella, la pierdes. Si pierdes las 3, se acaba.
- Cada bandido que espantas hace que los siguientes vengan un poco más rápido
  (el marcador muestra "Rapidez x1.0, x1.3..."), hasta casi la velocidad del
  guardián. El perro siempre es más rápido que ellos.
- Espántalos lanzándoles cosas: el disparo apunta solo al bandido más cercano,
  pero solo alcanza 3 metros. Alrededor del guardián se ven dos círculos: el
  pequeño verde es 1 metro (alimentar) y el grande blanco es 3 metros (lanzar).
  Un "metro" del juego son 70 píxeles, más o menos lo que mide el guardián.
- El mapa es más grande que la pantalla: la cámara sigue al guardián y en la
  barra de arriba hay un mini-mapa con las llamas, los bandidos y la laguna.
- En la laguna, pegada al corral a la derecha de las llamas, hay peces gigantes. Si te quedas quieto en
  la orilla, lanzas la caña. Cuando la boya se hunde y dice "¡PICÓ!", toca
  rápido para atraparlo: da 30 puntos y lo cargas sobre la cabeza. El siguiente
  toque lo lanza como súper arma: atraviesa y espanta a todos los bandidos que
  toca.
- Cada 4 bandidos espantados consigues un arma más loca, y los bandidos se
  vuelven un poco más rápidos y numerosos:
  1. Tomates
  2. Globos de agua (salpican a los bandidos cercanos)
  3. Bolas de nieve (salen de a 2)
  4. Cañón de confeti (salen de a 3)
  5. Lanza-pasteles (grandes, rápidos y salpican mucho)
- Hay un perro guardián junto al corral (el perro negro de la familia, con su
  placa verde de hueso): cuando está despierto ataca solo a los bandidos de
  todo el mapa durante 10 segundos (primero a los que llevan una llama), y
  luego se duerme otros 10 segundos donde esté. Sobre él hay una barrita que
  muestra cuánto le falta.
- Cada 15 bandidos espantados llega un ayudante (hasta 3). Persiguen a los
  bandidos por todo el mapa (primero a los que llevan una llama), les lanzan
  tomates y, si los alcanzan, los espantan del susto. Cuando no hay bandidos
  vuelven a su esquina del corral.

Controles:
- **PC:** el guardián corre hacia el ratón; clic o espacio para lanzar.
- **iPhone / iPad:** arrastra el dedo para correr; un toque corto para lanzar.

Los números (velocidades, cada cuántos bandidos hay arma nueva, cuánto dura el
hambre) están en la sección **"Configuración del juego"** de
`guardian-de-llamas/index.html`.

## La Cocina de Pepe (idea de Pepe)

- Tienes la cocina de tu casa. Llegan clientes (hasta 3 en fila) y cada uno
  pide platos. Al principio piden uno; cuando ya vendiste varios, piden hasta
  3 seguidos (la burbuja muestra "+2" si quedan más). Se atiende primero al de
  la flecha amarilla.
- Para cocinar, toca los ingredientes del estante en el orden que muestra el
  plato. Si tocas uno equivocado, el plato se arruina y empiezas de nuevo.
  Al completarlo se entrega solo y el cliente paga (con propina si fuiste
  rápido).
- Con la plata, abre la Tienda y compra ingredientes. Cada ingrediente nuevo
  desbloquea platos que pagan más. Se empieza con pan y mantequilla, y se
  llega hasta la pizza de todo.
- Cada cliente tiene una barra de paciencia. Si se acaba, se va enojado y
  pierdes un corazón. Con 3 corazones perdidos, cierras la cocina. Los clientes
  siguen esperando mientras tienes la tienda abierta.
- El perro es aliado: tócalo y hace reír al cliente más impaciente, que
  recupera toda su paciencia. Luego descansa 10 segundos.
- Se guarda el récord de plata en el dispositivo.

Controles:
- **iPhone / iPad / PC:** todo se hace tocando o con clic.
- **Teclado:** números 1 a 9 para los ingredientes, T abre la tienda, P manda
  al perro, Retroceso tira el plato.

Los números (paciencia, cuánto tardan los clientes, precios de ingredientes y
platos, recetas) están en la sección **"Configuración del juego"** de
`cocina-de-pepe/index.html`. Agregar un plato nuevo es una sola línea en la
lista de PLATOS.

## Calcetín Navideño, edición Barça (idea de Pepe)

- Mueves un calcetín navideño con los colores del Barça por abajo de la
  pantalla y atrapas los trofeos que caen: balón (1 punto), medallas (2),
  copa y corona (3) y el Balón de Oro (5). Los más valiosos caen menos.
- Cada 20 puntos subes de nivel: todo cae más rápido y hay más bombas.
- Las bombas son escudos del Madrid (blancos, con corona). Si atrapas uno,
  ¡BOOM!: tus puntos y tu nivel vuelven a cero y la pantalla se limpia para
  empezar de nuevo.
- El escudo azul cae de vez en cuando y te protege de una bomba.
- Al subir de nivel, Ronaldinho, Messi y Neymar salen a celebrar con la
  camiseta del Barça. Si ponen una foto llamada `celebracion.jpg` en la
  carpeta `calcetin-navideno/`, el juego muestra esa foto en vez de los
  muñequitos.
- Se guarda el récord en el dispositivo.

Controles:
- **iPhone / iPad:** arrastra el dedo para mover el calcetín.
- **PC:** mueve el ratón o usa las flechas.

Los números (puntos por nivel, velocidad, cuántas bombas caen, los trofeos y
sus puntos) están en la sección **"Configuración del juego"** de
`calcetin-navideno/index.html`.

## Niños al Colegio (idea de Pepe, inspirado en Lemmings)

- Los niños, con camiseta rosada y pantaloneta azul, salen de la casa y
  caminan derecho sin pensar. Se caen por los huecos, se mojan en el agua y
  rebotan en las paredes. Hay que llevar a suficientes hasta el colegio.
- Tú no los mueves: eliges un oficio abajo y tocas a un niño:
  - 🚧 Bloquear: se para y los demás dan la vuelta. Tócalo otra vez para
    que vuelva a caminar.
  - ⛏ Cavar: hace un hueco hacia abajo. En el acero no se puede.
  - 🧱 Construir: pone 12 ladrillos y hace una escalera.
  - ☂ Paracaídas: cae despacio; sin él, una caída grande los manda a casa.
- Cada nivel tiene una cantidad limitada de cada oficio.
- Hay 3 niveles: El puente, El túnel y El río grande. Los botones de abajo
  permiten acelerar (⏩) y reiniciar el nivel (↻).

**Para que Pepe diseñe niveles**: en `ninos-al-colegio/index.html`, la lista
NIVELES tiene cada nivel dibujado con letras, 30 columnas por 35 filas:
`#` tierra, `=` acero, `~` agua, `E` la casa, `S` el colegio y espacio para el
aire. Se copia un nivel, se cambian las letras y los oficios, y listo.

## Embolille (idea de Pepe)

- Dos equipos, Mango y Mora, con los mismos siete personajes. En el carril hay
  un círculo: avanza hacia la meta del equipo que tenga más gente adentro. Si
  llega al otro lado, ese equipo gana. A los 3 minutos gana el que vaya más
  adelante.
- Al tocar Jugar se escoge Máquina o Amigo. Con un amigo, juegan los dos en la
  misma pantalla. Contra la máquina hay tres niveles: Fácil, Normal y Difícil.
- Siempre pelean los siete, pero tú manejas solo a los que ya desbloqueaste. Se
  empieza con el puerco espín. Cada personaje ataca y tiene un poder:
  1. Puerco espín: lanza púas y se hace bolita
  2. Thor: lanza chispas y hace una tormenta de rayos (80 monedas)
  3. Inventor: va a caballo, tira tuercas y arma catapultas (200)
  4. Rockero: lanza ondas y deja mareados a los enemigos (400)
  5. Búfalo: da cabezazos y embiste a todos (650)
  6. Cocinero: tira tomates y cura a su equipo con comida (950)
  7. Teletransportador: aparece detrás de un enemigo y lo golpea (1400)
- Monedas: 10 por cada enemigo que tumbas, 2 si lo tumba tu equipo, 30 por
  ganar y 10 por perder.
- Las monedas y los personajes se guardan en el dispositivo.

Controles:
- **iPhone / iPad:** palanca a la izquierda y botones de Atacar y Poder a la
  derecha. Con un amigo, cada uno tiene los suyos.
- **PC contra la máquina:** flechas o WASD para moverse, espacio para atacar y
  E para el poder.
- **PC con un amigo:** el jugador 1 usa WASD, F y G. El jugador 2 usa las
  flechas, K y L.

Los números (precios, vida, velocidad, monedas y niveles) están en las listas
CH, PAY y LEVEL, al principio de `embolille/index.html`.
