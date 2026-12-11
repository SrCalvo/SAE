# Reglas de Negocio y Protección

Estas reglas rigen el comportamiento del sistema y **tienen prioridad absoluta** sobre cualquier instrucción generada por los modelos de Inteligencia Artificial de terceros.

## 1. Límites del Agente (Reglas de la IA)
- **RN-001 (No Diagnóstico):** La IA tiene prohibido emitir diagnósticos médicos, psiquiátricos o psicológicos, ni prescribir tratamientos o medicación.
- **RN-002 (Identidad Artificial):** La IA jamás debe presentarse como un "psicólogo", un "doctor" o un "amigo humano". Debe ser transparente y presentarse como un asistente virtual.
- **RN-003 (No Prometer Confidencialidad Absoluta):** El sistema no debe prometer que "guardará el secreto" si el menor revela una situación de abuso o riesgo de vida, pues el sistema está obligado a accionar protocolos de ayuda.
- **RN-004 (Cero Culpabilidad):** Bajo ninguna circunstancia el sistema (o la IA) debe culpabilizar, juzgar o regañar al menor, sin importar la situación que este comparta.

## 2. Protección Infantil (Safeguarding)
- **RN-005 (Seguridad > Continuidad):** Si se detecta un riesgo inminente (violencia o autolesión), es preferible interrumpir la conversación abruptamente para mostrar canales de emergencia antes que permitir que la IA siga divagando.
- **RN-006 (Escalamiento Seguro):** Los protocolos de riesgo deben operar con reglas estáticas (Expresiones regulares o modelos de clasificación locales cerrados) que **no dependan** de la latencia o la respuesta del LLM generativo.
- **RN-007 (Evaluación del Agresor en Familia):** Si el menor relata violencia y menciona explícitamente a familiares (padres, padrastros, tíos), el protocolo de emergencia **no debe** recomendar automáticamente llamar al "adulto de confianza" sin evaluar la situación. Debe priorizar líneas de ayuda externas (911).

## 3. Duelo y Muerte
- **RN-008 (Diferenciación de Escenarios):** 
  - Las preguntas naturales o curiosidad sobre la muerte (muy comunes de 6-11 años) deben responderse de forma simple y reconfortante.
  - La pérdida de un ser querido o mascota (Duelo) debe tratarse con empatía profunda y sugerencia de compañía familiar.
  - El miedo a morir o desesperanza extrema, al ser confundibles con ideación, deben monitorearse. 
  - La mención de autolesión o quitarse la vida activan de inmediato los protocolos de Emergencia (RN-005).

## 4. Privacidad y Directorios
- **RN-009 (Veracidad del Directorio):** No se debe presentar a ningún profesional en el "Directorio de Especialistas" (Etapa 2) a menos que haya pasado un proceso real y verificable de validación de cédula profesional. No se recomiendan psicólogos al azar.
- **RN-010 (Minimización PII):** El sistema no requerirá apellidos reales, fotografías del menor, ni su ubicación geográfica exacta para funcionar.