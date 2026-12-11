# Auditoría UX/UI y Dirección de Diseño - SAE v0.1

**Elaborado por:** Product Design Lead
**Fecha:** Octubre 2026
**Objetivo:** Evaluar el prototipo actual v0.1 de SAE y establecer la hoja de ruta para el sistema de diseño y la evolución de la experiencia de usuario.

---

## 1. Diagnóstico UX/UI
El prototipo actual v0.1 posee una base arquitectónica funcional excelente como Single Page Application (SPA). La transición entre pantallas es rápida y no requiere recargas, lo que minimiza la fricción. 
**Fortalezas:** La personalización empodera al usuario; el *onboarding* es claro sobre los límites éticos.
**Áreas de Mejora:** La estética actual (bordes genéricos, sombras estáticas) se siente cercana a un panel de administración (dashboard) ligero, y requiere mayor calidez orgánica para cumplir el concepto de "Refugio Seguro". Los *touch targets* (áreas táctiles) en móvil necesitan optimización.

## 2. Evaluación de Identidad Visual
El concepto de "Refugio Seguro" exige transmitir calma y contención. 
- **Colores:** Las paletas (Menta, Lavanda, Atardecer) son un gran acierto psicológico. No obstante, el contraste del color principal (`#4DB6AC` Menta) contra textos requiere estricta vigilancia. Se detectó una corrección previa que usa texto oscuro sobre Menta, lo cual es correcto, pero debe estandarizarse en los *Design Tokens*.
- **Tipografía:** `Montserrat` (Títulos) y `Poppins` (Cuerpo) es una dupla sólida. Poseen formas redondeadas y geométricas (friendly), muy aptas para infancias.

## 3. Análisis de Navegación
- **Estado Actual:** Menú superior (`<nav>`) con botones de iconos. 
- **Hallazgo:** En un enfoque *Mobile-First*, un menú superior dificulta el alcance del pulgar (Thumb Zone). 
- **Propuesta:** Evolucionar hacia un *Bottom Navigation Bar* (Barra inferior) para dispositivos móviles, manteniendo el menú superior/lateral solo en *breakpoints* de Tablet y Desktop. El botón **SOS** debe permanecer en la esquina superior derecha, fuera de zonas de toque accidental, pero siempre visible.

## 4. Análisis de Experiencia por Edad
- **Estado Actual:** Filtrado vía CSS (`hide-for-kids`, `hide-for-teens`). Es muy eficiente a nivel de ingeniería.
- **Hallazgo (3-6 años):** Exigirles que lean "Selecciona tu edad" es una barrera. Necesitamos incorporar apoyo auditivo (TTS futuro) e íconos más descriptivos que solo texto.
- **Hallazgo (12-15 años):** Aunque se ocultan los emojis grandes, la interfaz sigue viéndose un poco "blanda". Adolescentes requieren que la UI se sienta como una app moderna (estilo chat de iMessage o WhatsApp).

## 5. Evaluación de Lumi (Mascota)
- **Estado Actual:** Implementado como una burbuja abstracta animada con CSS (`morph`).
- **Hallazgo:** Funciona perfectamente como prueba de concepto para no usar imágenes, pero le falta "alma". 
- **Dirección:** Lumi debe evolucionar a un set de ilustraciones vectoriales planas (SVG) que mantengan esa forma de "nube/luz", con expresiones muy simples (ojos cerrados sonriendo suavemente, ojos abiertos prestando atención). 
- **Regla Crítica:** Lumi no debe llorar ni mostrar terror. Si el menor relata algo terrible, Lumi debe verse comprensivo o ceder el espacio a la interfaz de emergencia SOS, **jamás** debe robarle el foco al sufrimiento del menor.

## 6. Evaluación Responsive
- **Estado Actual:** Se adapta correctamente en contenedores de `max-width: 800px` y `grid-template-columns: 1fr` en móviles.
- **Hallazgo:** Los teclados virtuales en iOS y Android a menudo ocultan los *inputs* (cajas de texto). La arquitectura CSS deberá usar `dvh` (Dynamic Viewport Height) para evitar que el botón "Enviar" quede tapado. 

## 7. Evaluación de Accesibilidad (WCAG 2.2 AA)
- **Contraste:** Los modos Claro/Oscuro cumplen en su mayoría los ratios > 4.5:1.
- **Foco Visible (Focus):** Los botones muestran un `outline` al recibir foco, lo cual es excelente para navegación por teclado. Se recomienda cambiar el `outline` a un color contrastante (ej. Naranja) en lugar del mismo color primario.
- **Movimiento:** El soporte para `prefers-reduced-motion` está perfectamente implementado.
- **Jerarquía:** El uso de H1, H2 y H3 es semántico.

## 8. Inventario de Componentes
- **Botones:** Primario (`.btn`), Secundario (`.btn-outline`), Acción Rápida (Nav).
- **Tarjetas:** `.card` (con variantes suave, compacto, ilustrado).
- **Controles de Formulario:** `input`, `select`, `textarea`.
- **Selectores Visuales:** `.select-card` (usado para edad, temas, configuración).
- **Contenedores de Mensajes:** Chat bubbles (Pendientes de refinamiento).

## 9. Problemas de Consistencia
- **Botón SOS:** En UX representa una vía de escape y protección. Funcionalmente hoy lanza un `alert()`. Aunque es una limitación técnica temporal, a nivel diseño debe lanzar un Modal o redireccionar a una pantalla *full-screen* de "Líneas de Ayuda". Un alert del navegador es disruptivo e insensible ante una crisis.
- **Formularios ocultos:** El uso de viejos `<select>` ocultos para mantener la compatibilidad del script anterior genera un DOM sucio que podría afectar a lectores de pantalla (Screen Readers). Deberán ser eliminados en la futura refactorización técnica.

## 10. Propuesta de Dirección de Arte
- **Estilo:** *Soft UI / Flat Design*. Elementos que parecen estar hechos de papel suave, ligeramente superpuestos.
- **Morfología:** Abandono total de esquinas en 90 grados. Uso extensivo de radios de 16px a 24px.
- **Uso del Color:** Fondos cálidos (`#FDFDFD` a `#F5F5F5`), con los colores principales aplicados mayormente en botones, bordes de tarjetas ilustradas y el personaje Lumi.
- **Espaciado:** Layouts "aireados". El vacío (espacio en blanco) es intencional para reducir la carga cognitiva (overstimulation).

## 11. Propuesta de Sistema de Diseño (Arquitectura de Tokens)
Se estructurará formalmente en `docs/design/design-tokens.md`:
- **Color Tokens:** `color-surface`, `color-background`, `color-primary`, `color-text-main`, `color-text-muted`, `color-error/sos`.
- **Typography Tokens:** `font-heading` (Montserrat), `font-body` (Poppins), `text-size-base`, `text-size-lg`, `line-height-relaxed`.
- **Space Tokens:** `space-xs` (4px) a `space-xl` (32px).
- **Shape Tokens:** `radius-sm` (8px), `radius-md` (16px), `radius-pill` (999px).

## 12. Roadmap de Diseño Priorizado

- **Fase 1 (Actual):** Auditoría y establecimiento de bases visuales documentales.
- **Fase 2:** Definición estricta de *Design Tokens* y catálogo de Componentes.
- **Fase 3:** Refactorización de la UI actual. (Mover de CSS genérico a un sistema modular). Rediseño de la botonera a *Bottom Navigation* en móvil.
- **Fase 4:** Creación de las guías de *Lumi* y estados de Error/Vacío/Carga.
- **Fase 5:** Pruebas de Usabilidad con metodologías adaptadas a menores.
