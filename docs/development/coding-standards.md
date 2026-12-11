# Convenciones de Desarrollo y Calidad

Para mantener el código ordenado y prevenir errores antes de que lleguen a producción (especialmente críticos en una app para infancias), se establecen las siguientes convenciones:

## 1. Estándares de Código
- **Lenguaje:** Se priorizará **TypeScript** si se migra a un framework (React/Vue). Esto previene que una variable "Edad" sea un `string` en un lado y un `number` en otro, previniendo crashes.
- **Formateo Automático:** Se utilizará **Prettier**. Todo el equipo debe tener su IDE configurado para aplicar `Format on Save`.
- **Análisis Estático (Linter):** Se utilizará **ESLint** para atrapar malas prácticas o código inalcanzable.

## 2. Nomenclatura (Naming Conventions)
- **Archivos:** `kebab-case.ts` o `PascalCase.tsx` (Componentes). 
- **Variables/Funciones JS:** `camelCase` (ej. `enviarMensajeIA()`).
- **Variables CSS:** `kebab-case` con prefijo semántico. Ej: `--color-primary`, `--space-md`.
- **Clases CSS (Si se usa Vanilla o BEM):** Formato BEM (`.card__button--primary`), o usar los nombres que compile el módulo CSS.

## 3. Estándares de Accesibilidad (A11y)
- Todo elemento `<button>` o `<a>` debe poseer un `aria-label` descriptivo si su interior solo contiene un Icono.
- Toda imagen o ilustración (Lumi) debe tener un `alt` o un `aria-hidden="true"` si es puramente decorativa para no confundir a los lectores de pantalla (Screen Readers).
- Las funciones deben correr a través de un linter de accesibilidad (ej. `eslint-plugin-jsx-a11y`).

## 4. Estructura de Directorios (Propuesta - src)
Si se aprueba la migración a Vite/React/Vue, el directorio `src/` seguirá esta anatomía:
```text
src/
 ├── assets/      # Imágenes, iconos, fuentes.
 ├── components/  # Componentes reutilizables UI (Botones, Tarjetas).
 │    ├── ui/     # Design System base.
 │    └── chat/   # Componentes específicos de dominio.
 ├── views/       # Pantallas completas (Dashboard, Onboarding).
 ├── hooks/       # Lógica compartida reutilizable.
 ├── styles/      # Design Tokens, variables globales.
 ├── services/    # Conexiones con LocalStorage, API BFF.
 └── utils/       # Funciones de apoyo, formateadores.
```
