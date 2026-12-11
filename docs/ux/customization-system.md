# Sistema de Personalización "Mi Espacio"

La funcionalidad de "Mi Espacio" ha sido implementada exitosamente utilizando variables nativas de CSS (CSS Custom Properties) y `localStorage` para almacenamiento persistente exclusivamente de UI.

## 1. Temas Disponibles
El sistema intercala esquemas de color inyectando clases globales al `body`:
- `theme-menta`: Default. Colores `#4DB6AC` y `#F0F7F5`. Transmite frescura y calma.
- `theme-lavanda`: Colores `#D9CCF5` y `#F4F0FC`. Transmite creatividad y serenidad.
- `theme-atardecer`: Colores `#FFC6A5` y `#FFF5F0`. Transmite optimismo y cercanía.

## 2. Modos de Pantalla
- **Modo Claro (Light):** Alto contraste, fondos blancos (`#FDFDFD`).
- **Modo Oscuro (Dark):** Inversión profunda, reduciendo brillo. Fondos `#121212` y superficies `#2A2A2A`. Los colores de acento se adaptan para no perder el Ratio WCAG AA.

## 3. Apariencia de Tarjetas y Fondos
El usuario puede modificar la densidad visual de las tarjetas:
- **Suave:** Radio de 16px con sombra ligera (Default).
- **Compacto:** Radio de 8px, para adolescentes que prefieran mayor cantidad de datos en pantalla.
- **Ilustrado:** Añade bordes de color del tema principal a todas las tarjetas.

El fondo principal puede alternar entre "Limpio", "Formas suaves" (patrón de puntos orgánicos radiales en CSS puro) y "Ilustrado" (gradiente continuo).

## 4. Accesibilidad Dinámica
- **Tamaño de Texto:** Permite escalar la tipografía base de `16px` a `20px` añadiendo la clase `.text-large`.
- **Preferencia de Animaciones:** Al activar el "Movimiento Reducido" (o si el Sistema Operativo del usuario ya lo exige mediante `@media (prefers-reduced-motion: reduce)`), todas las transiciones y la animación cíclica de "Lumi" reducen su duración a `0ms`.

## 5. Implementación Técnica
Se almacena un objeto JSON estricto en el navegador del usuario:
```json
{
  "theme": "theme-menta",
  "mode": "light",
  "card": "card-suave",
  "bg": "bg-limpio",
  "text": "text-normal",
  "motion": "motion-normal"
}
```
*Garantía de Seguridad:* No se almacenan alias ni el historial de conversaciones, cumpliendo con el RNF-001 (Privacidad de Diseño).
