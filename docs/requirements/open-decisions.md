# Decisiones Abiertas y Pendientes de Validación

El siguiente listado de decisiones requiere validación profesional (Legal, Psicológica, Ciberseguridad) antes de poder pasar a la fase de implementación.

## DA-001: Modelo de Consentimiento y Participación del Menor
- **Descripción:** ¿Cómo asegurar legalmente que los padres consienten el uso de la app sin recabar datos (PII) que expongan la identidad del menor?
- **Riesgo:** Incumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (México).
- **Responsable:** Asesor Legal.
- **Estado:** Pendiente.

## DA-002: Procedimiento para Identificar Especialistas
- **Descripción:** Validar que los psicólogos propuestos para el Directorio tienen cédula profesional en psicología clínica y experiencia infantil.
- **Riesgo:** Canalizar a menores con falsos profesionales o adultos sin filtros de antecedentes.
- **Responsable:** Comité Institucional o Colegios de Psicología.
- **Estado:** Pendiente.

## DA-003: Proceso de Contacto con Adultos de Confianza
- **Descripción:** Definir si los mensajes enviados al Adulto de Confianza incluirán el texto exacto escrito por el niño, o solo una alerta genérica ("X necesita tu apoyo").
- **Riesgo:** Vulnerar la confianza del menor si compartimos textualmente sus secretos.
- **Responsable:** Psicología Infantil.
- **Estado:** En análisis.

## DA-004: Manejo de Emergencias y Disponibilidad Real
- **Descripción:** Identificar los números telefónicos nacionales (ej. 911, Línea de la Vida en México) e internacionales (si la plataforma se abre geográficamente).
- **Riesgo:** Mostrar números inoperativos que dejen al niño en indefensión durante una crisis.
- **Responsable:** Equipo Operativo.
- **Estado:** Pendiente.

## DA-005: Proveedor de IA
- **Descripción:** Seleccionar el LLM (ej. OpenAI, Anthropic, Gemini, o un modelo Open Source local). 
- **Riesgo:** Modelos comerciales pueden entrenar con datos (violación de privacidad) o tener demoras/costos que limiten la accesibilidad "gratuita" de la app.
- **Responsable:** Arquitecto de Software y Seguridad.
- **Estado:** Pendiente.

## DA-006: Arquitectura y Autenticación
- **Descripción:** Determinar si, en el futuro (Post-MVP), los menores tendrán un "Login" con contraseña, o códigos pin temporales para mantener sus alias de sesión a sesión.
- **Riesgo:** Complejidad técnica y posible pérdida de cuentas.
- **Responsable:** Arquitecto de Software.
- **Estado:** Pendiente.

## DA-007: Retención de Registros Técnicos
- **Descripción:** Determinar el tiempo de retención de los logs de servidores.
- **Riesgo:** Logs con IPs o *prompts* expuestos ante un hackeo.
- **Responsable:** DevSecOps / Legal.
- **Estado:** Pendiente.

## DA-008: Criterios de Escalamiento Técnico
- **Descripción:** Determinar la lista exacta (diccionario) de expresiones regulares (RegEx) que activarán las alertas de suicidio o abuso.
- **Riesgo:** Muchos Falsos Positivos bloquean la experiencia; Falsos Negativos cuestan vidas.
- **Responsable:** Psicología y Desarrollo.
- **Estado:** En análisis.