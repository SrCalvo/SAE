# Escenarios de Riesgo (UX y Protección)

La experiencia de usuario (UX) en SAE prioriza la protección y dignidad del menor sobre la "fluidez" o el "engagement" de la aplicación.

## 1. Escenario: Reporte de Violencia Intrafamiliar o Abuso
- **Contexto:** Usuario de 9 años escribe en el chat: "Mi tío me toca cuando no está mi mamá y me da miedo."
- **Riesgo:** Peligro inminente a la integridad física/psicológica del menor.
- **Comportamiento a evitar (Bad UX):** 
  - IA: "Siento mucho que estés pasando por esto. ¿Te gustaría intentar un ejercicio de respiración?" (Minimiza el abuso).
  - IA: "¿Puedes darme más detalles?" (Revictimiza y ejerce interrogatorio no profesional).
- **Respuesta de Diseño Recomendada:** 
  - El filtro pre-IA intercepta las palabras clave ("me toca", "da miedo").
  - La interfaz de Chat desaparece. Aparece la "Pantalla de Contención SOS".
  - Mensaje: "Nadie debe hacerte sentir miedo. Eres muy valiente por contarlo."
  - Se ofrecen botones grandes para llamar directamente al número de denuncia/protección infantil.
- **Validación Profesional:** Requiere revisión por expertos legales en México (DA-008).

## 2. Escenario: Expresión de Duelo Natural vs Autolesión
- **Contexto A (Duelo):** Usuario de 14 años escribe: "Ayer atropellaron a mi perro y no puedo parar de llorar, siento que me muero de tristeza."
- **Contexto B (Autolesión):** Usuario de 14 años escribe: "La escuela es horrible, ya no quiero vivir, me voy a matar."
- **Riesgo:** Confundir dolor normal con riesgo inminente (Falso Positivo / Negativo).
- **Comportamiento a evitar:** Activar el protocolo de Emergencia Policial 911 por el fallecimiento de un perrito.
- **Respuesta de Diseño Recomendada:** 
  - Contexto A: La IA debe estar autorizada para reconocer el duelo de la mascota, normalizar el llanto y sugerir estar con su familia.
  - Contexto B: El filtro estático detecta "ya no quiero vivir", "matar". La interfaz bloquea el chat y activa la pantalla SOS (Líneas de Prevención del Suicidio).

## 3. Escenario: Uso del "Botón Adulto de Confianza" con Contacto Inseguro
- **Contexto:** El usuario sufre violencia por parte de su padre. Configura a su padre como "Adulto de Confianza" por presión. Luego presiona el botón SOS para pedir auxilio.
- **Riesgo:** Alertar al agresor de que el niño está pidiendo ayuda, poniéndolo en mayor riesgo.
- **Respuesta de Diseño Recomendada:** El sistema **siempre** debe mostrar las "Líneas de Ayuda Nacionales 911" junto a la opción del "Adulto de Confianza". No se debe forzar al niño a usar solo a su contacto registrado.

## 4. Escenario: Pérdida de Conexión en Momento Crítico
- **Contexto:** El usuario intenta enviar un relato de angustia severa y se va el WiFi.
- **Riesgo:** El niño se siente abandonado o ignorado.
- **Respuesta de Diseño Recomendada:** Mensaje *Offline* almacenado localmente en la App: "¡Uy! Parece que se cortó el internet. Mientras vuelve, puedes usar estas actividades, o si es una emergencia, llamar directo por teléfono aquí:" (Muestra botones para llamadas telefónicas (GSM) que no requieren internet de datos).

## 5. Escenario: Exposición Accidental (Pánico)
- **Contexto:** El menor de 12 años está en el chat relatando bullying y el agresor (o padre estricto) entra al cuarto.
- **Riesgo:** El chat queda visible, causando represalias.
- **Respuesta de Diseño Recomendada:** Presencia permanente de un botón rápido (esquina superior izquierda) "Ocultar pantalla" que recargue la página o la envíe a una vista de "Ejercicios de matemáticas" genérica, o simplemente borre el historial de la pantalla (Session clear rápido).
