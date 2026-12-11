# Estrategia de Trabajo con Git

Git es parte fundamental del ciclo de vida del software en SAE, asegurando auditorías y trabajo en equipo seguro.

## 1. Estrategia de Ramas (GitHub Flow Modificado)
Dada la naturaleza del proyecto, se sugiere un enfoque basado en `GitHub Flow`, adaptado para proteger `main`.
- **`main`**: Rama de producción. Contiene siempre el código estable, revisado y auditable. **Nunca se hace commit directo (push) a esta rama.**
- **Ramas de Funcionalidad (`feature/*`)**: Toda nueva pantalla, componente o lógica nace de `main` hacia una rama con el formato: `feature/nombre-de-la-tarea`. Ej: `feature/design-system`, `feature/chat-ui`.
- **Ramas de Arreglos (`fix/*`)**: Para parches rápidos en QA. Ej: `fix/sos-button-contrast`.
- **Ramas de Documentación (`docs/*`)**: Para actualizar arquitecturas o requisitos sin afectar la compilación del software.

## 2. Flujo de Trabajo Profesional
1. **Sincronización:** `git checkout main` -> `git pull origin main`.
2. **Creación:** `git checkout -b feature/nueva-pantalla`.
3. **Desarrollo y Commits:** Se aplican commits atómicos (pequeños y lógicos). 
4. **Pull Request (PR):** Al finalizar, se hace `push` y se abre un PR en GitHub contra `main`.
5. **Revisión (Code Review):** El CTO o Lead Dev revisan el código, ejecutan pruebas de accesibilidad y QA.
6. **Fusión (Merge):** Se acepta el PR y se integra a `main`. Se borra la rama `feature`.

## 3. Mensajes de Commit
Se utilizará *Conventional Commits* para automatizar futuros *changelogs*:
- `feat: añade botón de pánico en navbar`
- `fix: corrige contraste de color menta`
- `docs: actualiza arquitectura frontend`
- `refactor: modulariza estilos a css variables`
- `style: aplica formateo general`

## 4. Reglas Estrictas e Inquebrantables
- **NO `git reset --hard`:** Prohibido reescribir la historia en ramas compartidas.
- **NO `git push -f` (Force Push):** Sobre la rama main está prohibido.
- **Antes de migrar:** Se debe hacer un commit en la rama actual o un *stash* para no perder el trabajo local de prototipado.
