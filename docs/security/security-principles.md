# Principios de Seguridad

## 1. Privacidad desde el diseño (Privacy by Design)
La seguridad y la protección de los datos de los usuarios no son funcionalidades añadidas, sino los cimientos sobre los que se construye toda la arquitectura del SAE. Toda decisión técnica debe evaluar primero su impacto en la privacidad de los menores.

## 2. Minimización de datos
El sistema solicitará y procesará estrictamente la información necesaria para proporcionar acompañamiento emocional. No se recopilarán nombres reales, direcciones físicas, números de teléfono ni datos de geolocalización precisa a menos que sea exigido por un protocolo de emergencia validado.

## 3. Protección de información sensible
Toda la información proporcionada por los usuarios en los campos de texto libre debe considerarse altamente sensible. 
- En futuras versiones, cualquier dato almacenado deberá estar cifrado en reposo.
- Las comunicaciones hacia los modelos de IA no deben incluir metadatos que permitan perfilar la identidad del menor.

## 4. Control de acceso
- Los repositorios del proyecto y sus entornos de despliegue deben contar con autenticación robusta y principio de menor privilegio.
- Nunca se alojarán secretos, tokens, contraseñas o archivos `.env` en los repositorios de código fuente.

## 5. Seguridad de conversaciones
Las interacciones de los usuarios con la IA deben realizarse en entornos cerrados. Se debe aplicar una capa de "moderación" (guardrails) antes de enviar las instrucciones a cualquier modelo de lenguaje, asegurando que el contenido generado sea seguro y adecuado para la edad.

## 6. Transparencia sobre el uso de IA
Para evitar confusiones psicológicas, el sistema debe ser transparente en informar al usuario (y a sus tutores, en su caso) de que está interactuando con un programa informático y no con un ser humano. No se debe programar a la IA para que finja ser un profesional humano.
