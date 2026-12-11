# Design Tokens v1

Este documento establece las variables fundamentales (Design Tokens) que garantizan la coherencia visual de SAE en cualquier tecnología que se utilice.

## 1. Colores (Semantic & Thematic)

### Tema Menta (Default)
- `color-primary`: `#4DB6AC` (Acciones principales, Botones, Lumi)
- `color-primary-hover`: `#00796B` (Estados focus/hover para asegurar contraste WCAG)
- `color-secondary`: `#B2DFDB` (Fondos de apoyo, bordes ilustrados)
- `color-bg-main`: `#FDFDFD` (Fondo principal, reduce fatiga visual vs blanco puro)
- `color-bg-surface`: `#F0F7F5` (Fondo para secciones secundarias o tarjetas de contraste)
- `color-surface`: `#FFFFFF` (Tarjetas, modales, componentes elevados)

### Tema Lavanda
- `color-primary`: `#D9CCF5`
- `color-primary-hover`: `#7E57C2`
- `color-secondary`: `#E6E0F8`
- `color-bg-surface`: `#F4F0FC`

### Tema Atardecer
- `color-primary`: `#FFC6A5`
- `color-primary-hover`: `#E65100`
- `color-secondary`: `#FFE0CC`
- `color-bg-surface`: `#FFF5F0`

### Colores Base (Comunes a todos los temas)
- `color-text-main`: `#333333` (Texto principal - Alto contraste)
- `color-text-muted`: `#555555` (Texto secundario, placeholders)
- `color-text-on-primary`: `#333333` (Texto sobre botones primarios claros) o `#FFFFFF` (Solo si el primary-hover está activo y es muy oscuro).
- `color-sos`: `#E57373` (Exclusivo para botones de emergencia y salidas rápidas).

## 2. Tipografía (Typography Tokens)
- `font-family-heading`: `'Montserrat', sans-serif` (Jerarquía, títulos amigables).
- `font-family-body`: `'Poppins', sans-serif` (Lectura fluida, bordes redondos).
- `font-size-sm`: `14px` (Etiquetas menores).
- `font-size-base`: `16px` (Texto estándar).
- `font-size-md`: `18px` (Texto estándar para 7-11 años).
- `font-size-lg`: `20px` (Botones, inputs, modo accesibilidad).
- `font-size-xl`: `24px` (H2).
- `font-size-xxl`: `32px` (H1, Bienvenidas).

## 3. Espaciado y Layout (Space Tokens)
- `space-xs`: `4px`
- `space-sm`: `8px`
- `space-md`: `16px` (Gap estándar entre tarjetas).
- `space-lg`: `24px` (Padding interior de tarjetas).
- `space-xl`: `32px` (Márgenes entre secciones).
- `space-xxl`: `48px` o `64px` (Separación de bloques principales).

## 4. Radios y Formas (Shape Tokens)
- `radius-sm`: `8px` (Tarjetas compactas, tooltips).
- `radius-md`: `16px` (Tarjetas estándar, reproductor de Spotify).
- `radius-pill`: `999px` / `24px` (Botones de acción principal).

## 5. Elevaciones (Shadows)
- `shadow-sm`: `0 2px 4px rgba(0,0,0,0.05)` (Tarjetas inactivas).
- `shadow-md`: `0 4px 12px rgba(0,0,0,0.05)` (Tarjetas activas / Modales).
- `shadow-focus`: `0 0 0 3px rgba(77, 182, 172, 0.4)` (Anillo de accesibilidad para teclado).

## 6. Transiciones
- `transition-fast`: `150ms ease-out` (Hovers en botones).
- `transition-base`: `300ms ease-in-out` (Cambios de tema, modales).
- *Nota:* Si `prefers-reduced-motion` es true, todos los tokens de transición caen a `0ms`.
