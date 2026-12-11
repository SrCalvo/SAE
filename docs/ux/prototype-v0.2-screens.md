# Prototipo Visual v0.2 - Alta Fidelidad

Esta iteración materializa el "Design System v1" directamente sobre los archivos HTML/CSS/JS actuales de SAE.

## Funcionalidades e Interfaz Implementadas

1. **Bienvenida (Onboarding):**
   - Incorpora el texto sobre los límites del programa.
   - Lumi saluda sutilmente al centro.
   - Uso de bordes suaves (`radius-card`) para todo el contenedor.

2. **Selección de Edad:**
   - Formularios limpios sin PII.
   - Tarjetas clickeables gigantes (Touch targets óptimos) para segmentación (3-6, 7-11, 12-15).

3. **Dashboard (Mi Tablero):**
   - Presenta un Grid dinámico de Acciones Rápidas (Action Cards) en lugar de simples botones horizontales.
   - El botón "Quiero platicar un rato" (Chat Libre) se oculta automáticamente mediante selectores CSS a los niños de 3-11 años.

4. **Exploración de Emociones (Check-in Diario):**
   - Transicionada de una pantalla combinada a un foco directo.
   - Implementado el botón "Volver" en la cabecera.
   - Tarjetas de Emojis Gigantes interactivos.

5. **Conversación (Chat Interface):**
   - Creada desde cero en `screen-chat`.
   - Área de mensajes con scroll automático (`70dvh - 80dvh` dependiendo de plataforma).
   - "Chat Bubbles" adaptadas al Design System (Borde especial `radius-md` con un remate cuadrado en la base direccional).
   - **Lumi Interactivo:** Sus ojos se agrandan y forma se estiliza cuando el usuario hace `focus` en el campo de texto (escuchando), y sus ojos se acortan al enviar (empatía).

6. **Mi Espacio (Personalización):**
   - Cuatro agrupaciones claras: Temas (Menta, Lavanda, Atardecer), Modo de Pantalla (Light/Dark), Estilos de fondo y Accesibilidad (Texto escalable, anti-movimiento).

7. **Apoyo y SOS (Modal de Contención):**
   - Reemplaza al genérico `alert()` por un modal *full-screen* de color sereno.
   - Lumi desaparece de esta pantalla a propósito para ceder la atención a la emergencia y la contención humana.
   - Incluye acceso a `tel:911`.

## Adaptación por Edades y CSS
Se reforzó el uso del atributo `data-age` inyectado en el `body`. Las clases `.hide-for-kids` (Oculta contenido abstracto a 3-6) y `.hide-for-teens` (Oculta interfaces infantiles a 12-15) gobiernan el DOM sin necesidad de recargar la página.

## Pruebas de Escritorio y Móvil (Compatibilidad WebView)
- Se incorporó la unidad `dvh` (Dynamic Viewport Height) para las cajas de chat, previniendo los recortes por la aparición de las barras de navegación en los navegadores móviles y WebView.
- El *Bottom Navigation Bar* incluye márgenes seguros con `env(safe-area-inset-bottom)`.
