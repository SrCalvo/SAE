# Implementación React + Vite (sae-app)

## Arquitectura de la SPA (Fase 2 y 3)
La aplicación frontend oficial (React) ha sido implementada en la subcarpeta `/sae-app`, respetando todas las directivas de seguridad, accesibilidad y el Design System v1.

### 1. Estructura del Árbol
- `src/components/ui`: Componentes puros (Dumb Components). `Button`, `Card`, `Lumi`.
- `src/components/layout`: Estructuras mayores (`AppLayout`, `Navbar`, `SosModal`). El Navbar posee lógica de renderizado condicional basada en el *path* actual (`useLocation`).
- `src/pages`: Las vistas principales atadas a las rutas. (`WelcomePage`, `DashboardPage`, `ChatPage`, etc.).
- `src/contexts/AppContext`: Estado global. Maneja la hidratación de las preferencias de `localStorage` y provee la función para actualizar dinámicamente las clases del DOM en el elemento `body`.

### 2. Decisiones Técnicas y Refactorización
- **Enrutamiento (Routing):** Se utilizó `react-router-dom` con `HashRouter`. ¿Por qué HashRouter (`/#/`)? Porque permite que la aplicación viva de forma perfecta en GitHub Pages sin necesidad de configurar redirecciones complejas en el servidor (Fallback a `index.html`). 
- **Gestión de Estilos:** Se trasplantaron todas las CSS Custom Properties de la versión anterior a `tokens.css`. Se modularizó `Button.css`, `Card.css`, `Navbar.css` y `SosModal.css` para prevenir fuga de estilos (scope).

### 3. Preparación para el Agente IA (Fase 4)
- **Chat UI Reactivo:** El componente `ChatPage.tsx` está listo. Actualmente maneja el estado de los mensajes con un `useState<Message[]>`. 
- **Simulación:** Al pulsar "Enviar", el flujo bloquea temporalmente el input, muta el estado del componente `Lumi` a "listening" y "empathy", inyecta un pequeño delay con `setTimeout` (simulando la latencia de la red) y devuelve una respuesta simulada. 
- **Siguiente Paso Backend:** Para la Fase 4, este `setTimeout` será reemplazado por un `fetch()` o un cliente `axios` apuntando al endpoint de FastAPI (Render). El contrato de datos `AgeGroup` y el mensaje de texto ya viven en el estado local de React, listos para serializarse en JSON.
