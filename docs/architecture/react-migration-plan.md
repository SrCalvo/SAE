# Plan de Migración a React + Vite + TS

Este documento establece la estrategia incremental para transformar el prototipo (HTML/CSS/JS) en un proyecto React.

## 1. Mapeo de la Estructura Propuesta

```text
src/
 ├── assets/        # svg, png
 ├── styles/
 │    ├── tokens.css      # Migración de los Root variables del styles.css actual
 │    ├── globals.css     # Estilos base
 ├── context/
 │    ├── ThemeContext.tsx    # Maneja el Theme y LocalStorage
 │    ├── AgeContext.tsx      # Maneja el flujo de edad y Alias
 ├── components/
 │    ├── ui/                 # Button, Card, EmotionCard (Diseño Atómico)
 │    ├── layout/             # BottomNav, AppContainer
 ├── pages/
 │    ├── WelcomePage.tsx     # (screen-welcome)
 │    ├── AgeSelectPage.tsx   # (screen-age)
 │    ├── DashboardPage.tsx   # (screen-dashboard)
 │    ├── EmotionsPage.tsx    # (screen-emotions)
 │    ├── ChatPage.tsx        # (screen-chat)
 │    ├── SettingsPage.tsx    # (screen-settings)
 ├── App.tsx          # Router (wouter o react-router)
 └── main.tsx
```

## 2. Estrategia de Migración Incremental (Sin romper la app original)

- **Fase 1 (Inicialización en paralelo):** En la raíz del repositorio, ejecutaremos `npm create vite@latest sae-app -- --template react-ts`. Esto creará el proyecto en una subcarpeta (evitando pisar el `index.html` estático actual).
- **Fase 2 (Trasplante de Tokens):** Copiaremos tal cual el bloque `:root` de `styles.css` hacia `src/styles/tokens.css`.
- **Fase 3 (Componentización Modular):** Convertiremos el `<button class="btn">` a un `<Button variant="primary">`. 
- **Fase 4 (Despliegue GitHub Pages):** Configurar Github Actions para que compile la subcarpeta `/sae-app/dist` y la publique en la rama `gh-pages`. Esto mantendrá la app viva en internet idéntica al prototipo original.

## 3. Reutilización del Prototipo
- Todos los estilos de la Mascota ("Lumi" - `@keyframes morph`) son 100% compatibles con React (solo requieren pasar `class` a `className`).
- La lógica de LocalStorage creada en `script.js` es trasladable literalmente a un `useEffect` hook.

## 4. Riesgos Identificados
- **Router y Navegación:** El prototipo actual oculta Divs (SPA primitiva). En React, cambiar de URL (Route) puede romper el GitHub Pages si no se configura un router basado en Hash (`HashRouter`) o redirects estáticos.
- **Teclado Virtual:** React re-renderiza frecuentemente; debemos asegurar que el Input del Chat no pierda foco (`autoFocus`) en cada *re-render* móvil.
