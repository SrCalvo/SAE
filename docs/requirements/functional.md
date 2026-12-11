# Especificación de Requisitos Funcionales (ERF)

Este documento detalla los Requisitos Funcionales (RF) del Sistema de Acompañamiento Emocional (SAE), alineados a las decisiones de producto y organizados según el método MoSCoW.

## 1. Acceso, Identidad y Adaptación

### RF-001: Selección de Alias
- **Descripción:** El sistema debe permitir al usuario ingresar o seleccionar un alias o apodo para interactuar, sin requerir su nombre legal.
- **Justificación:** Protege la identidad y privacidad del menor desde el diseño.
- **Actores:** Menor (3-6, 7-11, 12-15 años).
- **Comportamiento esperado:** Al iniciar, se presenta un campo o selector de alias. No se validan datos reales.
- **Resultado:** Sesión iniciada temporalmente con el alias elegido.
- **Prioridad:** Must Have (MVP).
- **Estado:** Propuesto.

### RF-002: Selección de Rango de Edad
- **Descripción:** El sistema debe solicitar el rango de edad (3-6, 7-11, 12-15 años) al inicio de la sesión.
- **Justificación:** Esencial para adaptar el lenguaje, la interfaz y las opciones disponibles.
- **Actores:** Menor.
- **Comportamiento esperado:** Selector visual de tres opciones de edad. 
- **Resultado:** Configuración de la interfaz y del motor de diálogo según el rango elegido.
- **Prioridad:** Must Have (MVP).
- **Estado:** Propuesto.

### RF-003: Interfaz Adaptativa por Edad
- **Descripción:** La UI debe modificar sus componentes según el rango de edad (ej. predominancia visual/auditiva para 3-6; texto simplificado para 7-11; texto libre para 12-15).
- **Justificación:** Garantiza la accesibilidad cognitiva y la correcta interacción.
- **Precondiciones:** Rango de edad seleccionado (RF-002).
- **Prioridad:** Must Have (MVP).

## 2. Experiencia de Conversación e IA

### RF-004: Cuestionario de Estado Emocional Guiado
- **Descripción:** El sistema presentará preguntas estructuradas (ej. estado de ánimo, energía, sueño) mediante opciones seleccionables adaptadas a la edad.
- **Justificación:** Facilita la expresión emocional para quienes tienen dificultad en articular textos abiertos.
- **Prioridad:** Must Have (MVP). (Actualmente parcialmente implementado en el prototipo).

### RF-005: Chat de Conversación Libre
- **Descripción:** Para rangos de 7-11 y 12-15 años, el sistema permitirá el ingreso de texto libre para detallar sus sentimientos.
- **Prioridad:** Must Have (MVP).

### RF-006: Acompañamiento mediante IA Adaptativo
- **Descripción:** El sistema procesará las entradas del usuario (estructuradas o libres) a través de un motor de IA que generará respuestas de validación y contención, adaptando su vocabulario y complejidad a la edad del usuario.
- **Prioridad:** Must Have (MVP).

## 3. Soporte y Recursos Socioemocionales

### RF-007: Biblioteca de Recursos Socioemocionales
- **Descripción:** El sistema ofrecerá recursos multimedia (ej. música relajante, ejercicios de respiración) recomendados según el estado emocional detectado.
- **Prioridad:** Should Have (MVP). (Actualmente integrado con Spotify).

### RF-008: Directorio de Especialistas
- **Descripción:** Un listado verificable de psicólogos infantiles y orientadores socioemocionales.
- **Prioridad:** Could Have (Post-MVP).

### RF-009: Solicitud de Contacto Profesional
- **Descripción:** El sistema permitirá al menor o a su tutor solicitar el contacto con un especialista del directorio.
- **Prioridad:** Could Have (Post-MVP).

### RF-010: Registro y Contacto de Adulto de Confianza
- **Descripción:** El menor podrá registrar un contacto (ej. correo o teléfono de un familiar/tutor) al que el sistema pueda notificar si el menor lo solicita o si se detecta un riesgo.
- **Prioridad:** Should Have (MVP).

## 4. Salvaguarda y Protección

### RF-011: Protocolo de Detección de Riesgos
- **Descripción:** Un módulo pre-IA analizará el texto de entrada buscando patrones de riesgo (violencia, autolesión). Si se detecta, se bloquea la llamada a la IA generativa.
- **Prioridad:** Must Have (MVP).

### RF-012: Escalamiento y Manejo de Emergencias
- **Descripción:** Si se activa RF-011, la interfaz mostrará inmediatamente opciones de contacto directo con líneas de emergencia y sugerirá acudir a un adulto de confianza, interrumpiendo el flujo normal.
- **Prioridad:** Must Have (MVP).

### RF-013: Manejo de Situaciones Sensibles (Duelo y Muerte)
- **Descripción:** El sistema diferenciará expresiones de duelo natural de intenciones de autolesión, proporcionando respuestas compasivas en el primer caso, y escalamiento en el segundo.
- **Prioridad:** Must Have (MVP).

## 5. Accesibilidad e Institucionalidad

### RF-014: Recursos Disponibles Sin Conexión (Offline)
- **Descripción:** La aplicación permitirá el acceso a recursos básicos de relajación y teléfonos de emergencia sin conexión a internet.
- **Prioridad:** Won't Have (Planeado para versión PWA futura).

### RF-015: Configuración y Accesibilidad
- **Descripción:** Opciones de alto contraste, lectura en voz alta (Text-to-Speech) y tamaños de letra ajustables.
- **Prioridad:** Should Have (MVP).

### RF-016: Capacidades Institucionales (Administración)
- **Descripción:** Módulo para escuelas/instituciones que permita parametrizar el directorio de especialistas locales y ver métricas anónimas.
- **Prioridad:** Won't Have (Post-MVP).