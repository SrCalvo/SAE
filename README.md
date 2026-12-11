# SAE — Sistema de Acompañamiento Emocional

El **Sistema de Acompañamiento Emocional (SAE)** es un proyecto en desarrollo que busca proporcionar una plataforma web segura, interactiva y compasiva para el acompañamiento socioemocional de niñas, niños y adolescentes en México, utilizando herramientas tecnológicas de apoyo y (próximamente) agentes de inteligencia artificial.

> **Advertencia:** Este proyecto se encuentra en una etapa temprana (Prototipo). **El SAE no sustituye a psicólogos, terapeutas, familiares ni profesionales especializados de la salud mental.**

## Objetivos del Proyecto
- Ofrecer un espacio seguro y privado para la expresión emocional.
- Promover el bienestar psicológico desde etapas tempranas mediante herramientas de relajación y escucha empática.
- Estructurar la interacción según las etapas del desarrollo cognitivo y emocional.

## Población Objetivo
- **Preescolar:** 3 a 5 años.
- **Primaria:** 6 a 11 años.
- **Secundaria:** 12 a 15 años.

## Estado actual del desarrollo
Actualmente, el proyecto funciona como una aplicación web estática de una sola página (SPA). No cuenta todavía con integración autónoma de backend, persistencia de bases de datos, ni llamadas automáticas a una API de Inteligencia Artificial.

En su estado actual, la plataforma:
1. Recopila información del estado anímico mediante un formulario.
2. Genera de forma local un *Prompt* (instrucción) formateado.
3. Requiere que el usuario copie y pegue este *Prompt* en una herramienta de IA externa (como DeepSeek o ChatGPT) para obtener su mensaje de apoyo.

## Tecnologías detectadas
- **Frontend Estático:** HTML5, CSS3, JavaScript (Vanilla).
- **Integraciones de Terceros:** iFrame de Spotify (Música relajante), Google Fonts.

## Estructura del Repositorio
Se ha organizado el proyecto para soportar el crecimiento seguro y ordenado de sus funcionalidades:

```
SAE/
├── docs/                 # Documentación del proyecto (Vision, Arquitectura, Requisitos, etc.)
│   ├── architecture/
│   ├── project/
│   ├── requirements/
│   ├── security/
│   └── ux/
├── assets/               # Carpeta reservada para imágenes, iconos y recursos multimedia
├── tests/                # Carpeta reservada para futuros tests automatizados
├── index.html            # Interfaz principal de la aplicación web
├── script.js             # Lógica del lado del cliente
├── styles.css            # Estilos de la aplicación web
└── README.md             # Documentación principal
```

## Cómo ejecutar la versión actual
Al ser una aplicación estática sin dependencias de servidor:
1. Clona este repositorio o descarga sus archivos.
2. Abre el archivo `index.html` en tu navegador web de preferencia.
3. No requiere instalación de paquetes (npm/yarn) ni configuración de entorno de momento.

## Documentación interna
Puedes revisar la documentación técnica y funcional detallada en la carpeta `docs/`. Destacan especialmente:
- [Visión del Proyecto](./docs/project/vision.md)
- [Arquitectura Actual](./docs/architecture/current-architecture.md)
- [Principios de Seguridad](./docs/security/security-principles.md)

## Repositorio Original
Este repositorio tiene como base el código público disponible en: [https://github.com/SrCalvo/SAE](https://github.com/SrCalvo/SAE).
