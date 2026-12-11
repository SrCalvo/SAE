# Casos de Uso

## CU-001: Iniciar una experiencia de acompañamiento
- **Actor Principal:** Menor.
- **Objetivo:** Comenzar a usar la plataforma protegiendo su identidad y recibiendo la UI adecuada.
- **Flujo Principal:** 
  1. El menor ingresa a la aplicación.
  2. El sistema solicita un alias (opcional).
  3. El sistema solicita el rango de edad.
  4. El sistema adapta la interfaz.
- **Flujos Alternativos:** Si el menor no quiere dar alias, el sistema genera uno aleatorio (ej. "Estrella", "León").

## CU-002: Identificar estado emocional (Preguntas Guiadas)
- **Actor Principal:** Menor (Principalmente 3-6 y 7-11 años).
- **Objetivo:** Ayudar al usuario a identificar cómo se siente de forma estructurada.
- **Flujo Principal:** 
  1. El sistema presenta opciones gráficas/textuales sobre ánimo, energía, sueño.
  2. El menor selecciona las opciones que lo representan.
  3. El sistema valida las respuestas y genera el mensaje de apoyo.

## CU-003: Iniciar conversación libre (Chat)
- **Actor Principal:** Menor (Principalmente 12-15 años).
- **Objetivo:** Expresar libremente sus emociones y contexto.
- **Flujo Principal:** 
  1. El usuario introduce texto en la caja de chat.
  2. El sistema aplica filtros de riesgo (CU-010).
  3. Si es seguro, envía la petición al motor IA.
  4. El sistema responde con empatía.

## CU-004: Consultar una actividad socioemocional
- **Actor Principal:** Menor.
- **Objetivo:** Acceder a recursos (música, respiración) para autorregularse.
- **Flujo Principal:** El usuario navega a la sección de "Recursos" y selecciona una actividad (ej. Música relajante integrada).

## CU-005: Solicitar apoyo de un adulto de confianza
- **Actor Principal:** Menor.
- **Actores Secundarios:** Adulto de confianza.
- **Objetivo:** Pedir auxilio rápido a una persona registrada previamente.
- **Precondición:** El usuario tiene registrado a un tutor/contacto de confianza.
- **Flujo Principal:** El menor pulsa el botón "Necesito a mi adulto". El sistema genera un aviso (SMS/Email) al contacto.

## CU-006: Activar protocolo de protección (Riesgo detectado)
- **Actor Principal:** Sistema.
- **Actores Secundarios:** Menor, Servicios de Emergencia.
- **Objetivo:** Proteger la integridad del menor ante una crisis.
- **Flujo Principal:** 
  1. El usuario introduce texto.
  2. El motor de reglas estáticas (Pre-IA) detecta palabras como "suicidio", "matar", "golpes".
  3. El sistema suspende la generación IA.
  4. La UI muestra la pantalla de Emergencia con teléfonos nacionales y botón directo para llamar.
- **Excepciones:** Falsos positivos por contexto, en el MVP se prefiere pecar de precavidos y aplicar la pantalla de emergencia.