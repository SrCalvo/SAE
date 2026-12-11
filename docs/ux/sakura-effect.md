# Efecto Decorativo: Lluvia de Pétalos de Sakura (Cherry Blossom)

## 1. Investigación y Diagnóstico de la URL
Se investigó la URL provista (`https://sakura.zhangyvjing.com`). La inspección del sitio reveló que aloja una página estática para un proyecto de agente TypeScript. No obstante, atendiendo a la **aclaración explícita del usuario**, el objetivo requería implementar un **efecto visual decorativo de lluvia suave de pétalos de flor de cerezo (Sakura)** integrado armoniosamente en SAE.

## 2. Arquitectura de la Integración en React + Vite
Se diseñó e implementó un componente especializado `<SakuraPetals />` (`sae-app/src/components/ui/SakuraPetals.tsx`) con un motor gráfico nativo basado en **HTML5 Canvas** de alto rendimiento y cero dependencias externas.

### Características del Componente
- **Trazado Orgánico NATIVO:** Renderiza pétalos de cerezo con trayectorias suaves en curvas Bézier y gradientes de color rosado (`#FFB7C5`, `#FFC0CB`, `#F8C8DC`, etc.).
- **Fondo Decorativo No Invasivo:** Utiliza `position: fixed`, `pointer-events: none` y `z-index: 1`, permitiendo que toda la interfaz sea interactiva sin bloqueos ni interferencias.
- **Optimización para Dispositivos Móviles:** 
  - Ajusta dinámicamente la densidad de partículas (15 pétalos en pantallas `< 600px`, 30 en escritorio).
  - Pausa automáticamente el bucle de animación (`requestAnimationFrame`) si la pestaña está en segundo plano (`visibilitychange`).
- **Accesibilidad y `prefers-reduced-motion`:**
  - Desactiva el renderizado si el usuario tiene activado "Reducir Movimiento" en su sistema operativo o en "Mi Espacio".
- **Desactivación Inmediata en Emergencias (SOS):**
  - Pausa y oculta inmediatamente el renderizado si el modal de emergencia SOS está desplegado, manteniendo la sobriedad requerida.
- **Control desde "Mi Espacio" (Settings):**
  - Se agregó una nueva sección en `SettingsPage.tsx`: **🌸 Efectos de Fondo** con los botones "Lluvia de Sakura 🌸" y "Sin Pétalos 🚫".
  - La preferencia se guarda de forma persistente en `localStorage`.

## 3. Estado de Despliegue
- Código integrado en `sae-app/` y compilado a producción en `v2/`.
- Repositorio actualizado y publicado en GitHub Pages: **https://srcalvo.github.io/SAE/v2/**
