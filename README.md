# SAE — Sistema de Acompañamiento Emocional

El **Sistema de Acompañamiento Emocional (SAE)** es una plataforma web interactiva y compasiva para el acompañamiento socioemocional de niñas, niños y adolescentes de 3 a 15 años en México, construida bajo el concepto visual **"Refugio Seguro"**.

🌐 **Aplicación Web Oficial:** [https://srcalvo.github.io/SAE/](https://srcalvo.github.io/SAE/)

> **Advertencia:** SAE es un prototipo digital de acompañamiento. **No sustituye a psicólogos, terapeutas, familiares ni profesionales especializados de la salud mental, ni presta atención de emergencias médicas.**

---

## 🌟 Características Principales
- **Interacción por Edades:** Experiencias adaptadas cognitiva y visualmente para 3–6, 7–11 y 12–15 años.
- **Mascota "Lumi":** Acompañante virtual de formas suaves con animaciones contextuales y empáticas.
- **Lluvia de Pétalos de Sakura 🌸:** Efecto decorativo de fondo en HTML5 Canvas (optimizado para móviles, configurable desde "Mi Espacio").
- **Sistema de Personalización ("Mi Espacio"):** Temas Menta, Lavanda y Atardecer, Modo Claro/Oscuro, Estilo de Tarjetas y Accesibilidad (Texto grande, reducción de movimiento).
- **Contención de Emergencia (SOS):** Modal independiente con acceso directo verificado a líneas oficiales (911 y Línea de la Vida 800 911 2000 en México).
- **Herramientas de Bienestar:** Ejercicio interactivo de respiración guiada 4-4-4, diario de reflexiones y música relajante.

---

## 🛠️ Arquitectura y Tecnologías
- **Frontend Oficial (Raíz):** React 18, Vite, TypeScript, CSS Custom Properties (Design System v1) y `HashRouter` para compatibilidad total con GitHub Pages y WebView Android (Capacitor).
- **Fuente del Frontend (`sae-app/`):** Código fuente modular basado en componentes, contexts y hooks.
- **Backend Previsto (`/server`):** Micro-servidor FastAPI (Python) para orquestación segura del agente de IA (Nemotron) y filtro NLP/Regex de salvaguarda.

---

## 📁 Estructura del Repositorio

```text
SAE/
├── assets/               # Assets compilados de la aplicación React oficial (Raíz)
├── index.html            # Punto de entrada principal de la web pública
├── sae-app/              # Código fuente de desarrollo en React + Vite + TypeScript
│   ├── src/
│   │   ├── components/   # UI Kit y estructuras de layout
│   │   ├── contexts/     # Estado global de UI y preferencias
│   │   ├── pages/        # Pantallas (Welcome, Dashboard, Chat, etc.)
│   │   └── styles/       # Design Tokens y estilos
│   ├── package.json
│   └── vite.config.ts
├── docs/                 # Documentación técnica, UX, arquitectura y requisitos
├── v2/                   # Redirección automática a la raíz del sitio
└── README.md             # Documentación principal del proyecto
```

---

## 💻 Desarrollo Local

Para ejecutar y modificar la aplicación React en tu entorno local:

```bash
cd sae-app
npm install
npm run dev
```

Para compilar a producción e implementar cambios:

```bash
npm run build
```

---

## 📄 Licencia
Este proyecto es de código abierto bajo la licencia MIT.
