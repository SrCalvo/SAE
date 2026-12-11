# Especificación de Requisitos No Funcionales (ERNF)

## 1. Privacidad y Protección de Datos

### RNF-001: Privacidad desde el Diseño (Data Minimization)
- **Descripción:** El sistema no debe requerir, almacenar ni procesar Información Personal Identificable (PII) directa como nombres legales, direcciones o CURP durante la experiencia individual.
- **Justificación:** Cumplimiento de leyes de protección infantil y minimización de exposición de datos.
- **Método de verificación:** Revisión de código y auditoría de bases de datos (cuando existan).
- **Estado:** Aprobado conceptualmente.

### RNF-002: Memoria Volátil (Sin retención permanente en MVP)
- **Descripción:** Las conversaciones entre el menor y la IA no se almacenarán de forma permanente y vinculante al final de la sesión.
- **Justificación:** Evitar la creación de perfiles psicológicos persistentes.
- **Método de verificación:** Inspección del ciclo de vida de la sesión (Local/Session Storage, o TTL en base de datos en memoria).

## 2. Seguridad

### RNF-003: Cifrado en Tránsito y Reposo
- **Descripción:** Toda comunicación cliente-servidor y servidor-IA debe usar TLS 1.2+. (En caso de usar bases de datos a futuro, cifrado AES-256 en reposo).
- **Método de verificación:** Escaneo de red y revisión de certificados SSL/TLS.

### RNF-004: Protección de Credenciales y Secretos
- **Descripción:** El frontend (aplicación web) jamás debe contener llaves de API directas hacia proveedores de IA (OpenAI, Anthropic, etc.). Debe existir un Backend mediador.
- **Método de verificación:** Análisis estático de código fuente (SAST).

## 3. Usabilidad Infantil y Accesibilidad

### RNF-005: Accesibilidad Cognitiva por Edades
- **Descripción:** La UI debe cumplir con estándares WCAG 2.1 (Nivel AA) priorizando la legibilidad. Textos para 3-6 años y 7-11 años no deben superar un índice de legibilidad específico (ej. Flesch-Kincaid adaptado al español infantil).
- **Método de verificación:** Pruebas de usabilidad con usuarios objetivo y herramientas de contraste/lectura.

### RNF-006: Internacionalización y Localización
- **Descripción:** Todo el contenido inicial (MVP) debe estar en Español Mexicano, evitando modismos extranjeros que confundan al menor.
- **Prioridad:** Must Have.

## 4. Rendimiento y Disponibilidad

### RNF-007: Tiempo de Carga Inicial
- **Descripción:** La aplicación web debe ser interactiva (Time to Interactive - TTI) en menos de 3.0 segundos sobre conexiones 3G/4G móviles. (Objetivo propuesto).
- **Justificación:** Prevenir frustración y abandono en momentos de vulnerabilidad.
- **Método de verificación:** Lighthouse / Web Vitals.

### RNF-008: Latencia de Respuesta de IA
- **Descripción:** La respuesta procesada por la IA debe presentarse al usuario en un máximo de 5 segundos. En caso de demora, la UI debe mostrar un indicador amigable ("Pensando...").
- **Método de verificación:** Monitoreo de latencia en peticiones de red.

### RNF-009: Tolerancia a Errores y Caídas (Graceful Degradation)
- **Descripción:** Si el servicio de IA falla o pierde conexión, el sistema debe ocultar los campos de chat y ofrecer la "Biblioteca de Recursos Socioemocionales" (música, respiración) y líneas telefónicas de forma transparente.
- **Método de verificación:** Pruebas de simulación de caída de red (Chaos engineering).

## 5. Mantenibilidad, Escalabilidad y Compatibilidad

### RNF-010: Arquitectura Modular
- **Descripción:** El frontend y el backend deben estar débilmente acoplados, permitiendo que la UI evolucione hacia una PWA (Progressive Web App) en el futuro sin reescribir la lógica de validación de riesgos.
- **Método de verificación:** Revisión de arquitectura.

### RNF-011: Compatibilidad de Dispositivos y Navegadores
- **Descripción:** El sistema debe funcionar sin degradación visual en navegadores modernos (Chrome 90+, Safari 14+, Firefox 88+) y ser responsivo desde resoluciones de 320px de ancho (móviles pequeños).
- **Método de verificación:** Testing cross-browser (BrowserStack o similar).
