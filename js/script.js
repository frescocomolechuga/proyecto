/**
 * 1. EFECTO DE DESPLAZAMIENTO (SCROLL) EN EL CABEZAL (HEADER)
 * Este bloque de código hace que el menú superior cambie de apariencia cuando bajamos la página.
 */

// Obtenemos el elemento del encabezado por su identificador único 'main-header'
const header = document.getElementById('main-header');

// Escuchamos el evento 'scroll' en la ventana del navegador (cada vez que el usuario sube o baja)
window.addEventListener('scroll', () => {
    // Comprobamos si el desplazamiento vertical (scrollY) es mayor a 50 píxeles
    if (window.scrollY > 50) {
        // Si bajamos más de 50px, añadimos la clase CSS 'scrolled' para cambiar el estilo (fondo, sombras, etc.)
        header.classList.add('scrolled');
    } else {
        // Si estamos cerca de la parte superior (menos de 50px), eliminamos la clase 'scrolled'
        header.classList.remove('scrolled');
    }
// Cerramos la función que maneja el evento de scroll
});

/**
 * 2. ROTACIÓN AUTOMÁTICA DE CATEGORÍAS DE PRODUCTOS
 * Permite que las diferentes secciones de productos se alternen cada cierto tiempo automáticamente.
 */

// Seleccionamos todos los elementos que tengan la clase '.product-category' y los guardamos en una lista
const categories = document.querySelectorAll('.product-category');

// Variable para llevar el control de qué categoría se está mostrando actualmente (empezamos por la primera, índice 0)
let currentCategoryIndex = 0;

// Configuramos un intervalo de tiempo para que se ejecute una función repetidamente cada 5000 milisegundos (5 segundos)
setInterval(() => {
    // Primero, quitamos la clase 'active' de la categoría que se estaba viendo para ocultarla
    categories[currentCategoryIndex].classList.remove('active');
    
    // Calculamos el índice de la siguiente categoría. 
    // Usamos el operador % (módulo) para que cuando llegue al final de la lista, vuelva a empezar por el 0.
    currentCategoryIndex = (currentCategoryIndex + 1) % categories.length;
    
    // Añadimos la clase 'active' a la nueva categoría calculada para que se haga visible en pantalla
    categories[currentCategoryIndex].classList.add('active');
// Fin de la configuración del intervalo de 5 segundos
}, 5000);

/**
 * 3. LÓGICA DEL CARRUSEL CIRCULAR INFINITO (ÚLTIMOS PRODUCTOS)
 * Crea el efecto de movimiento continuo de los productos circulares de izquierda a derecha.
 */

// Obtenemos el carril o pista interna donde se mueven las tarjetas del carrusel
const track = document.getElementById('carousel-track');

// Seleccionamos todas las tarjetas circulares individuales dentro del carrusel
const cards = document.querySelectorAll('.circular-card');

// Definimos la función principal que realiza el movimiento de desplazamiento
function moveCarousel() {
    // Aplicamos una transición mediante CSS para que el movimiento sea suave y dure medio segundo (0.5s)
    track.style.transition = 'transform 0.5s ease-in-out';
    
    // Obtenemos el ancho real de una tarjeta individual en píxeles
    const cardWidth = cards[0].offsetWidth;
    
    // Definimos el espacio de separación (gap) entre tarjetas, que coincide con lo puesto en el archivo CSS
    const gap = 30;
    
    // Movemos horizontalmente el contenedor hacia la izquierda el ancho de una tarjeta más su separación
    track.style.transform = `translateX(-${cardWidth + gap}px)`;

    // Usamos una función de retardo (setTimeout) para esperar a que termine la animación de desplazamiento (500ms)
    setTimeout(() => {
        // Quitamos la transición temporalmente para que el reajuste interno no se vea como una animación
        track.style.transition = 'none';
        
        // Cogemos el primer elemento hijo del carrusel y lo movemos físicamente al final de la lista de hijos
        // Esto permite que el carrusel sea infinito, ya que siempre habrá elementos al final.
        track.appendChild(track.firstElementChild);
        
        // Reseteamos la posición X del contenedor a 0 instantáneamente (el usuario no nota el cambio por el paso anterior)
        track.style.transform = 'translateX(0)';
    // El tiempo de espera debe ser igual a la duración de la transición (500 milisegundos)
    }, 500);
// Fin de la definición de la función moveCarousel
}

// Activamos el movimiento automático del carrusel cada 6000 milisegundos (6 segundos)
setInterval(moveCarousel, 6000);

