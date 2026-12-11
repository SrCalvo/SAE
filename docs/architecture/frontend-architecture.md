# Arquitectura Frontend Propuesta

Para transformar el actual prototipo (Vanilla JS, CSS genérico y HTML) en un producto escalable, mantenible y abierto a múltiples desarrolladores, se propone migrar hacia una Arquitectura Basada en Componentes (CBA).

## 1. Patrón Arquitectónico: SPA basada en Componentes
El frontend actuará como una Single Page Application, dividiendo la responsabilidad visual y lógica en módulos encapsulados (Componentes). 

### División de Responsabilidades:
- **Presentation (UI Components):** Botones, Tarjetas, Inputs. Componentes sin estado (*dumb components*) puramente visuales, gobernados por los *Design Tokens*.
- **Views (Pages/Screens):** Componentes mayores que agrupan a los de presentación (ej. `WelcomeView`, `DashboardView`, `ChatView`).
- **State Management (Lógica):** Módulo encargado de mantener en memoria el rango de edad elegido, la preferencia visual, y de gobernar el flujo de "qué pantalla está activa".
- **Services (Integración):** Módulos puros (funciones) encargados de hablar con el Local Storage (preferencias) o, en el futuro, de enviar las peticiones HTTP al Backend/BFF para hablar con la IA.

## 2. Estrategia de Estilos (Styling Architecture)
Se propone abandonar el archivo único `styles.css` monolítico.

**Alternativa recomendada (CSS Modules o Tailwind CSS):**
- Utilizaremos CSS Modules si adoptamos un framework (React/Vue). Esto previene colisión de clases entre componentes (e.g., que el botón del chat comparta el mismo `.btn` genérico causando bugs imprevistos).
- Toda la base de color, fuentes y tamaños **debe estar orquestada por variables CSS nativas** (`var(--color-primary)`), definidas en la raíz del proyecto. Esto asegura que la funcionalidad de "Personalización de Temas" y "Modo Oscuro" (v0.1) siga funcionando sin fricción en la nueva arquitectura.

## 3. Compatibilidad Multiplataforma (PWA / Capacitor)
La elección de la estructura Frontend debe facilitar que el código final genere un *bundle* (una carpeta `dist` con HTML/JS/CSS minificado) que pueda subirse a Vercel/Netlify/GH Pages, pero que a su vez pueda envolverse en **Capacitor** para generar el APK de Android de SAE. 
- *Mobile-First:* Se asegurará el uso de `dvh` (Dynamic Viewport Heights) en lugar de `vh`, para que los teclados de Android no rompan la experiencia.
- *Gestures:* Se agregarán bibliotecas nativas de *touch* si fuese necesario, pero se priorizarán interacciones simples basadas en clicks/taps.
