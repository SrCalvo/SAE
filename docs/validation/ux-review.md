# Revisión de Identidad Visual y Diseño (UX/UI)

## 1. Identidad Visual y Paleta Cromática

### [HALLAZGO-UX01] Fallo de Contraste en Paleta Base
- **Nivel:** Alto.
- **Evidencia Documental:** `design-system.md` propone Color Principal `Teal Suave (#4DB6AC)`.
- **Análisis:** El texto en blanco (`#FFFFFF`) sobre `#4DB6AC` tiene un ratio de contraste aproximado de 2.3:1, lo que **falla** las normativas WCAG 2.2 AA (mínimo 4.5:1 para texto normal). 
- **Impacto:** Menores con deficiencia visual o exposición directa a luz solar no podrán leer los botones primarios.
- **Recomendación:** Especificar en el `design-system.md` que todo texto sobre el color primario debe ser `Gris Pizarra Oscuro (#333333)` (que otorga un ratio > 6:1), o bien oscurecer el Teal principal a algo como `#00796B`.
- **Responsable:** UI Designer.

## 2. Mascotas y Acompañamiento ("Lumi")

### [HALLAZGO-UX02] Antropomorfización y Límites de "Lumi"
- **Nivel:** Medio.
- **Evidencia Documental:** `design-system.md` limita exitosamente la aparición de Lumi en casos graves.
- **Impacto:** Es necesario especificar formalmente en los *guidelines* de lenguaje (Copywriting) que Lumi debe referirse a sí mismo(a) como "un programa" o "tu compañero virtual", para evitar que menores muy pequeños (3-6 años) desarrollen dependencia emocional hacia un ente artificial. 
- **Recomendación:** Añadir guía de voz y tono para el Grupo A.
- **Responsable:** UX Writer.

## 3. Escenarios Críticos (Privacidad y Protección)

### [HALLAZGO-UX03] Falsa promesa del "Botón de escape rápido"
- **Nivel:** Alto.
- **Evidencia Documental:** `risk-scenarios.md` (Escenario 5) promete "borrar el historial de la pantalla". 
- **Análisis Tecnológico:** Por motivos de seguridad de los navegadores, JavaScript no puede borrar el historial del navegador (`history`) ni evadir el tráfico interceptado por una red doméstica configurada por un agresor. 
- **Impacto:** Falsa sensación de seguridad en el usuario.
- **Recomendación:** Renombrar la función a "Esconder Pantalla" y documentar la limitación técnica real (solo podemos vaciar el DOM actual o redireccionar a otra URL benigna de inmediato, como Wikipedia).
- **Responsable:** UX Designer / Arquitecto de Software.

### [HALLAZGO-UX04] Interfaz del Módulo SOS Independiente
- **Nivel:** Informativo (Positivo).
- **Evidencia Documental:** Los flujos (Flujo 4 y 5 en `user-flows.md`) desvinculan correctamente la pantalla de contención del motor de IA. La experiencia está bien diseñada y salvaguarda al menor según `RN-005`.
