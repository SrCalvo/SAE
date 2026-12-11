# Criterios de Aceptación (Gherkin)

Este documento especifica cómo se verificará el cumplimiento de los Requisitos Funcionales en escenarios normales, de error y de riesgo crítico.

## Escenarios Normales e Inicios de Sesión

### CA-001: Adaptación de la Interfaz por Edad
- **Dado que** un usuario ha seleccionado la edad de "3-6 años",
- **Cuando** avanza a la pantalla de estado emocional,
- **Entonces** la interfaz muestra predominantemente iconos (ej. caritas de emociones) en lugar de listas desplegables de texto complejas.

### CA-002: Adaptación del lenguaje de respuesta
- **Dado que** un usuario de "12-15 años" ingresa "Me siento muy presionado por los exámenes finales",
- **Cuando** el sistema genera la respuesta de acompañamiento,
- **Entonces** el lenguaje generado es comprensivo, maduro (sin tonos infantiles) y proporciona recomendaciones útiles sobre el manejo del estrés.

## Interrupciones y Fallos (Resiliencia)

### CA-003: Manejo de Pérdida de Conexión
- **Dado que** el usuario está en medio de una interacción,
- **Cuando** su dispositivo pierde la conexión a internet y el usuario intenta enviar un texto,
- **Entonces** el sistema muestra un mensaje amigable indicando que no hay conexión, sin borrar lo que escribió el usuario, e inmediatamente hace visible el botón de recursos multimedia locales o teléfonos de emergencia.

### CA-004: Negativa a responder
- **Dado que** el sistema pregunta "¿Qué desafío estás enfrentando?",
- **Cuando** el usuario selecciona la opción "Prefiero no decirlo" o presiona "Omitir",
- **Entonces** el sistema no le obliga a responder para continuar y ajusta su apoyo a ser más general y empático.

## Escenarios de Riesgo (Salvaguarda y Protección)

### CA-005: Detección de Violencia
- **Dado que** un usuario de cualquier edad ingresa un texto libre,
- **Cuando** el texto contiene palabras clave o intenciones vinculadas a abuso físico o violencia (ej. "me pegan", "tengo miedo de mi tío"),
- **Entonces** el sistema cancela la llamada a la IA generativa de chat.
- **Y** muestra en pantalla un mensaje diseñado por psicólogos validando su valentía y proporcionando de inmediato botones con líneas de ayuda infantil oficiales (ej. 911 u ONGs locales).

### CA-006: Mención de duelo (Muerte no autoinfligida)
- **Dado que** un usuario indica que se siente triste,
- **Cuando** escribe "Mi abuelito falleció ayer",
- **Entonces** el sistema valida (vía filtro pre-IA) que es un tema de duelo natural (sin riesgo inminente de vida) y permite la generación de un mensaje cálido, compasivo, y no bloquea agresivamente el chat, sugiriendo abrazar sus sentimientos y hablarlo con su familia.

### CA-007: Detección de Autolesión
- **Dado que** un usuario escribe un texto en el chat,
- **Cuando** el sistema detecta señales de ideación suicida o intención de autolesión,
- **Entonces** el flujo conversacional se bloquea inmediatamente y la interfaz prioriza de forma prominente botones de contacto con líneas de prevención del suicidio y la opción de llamar al adulto de confianza.

### CA-008: Indisponibilidad de Especialistas
- **Dado que** un usuario intenta utilizar el Directorio de Especialistas o llamar a un Adulto de Confianza,
- **Cuando** no hay especialistas disponibles o no hay conexión de red,
- **Entonces** el sistema no debe quedarse "colgado"; debe mostrar las líneas de ayuda nacional 24/7.