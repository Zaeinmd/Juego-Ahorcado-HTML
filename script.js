const gameData = {
    TECNOLOGIA: [
        { word: "MICROCHIP", hint: "Pequeño circuito integrado de silicio." },
        { word: "TECLADO", hint: "Periférico de entrada con muchas teclas." },
        { word: "MONITOR", hint: "Pantalla donde ves la interfaz." },
        { word: "IMPRESORA", hint: "Pasa tus documentos al papel." },
        { word: "ESCANER", hint: "Digitaliza documentos físicos." },
        { word: "ROUTER", hint: "Dispositivo que reparte el internet." },
        { word: "SERVIDOR", hint: "Computadora que almacena datos de webs." },
        { word: "TABLETA", hint: "Dispositivo táctil más grande que un celular." },
        { word: "PROCESADOR", hint: "El cerebro de cualquier ordenador." },
        { word: "BATERIA", hint: "Almacena energía para dispositivos portátiles." },
        { word: "AUDIFONOS", hint: "Para escuchar música de forma privada." },
        { word: "MEMORIA", hint: "Donde se guardan los datos temporalmente." },
        { word: "DRONE", hint: "Vehículo aéreo no tripulado." },
        { word: "SATELITE", hint: "Objeto en el espacio para comunicación." },
        { word: "ANTENA", hint: "Recibe y envía señales de radio." },
        { word: "SENSOR", hint: "Detecta cambios en el entorno." },
        { word: "ROBOT", hint: "Máquina programada para tareas automáticas." },
        { word: "PANTALLA", hint: "Superficie donde se proyectan imágenes." },
        { word: "MICROFONO", hint: "Convierte el sonido en señal eléctrica." },
        { word: "CAMARA", hint: "Captura imágenes y videos." },
        { word: "FIBRA", hint: "Cable de vidrio para internet veloz." },
        { word: "BLUETOOTH", hint: "Conexión inalámbrica de corto alcance." },
        { word: "WIFI", hint: "Red inalámbrica para navegar." },
        { word: "PIXEL", hint: "Punto más pequeño de una imagen digital." },
        { word: "BINARIO", hint: "Lenguaje de ceros y unos." },
        { word: "HARDWARE", hint: "Parte física de una computadora." },
        { word: "FIRMWARE", hint: "Software grabado en el hardware." },
        { word: "GIGABYTE", hint: "Unidad de medida de datos." },
        { word: "SISTEMA", hint: "Conjunto de componentes que trabajan juntos." },
        { word: "PORTATIL", hint: "Ordenador que puedes llevar contigo." },
        { word: "CIRCUITO", hint: "Camino por donde fluye la electricidad." },
        { word: "DISCO", hint: "Lugar de almacenamiento permanente." },
        { word: "FUENTE", hint: "Suministra energía a los componentes." },
        { word: "VENTILADOR", hint: "Evita que los componentes se calienten." },
        { word: "TECNOLOGIA", hint: "Aplicación de conocimientos científicos." },
        { word: "CELULAR", hint: "Teléfono móvil moderno." },
        { word: "ALTAVOZ", hint: "Reproduce sonido a gran volumen." },
        { word: "CABLE", hint: "Conductor de electricidad o datos." },
        { word: "MOUSE", hint: "Ratón para mover el cursor." },
        { word: "USB", hint: "Puerto estándar de conexión." },
        { word: "MODEM", hint: "Modula la señal de internet." },
        { word: "CARGADOR", hint: "Recupera la energía de la batería." },
        { word: "SMARTWATCH", hint: "Reloj inteligente." },
        { word: "CONSOLA", hint: "Aparato para videojuegos." },
        { word: "MANDO", hint: "Control para jugar videojuegos." },
        { word: "CHIP", hint: "Sinónimo de circuito integrado." },
        { word: "PLACA", hint: "Base donde se conectan piezas." },
        { word: "SOFTWARE", hint: "Parte lógica de un sistema." },
        { word: "APP", hint: "Aplicación para móviles." },
        { word: "RELOJ", hint: "Dispositivo para medir el tiempo." }
    ],
    ANIMALES: [
        { word: "LABRADOR", hint: "Perro muy activo y amigable." },
        { word: "TERRANOVA", hint: "Perro rescatista de agua gigante." },
        { word: "CHIHUAHUA", hint: "Pequeño con gran personalidad." },
        { word: "DALMATA", hint: "Blanco con muchas manchas negras." },
        { word: "HUSKY", hint: "Perro de nieve con ojos azules." },
        { word: "BOXER", hint: "Fuerte, juguetón y de hocico chato." },
        { word: "BEAGLE", hint: "Sabueso pequeño de grandes orejas." },
        { word: "PASTOR", hint: "Raza alemana de gran inteligencia." },
        { word: "ROTTWEILER", hint: "Protector, negro con manchas fuego." },
        { word: "CANICHE", hint: "Elegante con pelo muy rizado." },
        { word: "GOLDEN", hint: "Retriever de pelaje dorado." },
        { word: "BULLDOG", hint: "Raza robusta y muy tranquila." },
        { word: "PUG", hint: "Pequeño, arrugado y muy carismático." },
        { word: "PITBULL", hint: "Atlético, fuerte y de gran lealtad." },
        { word: "DOBERMAN", hint: "Elegante, rápido y gran guardián." },
        { word: "MASTIN", hint: "Perro guardián de gran tamaño." },
        { word: "GALGO", hint: "El perro más veloz del mundo." },
        { word: "TERRIER", hint: "Grupo de razas pequeñas y valientes." },
        { word: "COLLIE", hint: "Famoso por su pelo largo y belleza." },
        { word: "COCKER", hint: "Orejas largas y pelo sedoso." },
        { word: "DANES", hint: "Llamado el Apolo de los perros." },
        { word: "AKITA", hint: "Raza japonesa de gran lealtad." },
        { word: "SHIBA", hint: "Perro japonés parecido a un zorro." },
        { word: "MALTES", hint: "Pequeño de pelo blanco como seda." },
        { word: "PEQUINES", hint: "Raza antigua de la realeza china." },
        { word: "POMERANIA", hint: "Pequeño con mucho pelaje esponjoso." },
        { word: "BERNARDO", hint: "Rescatista de montaña muy grande." },
        { word: "SAMOYEDO", hint: "Blanco puro, parece que sonríe." },
        { word: "BICHON", hint: "Pequeño, blanco y muy alegre." },
        { word: "SHARPEI", hint: "Famoso por sus muchas arrugas." },
        { word: "CHOWCHOW", hint: "Raza china con lengua azul." },
        { word: "BASSET", hint: "Cuerpo largo y patas muy cortas." },
        { word: "SCHNAUZER", hint: "Famoso por su barba y cejas." },
        { word: "PINSCHER", hint: "Pequeño, ágil y muy alerta." },
        { word: "WHIPPET", hint: "Parecido al galgo pero más pequeño." },
        { word: "TECKEL", hint: "Conocido como perro salchicha." },
        { word: "BORZOI", hint: "Galgo ruso de gran elegancia." },
        { word: "BOYERO", hint: "Perro de montaña suizo tricolor." },
        { word: "BASENJI", hint: "El perro que no ladra." },
        { word: "CORGI", hint: "Favorito de la reina, patas cortas." },
        { word: "PERRO", hint: "El mejor amigo del hombre." },
        { word: "CACHORRO", hint: "Perro en sus primeros meses." },
        { word: "RAZA", hint: "Grupo de perros con rasgos comunes." },
        { word: "COLLAR", hint: "Lo lleva el perro en el cuello." },
        { word: "CORREA", hint: "Para pasear al perro con seguridad." },
        { word: "ADOPCION", hint: "Dar un hogar a un perro sin casa." },
        { word: "VETERINARIO", hint: "Médico de los animales." },
        { word: "HUESO", hint: "Premio favorito para morder." },
        { word: "LADRIDO", hint: "Sonido característico del perro." },
        { word: "HUELLA", hint: "Marca que deja la pata en el suelo." }
    ],
    HOGAR: [
        { word: "SILLA", hint: "Mueble para sentarse." },
        { word: "MESA", hint: "Superficie para comer o trabajar." },
        { word: "CAMA", hint: "Lugar principal para dormir." },
        { word: "SOFA", hint: "Asiento cómodo para varias personas." },
        { word: "ESTANTE", hint: "Para colocar libros u objetos." },
        { word: "ARMARIO", hint: "Donde guardas toda tu ropa." },
        { word: "CAJON", hint: "Parte del mueble que se desliza." },
        { word: "PUERTA", hint: "Entrada a una habitación." },
        { word: "VENTANA", hint: "Abertura en la pared para ver fuera." },
        { word: "CORTINA", hint: "Tela que cubre las ventanas." },
        { word: "ALFOMBRA", hint: "Tejido que cubre el suelo." },
        { word: "ESPEJO", hint: "Superficie que refleja tu imagen." },
        { word: "CUADRO", hint: "Adorno pictórico en la pared." },
        { word: "RELOJ", hint: "Indica la hora en la casa." },
        { word: "LAMPARA", hint: "Aparato que da luz." },
        { word: "FOCO", hint: "Bombilla que genera iluminación." },
        { word: "ENCHUFE", hint: "Donde conectas tus aparatos." },
        { word: "COCINA", hint: "Lugar donde se preparan los platos." },
        { word: "HORNO", hint: "Para asar o cocinar a alta temperatura." },
        { word: "NEVERA", hint: "Mantiene la comida fresca." },
        { word: "MICRONDAS", hint: "Calienta comida en segundos." },
        { word: "LICUADORA", hint: "Para hacer jugos y batidos." },
        { word: "CAFETERA", hint: "Máquina para hacer café." },
        { word: "LAVADORA", hint: "Limpia la ropa automáticamente." },
        { word: "SECADORA", hint: "Quita la humedad de la ropa." },
        { word: "PLANCHA", hint: "Quita las arrugas de las prendas." },
        { word: "ASPIRADORA", hint: "Succiona el polvo del piso." },
        { word: "ESCOBA", hint: "Utensilio manual para barrer." },
        { word: "TOALLA", hint: "Para secarse después del baño." },
        { word: "SABANA", hint: "Tela que cubre el colchón." },
        { word: "MANTA", hint: "Para abrigarse en la cama." },
        { word: "ALMOHADA", hint: "Donde reposa la cabeza al dormir." },
        { word: "PERCHERO", hint: "Donde cuelgas los abrigos." },
        { word: "ZAPATERO", hint: "Mueble para guardar el calzado." },
        { word: "COMEDOR", hint: "Área de la casa para comer." },
        { word: "BAÑO", hint: "Lugar para el aseo personal." },
        { word: "PASILLO", hint: "Conecta las habitaciones." },
        { word: "TERRAZA", hint: "Espacio abierto en la casa." },
        { word: "JARDIN", hint: "Lugar exterior con plantas." },
        { word: "MACETA", hint: "Recipiente para las plantas." },
        { word: "FLORERO", hint: "Vaso para poner flores frescas." },
        { word: "TAPETE", hint: "Alfombra pequeña de entrada." },
        { word: "CUCHARA", hint: "Utensilio para comer sopa." },
        { word: "TENEDOR", hint: "Utensilio con púas para comer." },
        { word: "CUCHILLO", hint: "Se usa para cortar comida." },
        { word: "PLATO", hint: "Recipiente donde se sirve la comida." },
        { word: "VASO", hint: "Recipiente para beber líquidos." },
        { word: "SARTEN", hint: "Para freír alimentos." },
        { word: "OLLA", hint: "Para hervir agua o cocinar guisos." },
        { word: "JABON", hint: "Se usa para lavar y limpiar." }
    ],
    PROGRAMACION: [
        { word: "VARIABLE", hint: "Contenedor de un valor que cambia." },
        { word: "FUNCION", hint: "Bloque de código que realiza una tarea." },
        { word: "ARREGLO", hint: "Lista de elementos ordenados." },
        { word: "OBJETO", hint: "Entidad con propiedades y métodos." },
        { word: "BUCLE", hint: "Repite un código varias veces." },
        { word: "CONDICION", hint: "Decisión basada en verdadero o falso." },
        { word: "ALGORITMO", hint: "Pasos lógicos para una solución." },
        { word: "CODIGO", hint: "Texto que entiende la computadora." },
        { word: "SINTAXIS", hint: "Reglas de escritura del lenguaje." },
        { word: "COMPILADOR", hint: "Traduce el código antes de ejecutarlo." },
        { word: "INTERPRETE", hint: "Traduce el código mientras se ejecuta." },
        { word: "DEPURACION", hint: "Proceso de buscar y quitar errores." },
        { word: "MEMORIA", hint: "Donde el programa guarda sus datos." },
        { word: "CLASE", hint: "Plantilla para crear objetos." },
        { word: "INSTANCIA", hint: "Un objeto creado a partir de una clase." },
        { word: "METODO", hint: "Función que pertenece a un objeto." },
        { word: "HERENCIA", hint: "Pasar rasgos de una clase a otra." },
        { word: "INTERFAZ", hint: "Punto de conexión entre sistemas." },
        { word: "LIBRERIA", hint: "Conjunto de código prefabricado." },
        { word: "FRAMEWORK", hint: "Marco de trabajo para desarrollar." },
        { word: "REPOSITORIO", hint: "Lugar donde se guarda el proyecto." },
        { word: "COMMIT", hint: "Guardar cambios en el historial." },
        { word: "RAMA", hint: "Versión paralela del proyecto." },
        { word: "FUSION", hint: "Unir dos ramas de código." },
        { word: "CONFLICTO", hint: "Error al unir códigos diferentes." },
        { word: "FRONTEND", hint: "Parte visual que ve el usuario." },
        { word: "BACKEND", hint: "Lógica detrás que el usuario no ve." },
        { word: "SCRIPT", hint: "Archivo con instrucciones de código." },
        { word: "ESTILO", hint: "Define cómo se ve la página." },
        { word: "ETIQUETA", hint: "Elemento básico de HTML." },
        { word: "EVENTO", hint: "Acción como hacer clic en un botón." },
        { word: "CALLBACK", hint: "Función que se pasa como argumento." },
        { word: "PROMESA", hint: "Operación que terminará en el futuro." },
        { word: "ASINCRONO", hint: "Código que no espera a que otros terminen." },
        { word: "JSON", hint: "Formato ligero de intercambio de datos." },
        { word: "API", hint: "Interfaz de programación de aplicaciones." },
        { word: "BOOLEANO", hint: "Tipo de dato verdadero o falso." },
        { word: "ENTERO", hint: "Número sin decimales." },
        { word: "CADENA", hint: "Fragmento de texto en código." },
        { word: "NULL", hint: "Representa la ausencia de valor." },
        { word: "RECURSION", hint: "Función que se llama a sí misma." },
        { word: "IDENTACION", hint: "Espacios al inicio de una línea." },
        { word: "COMENTARIO", hint: "Nota para humanos dentro del código." },
        { word: "CONSTANTE", hint: "Valor que nunca cambia." },
        { word: "OPERADOR", hint: "Símbolo para hacer cálculos." },
        { word: "LOGICA", hint: "Base del razonamiento del programa." },
        { word: "PUERTO", hint: "Punto de entrada de red." },
        { word: "CLIENTE", hint: "El navegador que pide la web." },
        { word: "URL", hint: "Dirección de un recurso en internet." },
        { word: "DOM", hint: "Representación del HTML en el navegador." }
    ]
};

