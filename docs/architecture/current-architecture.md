# Arquitectura Actual

## Tecnologías
El sistema actual es una aplicación frontend estática y de una sola página (SPA simple) construida con:
- **HTML5:** Estructura semántica básica.
- **CSS3:** Estilos, tipografías externas (Google Fonts: Montserrat y Poppins) y animaciones básicas.
- **JavaScript (Vanilla):** Lógica del lado del cliente, manipulación del DOM y manejo de eventos.
- **Spotify Embed:** iFrame integrado para reproducir música relajante.

## Archivos principales
- `index.html`: Contiene la estructura de la página, formularios de ingreso, reproductor de Spotify integrado y contenedores ocultos para resultados.
- `styles.css`: Define el estilo visual, paleta de colores, diseño responsivo y transiciones de los elementos.
- `script.js`: Captura los eventos del formulario y mapea las selecciones del usuario para construir una cadena de texto (*prompt*).

## Responsabilidades
- El frontend captura los estados de ánimo, niveles de estrés y problemáticas actuales reportadas por el usuario.
- El sistema procesa esta información de forma local (en el navegador).
- El sistema formatea un *prompt* diseñado para solicitar ayuda a una inteligencia artificial de terceros.

## Flujo actual de funcionamiento
1. El usuario visualiza una pantalla de bienvenida y presiona "Comenzar".
2. Se muestra un formulario con preguntas sobre: estado de ánimo, energía, sueño, estrés, apoyo y desafíos, además de un campo de texto libre.
3. El usuario envía el formulario.
4. El sistema oculta el formulario y genera, en un cuadro de texto de solo lectura, una instrucción pre-ensamblada (Prompt).
5. Se le indica al usuario que debe copiar ese texto y pegarlo manualmente en un chat de inteligencia artificial externo (ej. DeepSeek).

## Dependencias
- No existen dependencias de paquetes npm o similares.
- Tipografías de Google Fonts cargadas mediante CDN.
- Reproductor integrado de Spotify.

## Limitaciones
- **Desconexión del servicio de IA:** La aplicación no realiza peticiones HTTP a ningún modelo; delega esa tarea manualmente al usuario, rompiendo la inmersión y la fluidez.
- **Sin persistencia:** Si se recarga la página, los datos se pierden.
- **Seguridad y Validación nula:** No hay filtros de seguridad sobre lo que el usuario escribe, ya que la aplicación delega todo al cliente.

## Posibles mejoras
- Introducir un servidor (Backend) para gestionar las peticiones a la API de IA de manera transparente y segura, sin que el menor deba salir de la plataforma.
- Incorporar mecanismos para el filtrado de contenido sensible antes de interactuar con la IA.
- Diferenciar la interfaz y el comportamiento de acuerdo con la edad del niño o adolescente.
- Separar la estructura de la aplicación en componentes (usando una librería o un enfoque modular).
