# Arquitectura de Información

La estructura de SAE está diseñada para minimizar la carga cognitiva, ofreciendo una navegación plana y directa.

## Árbol de Navegación Principal

```text
[SAE] Inicio / Splash Screen
 ├── 1. Onboarding / Bienvenida
 │    ├── 1.1 Presentación de SAE (Límites de la IA)
 │    └── 1.2 Configuración Inicial
 │         ├── Selección de Rango de Edad (Obligatorio)
 │         └── Selección de Alias (Opcional)
 │
 ├── 2. Tablero Principal (Adaptado por edad)
 │    ├── 2.1 Identificación de Emociones (Diario / Check-in)
 │    ├── 2.2 Chat de Acompañamiento
 │    └── 2.3 Botón SOS Permanente (Ayuda Humana)
 │
 ├── 3. Recursos y Actividades (Biblioteca)
 │    ├── 3.1 Audios de Relajación / Música
 │    └── 3.2 Ejercicios de Respiración
 │
 ├── 4. Red de Apoyo
 │    ├── 4.1 Mi Adulto de Confianza (Configurar / Llamar)
 │    ├── 4.2 Líneas Nacionales de Ayuda (Acceso libre)
 │    └── 4.3 Directorio de Especialistas (Dependencia DA-002)
 │
 └── 5. Información y Privacidad
      └── Términos adaptados (Legales y amigables)
```

## Relación entre Secciones

- **Omnipresencia de la Ayuda:** La sección de "Red de Apoyo" (Específicamente el botón SOS / Llamar Adulto / 911) es **flotante o omnipresente** en el Header o Barra de Navegación principal. Nunca está a más de un toque de distancia, especialmente durante el Chat (2.2).
- **Embudos (Funnels):** 
  - *Funnel Normal:* Tablero (2) -> Check-in de emociones (2.1) -> Chat IA (2.2) -> Sugerencia de Actividad (3.1).
  - *Funnel de Riesgo:* Chat IA (2.2) -> [Detección de Riesgo] -> Bloqueo del Chat -> Red de Apoyo / SOS (4.2).

## Elementos Comunes entre Edades
- El botón de Ayuda / SOS siempre tiene el mismo color (`Rojo Coral`) y ubicación (esquina superior derecha).
- El botón de salir / cerrar sesión (borrar memoria local) es accesible fácilmente para casos donde el menor deba ocultar su actividad de un entorno inseguro.
