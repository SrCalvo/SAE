# Arquitectura General (Target Architecture)

SAE debe evolucionar de un sistema local *client-side* a un sistema distribuido y seguro.

## 1. El Problema del Monolito Estático actual
Actualmente, SAE en v0.1 funciona únicamente en el navegador. La IA (cuando se integre) requiere claves secretas (API Keys de OpenAI/Anthropic/Gemini) para funcionar. Si ponemos esas claves en el código Frontend, cualquier persona podría robarlas al inspeccionar la web en GitHub Pages.

## 2. Propuesta: Arquitectura Desacoplada (Frontend Estático + Micro-Backend BFF)
Se propone separar la plataforma en dos grandes bloques comunicados por una API REST o GraphQL.

### A. Frontend (Capa de Presentación y UX)
- **Dónde vive:** CDN de alta disponibilidad (GitHub Pages, Vercel, o integrado en APK Android vía Capacitor).
- **Responsabilidad:** Manejar el Design System, mostrar "Lumi", leer edad, capturar texto del niño, guardar preferencias visuales locales.
- **Limitación:** Es una zona "no confiable" (código expuesto). Jamás ejecutará la IA ni aplicará reglas estáticas de emergencia definitivas (un usuario malintencionado podría evadir el JS local). 

### B. Backend For Frontend (BFF) / Micro-Servidor
- **Dónde vive:** Un entorno de servidor (PaaS como Render, Railway, AWS, DigitalOcean). 
- **Responsabilidad:** 
  1. Recibe el mensaje de texto del Frontend de forma cifrada (HTTPS).
  2. **Capa de Seguridad (Pre-IA):** Pasa el texto por el analizador de riesgos (Regex, NLP). Si detecta violencia o suicidio, *rompe el flujo* y le envía al Frontend una señal de `Riesgo 911`.
  3. **Capa IA (Segura):** Si el mensaje es seguro, inyecta las *API Keys*, orquesta el Prompt (agregando la edad del niño), llama a OpenAI/Anthropic y obtiene la respuesta.
  4. Devuelve la respuesta final al Frontend.
- **Base de Datos (Futura):** El backend se encargará, post-MVP, de almacenar logs de telemetría anónimos y bases de datos seguras si se implementa un inicio de sesión real.

## 3. ¿Por qué no un Monolito MVC clásico? (ej. Laravel/PHP monolítico)
- PHP con Blade o Laravel requeriría que el HTML sea renderizado en el servidor cada vez que el niño toca la pantalla. Para una aplicación tipo Chat (como SAE), la experiencia debe ser fluida, como WhatsApp (Single Page Application). 
- Además, el objetivo del proyecto exige empaquetar una futura **APK para Android**, lo cual es mucho más fácil si el Frontend está separado, compilado en JS, y se comunica vía API al servidor (donde puede estar Laravel, Node.js o Python).
