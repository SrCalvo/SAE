# Nivel de Preparación para la Implementación

El siguiente documento presenta el estado actual de los módulos frente a posibles bloqueos por decisiones no tomadas o arquitectura incompleta.

## Matriz de Módulos

| Nombre del Módulo | Requisitos | Estado Documental | Dependencias Abiertas | Riesgos Técnicos | Recomendación (Estado) |
|-------------------|------------|-------------------|-----------------------|------------------|------------------------|
| **1. Bienvenida y Onboarding (Límites)** | RF-001, RF-002 | Completo | Ninguna para prototipo visual | Bajo | **Listo para Prototipo UI** |
| **2. Tablero de Emociones (Fijo)** | RF-003, RF-004 | Completo | Ninguna | Bajo | **Listo para Prototipo UI** |
| **3. Chat Acompañamiento IA** | RF-005, RF-006 | Definido en UX, pero bloqueado técnicamente | DA-005 (Proveedor IA), DA-007 (Retención Logs) | Alto (Costos, Latencia, Fuga de Datos) | **Bloqueado para Implementación Backend** (Apto solo para Mockup Visual) |
| **4. Protección y Riesgo (Pre-IA)** | RF-011, RF-012 | Específico en Reglas de Negocio (RN-005) | DA-008 (Criterios de Escalamiento / Diccionario RegEx) | Crítico (Falsos Negativos pueden ser mortales) | **Requiere Revisión (Construir Diccionario primero)** |
| **5. Recursos y Actividades** | RF-007 | Funcional (Basado en Spotify actual) | Ninguna | Bajo (Dependencia del iFrame 3ros) | **Listo para Integrar** |
| **6. Red de Apoyo (Contactos)** | RF-010 | Incompleto por Contradicción | DA-001 (PII de Menores), DA-003 | Crítico (Privacidad de PII) | **Bloqueado Totalmente** |
| **7. Directorio Especialistas** | RF-008, RF-009 | Concepto Futuro (Post-MVP) | DA-002 (Verificación Médica) | Alto (Responsabilidad Legal) | **No Iniciar (Post-MVP)** |

## Módulos aptos para prototipado
Las secciones de **Bienvenida (Onboarding), Selección de Rango de Edad, Diario Emocional Visual y Recursos de Relajación (Spotify)** se pueden maquetar y programar en Frontend inmediatamente, pues no dependen de arquitecturas de IA ni vulneran datos personales, permitiendo avanzar con la cara visual del proyecto.