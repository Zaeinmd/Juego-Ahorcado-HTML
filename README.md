# Juego del Ahorcado 

El programa desafía el conocimiento del usuario mediante una mecánica de "juego infinito", donde cada acierto genera una nueva palabra de forma automática para construir una racha de victorias.

Este proyecto demuestra la implementación de lógica de estados, manejo dinámico del DOM y una separación clara de responsabilidades entre la estructura, el diseño y la lógica del programa.

---

## Capturas de Pantalla

### Pantalla de Bienvenida:
![Pantalla de Bienvenida](screenshots/Interfaz.png)

### Gameplay en Acción: 
![Gameplay en Acción](screenshots/Juego.png)

### Pantalla de derrota:
![Pantalla de derrota](screenshots/Finalizado.png)

---

## Características Principales

* **Control por Movimiento:** El pingüino se desplaza inclinando el teléfono hacia los lados o adelante/atrás.
* **Movimiento Suave (Lerp):** Implementación de interpolación lineal para evitar movimientos bruscos y dar una sensación de fluidez.
* **Sistema de Vidas:** El jugador cuenta con 3 vidas para intentar superar los niveles.
* **Niveles Infinitos:** Generación aleatoria de obstáculos (estrellas) y meta (bandera). La dificultad aumenta en cada nivel.
* **Diseño Estético:** Paleta de colores basada en tonos pastel (azules, grises y negros) inspirada en el hábitat ártico.

---

## Características Principales

* **Modo Racha:** A diferencia de las versiones tradicionales, al adivinar una palabra el sistema carga inmediatamente un nuevo desafío, manteniendo la motivación del jugador.
* **Banco de Datos Extenso:** Contiene un total de 200 palabras distribuidas equitativamente en cuatro categorías:
    * **Tecnología:** Hardware y dispositivos modernos.
    * **Animales:** Enfocado en diversas razas de perros y bienestar animal.
    * **Hogar:** Objetos y mobiliario de uso cotidiano.
    * **Programación:** Conceptos técnicos y lenguajes de desarrollo.
* **Sistema de Pistas:** Cada palabra incluye una descripción contextual para asistir al usuario.

---

## Requisitos Técnicos

* **HTML5:** Estructura semántica del lienzo (Canvas) y los contenedores de pantalla.
* **CSS3:** Estilos avanzados con variables, degradados radiales y diseño responsivo.
* **JavaScript (ES6+):** Lógica del motor del juego, gestión de eventos y banco de datos.

---

## Estructura del Proyecto

* `index.html`: Define las tres pantallas principales (Inicio, Juego y Resultado).
* `style.css`: Controla la identidad visual del proyecto, asegurando la legibilidad y el contraste.
* `script.js`: Contiene el banco de palabras y la lógica que permite el flujo continuo del juego.

---

## Cómo Correr el Proyecto

1.  Asegúrate de tener los archivos `index.html`, `style.css` y `script.js` en la misma carpeta.
2.  Abre el archivo `index.html` en cualquier navegador web moderno (Puedes correrlo por una terminal en Linux *xdg-open index.html* ).
3.  Selecciona una categoría en la pantalla de bienvenida para iniciar tu racha.
4.  Utiliza el teclado virtual para adivinar las letras. Si fallas 6 veces, el juego terminará y mostrará tu puntaje final.

---

## Créditos e Imágenes

* **Código y Lógica:** Propiedad intelectual de **Zaeinmd Navarrete Marin**.
* **Derechos de Imagen:** Cualquier recurso visual externo utilizado pertenece a sus respectivos autores y se incluye con fines puramente demostrativos dentro del contexto del proyecto.

---

## Autor

**Zaeinmd Navarrete Marin**
*Ingeniería en Computación*
[namz040826@gs.utm.mx](mailto:namz040826@gs.utm.mx)

---