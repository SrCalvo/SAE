# Evaluación Tecnológica y Recomendación

Para materializar la arquitectura descrita, se han evaluado diversas tecnologías.

## 1. Tecnologías de Frontend

| Tecnología | Ventajas | Desventajas | Veredicto para SAE |
|------------|----------|-------------|--------------------|
| **Vanilla JS (Actual)** | Cero dependencias. Fácil de usar para prototipos. | Código espagueti (inmantenible) cuando la app crezca a decenas de pantallas, temas y lógica de chat. | Descartado para producción a largo plazo. |
| **Vue.js 3** | Curva de aprendizaje muy amable. Sistema de Reactividad nativo. Excelente para SPAs rápidas. | Ecosistema menor frente a React en el entorno de librerías Enterprise. | **Altamente Recomendable** |
| **React (con Vite)** | Estándar de la industria. Ecosistema inmenso. Alta compatibilidad con Capacitor (Mobile). | Mayor complejidad inicial (Hooks, useEffects). | **Altamente Recomendable (Opción A)** |
| **Svelte** | Sin Virtual DOM, altísimo rendimiento y archivos muy pequeños. | Ecosistema más pequeño, sintaxis peculiar. | Viable, pero menos seguro en disponibilidad de librerías a futuro. |

*Recomendación de Compilador:* Utilizar **Vite** en lugar de Webpack (Create React App), para lograr tiempos de carga instantáneos en desarrollo y compilación moderna.
*Recomendación de CSS:* **CSS Modules** con variables CSS nativas, o bien **Tailwind CSS**. Preferimos CSS Modules con Variables para mantener el sistema de temas (v0.1) existente.

## 2. Tecnologías de Backend / BFF

| Tecnología | Ventajas | Desventajas | Veredicto para SAE |
|------------|----------|-------------|--------------------|
| **PHP (Laravel)** | Muy maduro, seguro, ORM excelente para bases de datos relacionales futuras. | Exige infraestructura de servidor monolítica. Es difícil manejar "streams" (chat letra por letra tipo ChatGPT) con PHP estándar sin websockets. | Viable, pero no óptimo para flujos de IA en streaming real-time. |
| **Python (FastAPI)** | Lenguaje nativo de la Inteligencia Artificial. Ideal si a futuro SAE usará modelos LLM locales (HuggingFace) o scripts de NLP para salvaguarda. | Curva de aprendizaje. No comparte código con Frontend. | **Recomendable** si el enfoque en IA es profundo. |
| **Node.js (Express/NestJS)** | Comparte el lenguaje (TypeScript/JS) con el Frontend. Excelente para manejo asíncrono y WebSockets (Chat en tiempo real). | Hay que ser estricto con la arquitectura para no caer en desorden (Se sugiere NestJS para mayor estructura). | **Recomendable (Opción A)**. |

## 3. Recomendación Tecnológica Final
**Para SAE (MVP y Producción), se recomienda:**
- **Frontend:** React.js con Vite, Typescript y CSS Modules.
- **Backend (BFF):** Node.js o Python (FastAPI).
- **Despliegue inicial Frontend:** GitHub Pages o Vercel.
- **Despliegue Backend:** Servicio PaaS (ej. Render, Railway).
- **App Móvil:** Capacitor (Post-MVP), utilizando la compilación de React.
