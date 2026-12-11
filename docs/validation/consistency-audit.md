# Auditoría de Consistencia Documental

## 1. Contradicciones Encontradas

### [HALLAZGO-C01] Contradicción en Privacidad (PII) vs Contacto de Confianza
- **Nivel:** Crítico.
- **Evidencia Documental:** `RNF-001` prohíbe explícitamente requerir PII. Sin embargo, `RF-010` y `CU-005` requieren configurar a un Adulto de Confianza, lo cual obliga a recabar un número de teléfono o correo electrónico (PII). 
- **Impacto:** Podría violar las normativas de protección de datos infantiles al recolectar datos de contacto reales, rompiendo la promesa de anonimato inicial.
- **Recomendación:** Supeditar el `RF-010` a la resolución de la decisión `DA-001` (Modelo de Consentimiento).
- **Responsable:** Especialista en Privacidad / Legal.

### [HALLAZGO-C02] Contradicción en Capacidades Offline
- **Nivel:** Alto.
- **Evidencia Documental:** `RF-014` marca las capacidades offline como "Won't Have" (Post-MVP). Sin embargo, `risk-scenarios.md` (Escenario 4) asume que la App guardará localmente un mensaje offline y mostrará botones de llamadas GSM nativas.
- **Impacto:** Desfase entre las expectativas de UX y el alcance real de la ingeniería del MVP.
- **Recomendación:** Alinear UX al MVP y quitar la funcionalidad offline de los escenarios de riesgo inmediatos, o cambiar la prioridad de RF-014.
- **Responsable:** Ingeniero de Requisitos y UX Lead.

## 2. Requisitos sin Trazabilidad (Omisiones)

### [HALLAZGO-A01] Botón de Salida Rápida (Panic Button)
- **Nivel:** Alto.
- **Evidencia Documental:** Múltiples menciones en UX (`wireframes-specification.md` Pantalla 4, y `risk-scenarios.md` Escenario 5) sobre un botón "Ocultar pantalla/Salir rápido". No existe ningún Requisito Funcional (RF) o Caso de Uso (CU) formal que lo respalde.
- **Impacto:** Si no está en el backlog de requisitos, los desarrolladores no lo programarán, dejando una vulnerabilidad crítica documentada en UX pero sin implementación.
- **Recomendación:** Crear el RF correspondiente ("Ocultamiento rápido de sesión").
- **Responsable:** Ingeniero de Requisitos.

## 3. Coherencia de Reglas de Negocio y Recorridos

### [HALLAZGO-M01] Promesas de Confidencialidad
- **Nivel:** Informativo.
- **Evidencia Documental:** Los recorridos en `user-flows.md` y `business-rules.md` (RN-003) se respetan mutuamente. UX especifica un onboarding claro donde no hay "secretos absolutos". Es consistente.

### [HALLAZGO-M02] Criterios de Aceptación Incompletos
- **Nivel:** Medio.
- **Evidencia Documental:** `acceptance-criteria.md`. 
- **Impacto:** Faltan Criterios de Aceptación explícitos para la funcionalidad de Actividades (Spotify/Relajación) (RF-007) y Accesibilidad Visual (RNF-005, alto contraste). 
- **Recomendación:** Ampliar CA para cubrir los RNF críticos.
- **Responsable:** QA / Requisitos.
