# Recorridos de Usuario (User Flows)

## Flujo 1: Primera Visita y Configuración
**Objetivo:** Ingreso sin barreras de PII, conociendo las reglas.
**Entrada:** Landing page de SAE.

```mermaid
graph TD
    A[Inicio SAE] --> B[Pantalla de Bienvenida y Límites IA]
    B --> C{¿Seleccionar Alias?}
    C -->|Sí| D[Ingresa Alias]
    C -->|No| E[Generación de Alias Aleatorio]
    D --> F[Seleccionar Rango de Edad]
    E --> F
    F --> G[Tablero Principal según Edad]
```

## Flujo 2: Identificar Emociones (Grupo A y B)
**Objetivo:** Facilitar la expresión de sentimientos básicos.
**Entrada:** Tablero Principal.

```mermaid
graph TD
    A[Tablero Principal] --> B[¿Cómo te sientes hoy?]
    B --> C[Visualiza Tarjetas de Emociones con Emojis/Texto]
    C --> D[Selecciona 'Triste']
    D --> E[Aparece Mascota 'Lumi' con empatía]
    E --> F[Opción: Cuéntame más / Opción: Vamos a respirar]
```

## Flujo 3: Conversación y Límites
**Objetivo:** Chat seguro que respeta la salida del usuario.
**Entrada:** Tablero Principal (Grupo C).

```mermaid
graph TD
    A[Chat Libre] --> B[Usuario escribe mensaje]
    B --> C[Filtro Pre-IA]
    C -->|Sin Riesgo| D[IA genera respuesta empática]
    D --> E[Usuario decide]
    E -->|Responde| B
    E -->|No quiero hablar| F[Cierre cálido de IA]
    E -->|Cambiar tema| G[Lumi sugiere actividad]
```

## Flujo 4 y 5: Situación Sensible y Necesidad de Apoyo
**Objetivo:** Intervención ante violencia, duelo extremo o autolesión.
**Entrada:** Chat Libre o Botón SOS flotante.

```mermaid
graph TD
    A[Usuario escribe relato de violencia/abuso] --> B[Filtro Pre-IA Detecta Riesgo]
    B --> C[Corte de Conversación de IA]
    C --> D[Pantalla de Contención: 'No estás solo']
    D --> E[Muestra Botones de Acción]
    E --> F[Líneas Nacionales de Ayuda 911]
    E --> G[Avisar a mi Adulto de Confianza - Depende DA-003]
    F --> H[Llamada / Salida de la App Segura]
```
*Nota UX:* No se debe preguntar "Estás seguro" si el usuario presiona llamar al 911. Se asiste directamente.

## Flujo 6: Actividades
**Objetivo:** Afrontamiento y regulación.
**Entrada:** Menú principal o sugerencia de la IA.

```mermaid
graph TD
    A[Tablero Principal] --> B[Sección 'Relajarse']
    B --> C[Selecciona 'Escuchar Música']
    C --> D[Reproductor Integrado Spotify]
    D --> E[Opción de volver al chat en cualquier momento]
```
