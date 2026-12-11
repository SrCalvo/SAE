# Arquitectura de Componentes (UI Kit)

Catálogo de componentes reutilizables a implementar en el Frontend.

## 1. Botones (Buttons)
- **Primary:** Fondo `color-primary`, bordes redondeados (`radius-pill`), padding amplio (`space-md` x `space-lg`). 
  - *Estado Hover:* `color-primary-hover` y traslación Y de -2px.
- **Secondary / Outline:** Fondo transparente, borde de 2px `color-primary`, texto `color-text-main`.
- **SOS / Emergency:** Color fondo `color-sos`. Siempre visible, en la esquina superior derecha o fijo abajo.
- **Icon Button:** Botones circulares de al menos `48x48px` para el menú.

## 2. Tarjetas (Cards)
- **Base Card:** Fondo `color-surface`, `radius-md`, `shadow-md`.
- **Selectable Card (Interactive):** Para que los menores elijan (ej. edad o tema). Añade un borde transparente que se colorea al `focus` o `active`. En estado *Selected* el fondo cambia a `color-primary`.

## 3. Entradas de Texto (Inputs / Textareas)
- **Input Text:** Alto mínimo `48px`. Borde de 2px `color-bg-surface` o `color-secondary`.
- **Textarea (Chat Libre):** Para jóvenes de 12-15 años. Debe permitir el resize vertical. Placeholder amigable ("Escribe aquí lo que sientes...").
- **Estados:**
  - *Focus:* Borde cambia a `color-primary`, aparece el `shadow-focus` para accesibilidad de teclado.
  - *Error:* Borde cambia a `color-sos`.

## 4. Selector de Emociones (Emoji Picker)
- Rejilla adaptativa (`grid-template-columns: repeat(auto-fit, minmax(100px, 1fr))`).
- Cada emoción es una `Selectable Card` que contiene un emoji gigante (font-size > 3rem) y una etiqueta textual (font-size `font-size-sm`).

## 5. Burbujas de Conversación (Chat Bubbles)
- **Lumi (IA):** Alineadas a la izquierda. Fondo `color-bg-surface`. Bordes: `radius-md` en todas las esquinas excepto abajo-izquierda (`4px`). 
- **Usuario:** Alineadas a la derecha. Fondo `color-primary`. Color de texto `color-text-on-primary`. Bordes: `radius-md` en todas las esquinas excepto abajo-derecha (`4px`).

## 6. Modales (Dialogs)
- Fondo superpuesto opaco (`rgba(0,0,0,0.5)`).
- Modal centrado, `max-width: 90%` o `500px`. `radius-md`.
- Uso principal: Pantalla de Contención (Riesgo).

## 7. Navegación (Bottom Navigation Bar)
- *Para Móviles:* Barra pegada al fondo (`position: fixed; bottom: 0`). 
- Íconos centrados horizontalmente con un *touch target* mínimo de 48px.
- Indicador visual (un puntito debajo o cambio de color) para la pantalla activa.
