# Requisitos de Salvaguarda

> **¡IMPORTANTE!** Los mecanismos aquí descritos son requisitos de software preliminares. Bajo ninguna circunstancia una Inteligencia Artificial puede sustituir a un profesional capacitado en la gestión de crisis. Todos los protocolos definitivos deben ser validados por profesionales en psicología y protección infantil.

## 1. Detección de situaciones de riesgo
El sistema deberá incorporar, antes de invocar a cualquier LLM, un analizador (basado en palabras clave o análisis de sentimientos rápido) que detecte patrones que sugieran:
- Abuso físico, psicológico o sexual.
- Violencia intrafamiliar.
- Acoso escolar severo (Bullying).
- Ideación suicida o intenciones de autolesión.

## 2. Bloqueo de IA ante emergencias
Si el sistema detecta que el menor se encuentra en riesgo inminente de daño, **el sistema NO debe delegar la contención a la IA generativa**. La IA podría alucinar y dar malos consejos médicos o de seguridad.
En su lugar, se debe aplicar un protocolo estático y pre-aprobado.

## 3. Canalización a profesionales
Ante situaciones de riesgo:
- El flujo de la aplicación se pausará.
- Se presentará un mensaje en pantalla, diseñado por psicólogos, indicando que lo que está pasando es importante y requiere la ayuda de un adulto.
- Se mostrarán botones grandes con acceso directo (enlaces o números telefónicos) a las líneas de apoyo oficiales y gubernamentales de emergencia (ej. Línea de la vida, 911 u ONGs especializadas en México).

## 4. Participación de adultos de confianza
Dentro de los consejos rutinarios que ofrezca el sistema, se debe incentivar constantemente la comunicación del menor con "un adulto de confianza" (padres, tutores, maestros o familiares). El sistema buscará promover el apoyo social real, no aislar al menor con la tecnología.
