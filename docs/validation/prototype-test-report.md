# Reporte de Pruebas - Prototipo Funcional v0.1

## Resumen de Ejecución
- **Fecha:** Octubre 2026.
- **Alcance:** Interfaz de usuario (UI), sistema de diseño y lógica Frontend local de SAE v0.1.

## Pruebas de Navegación e Interacción
- [x] **Apertura Local:** La aplicación web (`index.html`) inicia correctamente en navegador de escritorio y emulación móvil.
- [x] **Flujo Base:** La transición `Bienvenida -> Selección Edad -> Tablero -> Cuestionario / Actividades` fluye sin errores (sin recargas de página).
- [x] **Lógica por Edades:** 
  - La opción `3-6 años` oculta correctamente el formulario complejo y el área de texto libre (mostrando solo el botón de terminar rápido).
  - La opción `12-15 años` oculta botones infantiles y prioriza la captura de texto libre.

## Pruebas del Sistema de Personalización
- [x] **Cambio de Tema:** Los botones de "Mi Espacio" aplican `theme-menta`, `theme-lavanda` y `theme-atardecer` al instante.
- [x] **Modo Oscuro:** Activación sin errores, los fondos y textos se invierten, manteniendo legibilidad.
- [x] **Modificadores Visuales:** `card-compacto`, `bg-formas` cambian el DOM correctamente.
- [x] **Persistencia y Reset:** Los cambios persisten tras recargar (`localStorage` funcional). El botón "Restaurar" limpia a `theme-menta` y `light` con éxito.

## Pruebas de Privacidad (Safeguarding)
- [x] **No PII:** El *Alias* es completamente opcional. No se requiere correo.
- [x] **Volatilidad Emocional:** El texto ingresado en el Cuestionario no se graba en el Local Storage. Al volver al inicio, se desecha, protegiendo al menor de exposición accidental en dispositivos compartidos.
- [x] **Aislamiento Técnico:** No se producen llamadas de red a APIs externas (Fetch/XHR) al enviar el chat de prueba.

## Pruebas de Accesibilidad (WCAG)
- [x] **Contraste:** Se corrigió el contraste en `styles.css`. El color principal ahora dicta una variable separada para los textos superpuestos (`--primary-text`), logrando un ratio > 4.5:1.
- [x] **Texto Escalable:** El botón de accesibilidad cambia exitosamente de `16px` a `20px` sin romper contenedores (*overflow* test pasado).
- [x] **Movimiento Reducido:** La animación constante del CSS de Lumi (`@keyframes morph`) se desactiva instantáneamente con el selector `motion-reduced`.

## Problemas o Limitaciones Identificados (Para v0.2)
1. El botón `SOS` de la barra de navegación requiere desarrollo real post-MVP, por ahora se gestiona como un `alert()`.
2. El contenedor final ("Tu mensaje de apoyo") expone una caja de texto (textarea) genérica con el resultado técnico, que rompe un poco la inmersión del menor. Será reemplazado por la interfaz de Chat Real cuando se habilite el Backend/IA.
3. El entorno está construido `Mobile First` bajo un contenedor genérico. La compatibilidad Android requerirá validaciones táctiles más intensas en la etapa de empaquetado (APK).

**Estado General:** El Prototipo v0.1 es **estable, seguro y funcional** para revisión de diseño y pruebas heurísticas sin riesgos legales o de protección de datos.