let currentCategory = "";
let selectedWord = "";
let guessedLetters = [];
let wrongAttempts = 0;
let score = 0;

const canvas = document.getElementById("hangmanCanvas");
const ctx = canvas.getContext("2d");

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function initGame(category) {
    currentCategory = category;
    const items = gameData[category];
    const item = items[Math.floor(Math.random() * items.length)];
    
    selectedWord = item.word.toUpperCase();
    document.getElementById("hint-text").textContent = item.hint;
    document.getElementById("display-category").textContent = category;
    document.getElementById("current-score").textContent = score;
    
    guessedLetters = Array(selectedWord.length).fill("_");
    wrongAttempts = 0;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;

    renderWord();
    renderKeyboard();
    showScreen('game-screen');
}

function renderWord() {
    document.getElementById("word-display").textContent = guessedLetters.join(" ");
}

function renderKeyboard() {
    const kb = document.getElementById("keyboard");
    kb.innerHTML = "";
    "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("").forEach(l => {
        const btn = document.createElement("button");
        btn.textContent = l;
        btn.className = "key";
        btn.onclick = () => {
            btn.disabled = true;
            if (selectedWord.includes(l)) {
                selectedWord.split("").forEach((char, i) => { 
                    if(char === l) guessedLetters[i] = char; 
                });
                renderWord();
                if (!guessedLetters.includes("_")) {
                    score++;
                    setTimeout(() => initGame(currentCategory), 600); // PASA A LA SIGUIENTE
                }
            } else {
                wrongAttempts++;
                drawHangman();
                if (wrongAttempts >= 6) endGame();
            }
        };
        kb.appendChild(btn);
    });
}

function drawHangman() {
    ctx.beginPath();
    switch(wrongAttempts) {
        case 1: ctx.arc(100, 40, 20, 0, Math.PI*2); break; // Cabeza
        case 2: ctx.moveTo(100, 60); ctx.lineTo(100, 140); break; // Cuerpo
        case 3: ctx.moveTo(100, 80); ctx.lineTo(60, 110); break; // Brazo I
        case 4: ctx.moveTo(100, 80); ctx.lineTo(140, 110); break; // Brazo D
        case 5: ctx.moveTo(100, 140); ctx.lineTo(70, 190); break; // Pierna I
        case 6: ctx.moveTo(100, 140); ctx.lineTo(130, 190); break; // Pierna D
    }
    ctx.stroke();
}

function endGame() {
    document.getElementById("result-message").textContent = `¡Se acabó la racha! La palabra era: ${selectedWord}`;
    document.getElementById("final-score").innerHTML = `<h3>Racha Final: ${score}</h3>`;
    showScreen('result-screen');
}

function resetToHome() {
    score = 0;
    showScreen('start-screen');
}