/**
 * 4. GESTIÓN DEL CARRITO DE COMPRAS
 * Maneja la interacción cuando el usuario pulsa en los botones de añadir productos.
 */

// Seleccionamos todos los botones que sirven para añadir al carrito
const cartButtons = document.querySelectorAll('.add-cart');

// Seleccionamos el elemento de texto que muestra el número total de productos en el icono del header
const cartCountDisplay = document.querySelector('.cart-count');

// Variable numérica para llevar la cuenta total de productos guardados (empieza en 0)
let cartItemCount = 0;

// Recorremos cada uno de los botones encontrados en la página
cartButtons.forEach(button => {
    // Añadimos un detector de clics para cada botón individual
    button.addEventListener('click', () => {
        // Incrementamos en 1 la cuenta total del carrito
        cartItemCount++;
        
        // Actualizamos el texto visual en pantalla con el nuevo valor del contador
        cartCountDisplay.textContent = cartItemCount;
        
        // Guardamos el texto original del botón (ej: 'Añadir al carrito') antes de cambiarlo
        const originalText = button.textContent;
        
        // Cambiamos el texto del botón por un mensaje de confirmación temporal
        button.textContent = "¡Añadido!";
        
        // Cambiamos el color de fondo del botón a un tono oscuro para dar feedback visual
        button.style.backgroundColor = "var(--text-dark)";
        
        // Configuramos un temporizador para revertir los cambios visuales del botón tras 1.5 segundos
        setTimeout(() => {
            // Devolvemos el texto original al botón
            button.textContent = originalText;
            
            // Limpiamos el color de fondo manual para que vuelva a usar el definido en el CSS
            button.style.backgroundColor = "";
        // 1500 milisegundos equivalen a 1.5 segundos de espera
        }, 1500);
    });
// Fin del recorrido de botones del carrito
});

/**
 * 5. CONTROL DE LA VENTANA MODAL (FORMULARIO DE TARJETA)
 * Maneja la apertura, cierre y envío del formulario de fidelización.
 */

// Capturamos el elemento principal de la ventana modal por su ID
const modal = document.getElementById('modal-registro');

// Buscamos el botón de 'Solicitar Tarjeta' dentro de la sección de beneficios
const btnSolicitar = document.querySelector('#hazte-cliente .btn-primary');

// Capturamos el icono 'X' que sirve para cerrar el modal
const btnCerrar = document.querySelector('.close-modal');

// Obtenemos el elemento formulario para poder gestionar su envío
const formTarjeta = document.getElementById('form-tarjeta');

// Configuramos la acción al hacer clic en el botón de solicitar de la web
btnSolicitar.addEventListener('click', () => {
    // Cambiamos el estilo de visualización a 'block' para que el modal aparezca en pantalla
    modal.style.display = 'block';
});

// Configuramos la acción al pulsar el botón de cerrar (la X) del modal
btnCerrar.addEventListener('click', () => {
    // Escondemos el modal cambiando su estilo de visualización a 'none'
    modal.style.display = 'none';
});

// Detectamos clics en cualquier parte de la ventana del navegador
window.addEventListener('click', (event) => {
    // Si el usuario hace clic fuera de la caja blanca del modal (es decir, en el fondo oscuro)
    if (event.target == modal) {
        // Cerramos el modal para una mejor experiencia de usuario
        modal.style.display = 'none';
    }
});

/**
 * 6. PROCESAMIENTO DEL FORMULARIO DE REGISTRO
 * Simula el envío de datos y muestra un mensaje de éxito al usuario.
 */

// Escuchamos el evento 'submit' (envío) del formulario de la tarjeta
formTarjeta.addEventListener('submit', (e) => {
    // Evitamos que el formulario realice su acción por defecto (recargar la página)
    e.preventDefault(); 
    
    // Capturamos el valor que el usuario ha escrito en el campo de 'Nombre'
    const nombre = document.getElementById('nombre').value;
    
    // Sustituimos todo el contenido del modal por un mensaje de agradecimiento personalizado
    modal.querySelector('.modal-content').innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <!-- Usamos variables de color CSS para mantener la consistencia visual -->
            <h2 style="color: var(--primary-color);">¡Genial, ${nombre}!</h2>
            <p>Tu solicitud ha sido enviada con éxito. Pronto recibirás un correo con tu tarjeta digital.</p>
            <!-- Botón para recargar la web y volver al estado inicial -->
            <button class="btn-primary" onclick="location.reload()" style="margin-top:20px;">Cerrar</button>
        </div>
    `;
// Cerramos la función del evento submit
});