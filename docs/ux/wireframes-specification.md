# Especificaciones para Wireframes

Esta guía describe el contenido y propósito de las pantallas principales, sirviendo como base para el diseño visual en Figma o similar.

## 1. Pantalla: Bienvenida y Onboarding
- **Objetivo:** Introducir la herramienta y sus límites éticos de forma amigable.
- **Grupo:** Todos (La interfaz es universal en este paso).
- **Elementos Visuales:** Logotipo de SAE, ilustración de "Lumi" (la mascota abstracta) saludando, fondo `Blanco Hueso`.
- **Acciones Disponibles:** Botón primario "Comenzar".
- **Mensaje Importante:** "Soy SAE, tu acompañante virtual. No soy un doctor ni una persona real, pero estoy aquí para escucharte y ayudarte." (Letra grande, `Poppins`).

## 2. Pantalla: Selección de Edad y Alias
- **Objetivo:** Recabar configuración inicial sin vulnerar PII.
- **Elementos Visuales:** 
  - Campo de texto (opcional) para Alias. "Puedes usar un apodo o nombre inventado."
  - 3 Tarjetas visuales grandes para seleccionar edad: [3 a 6] (Dibujo de niño pequeño), [7 a 11] (Niño mediano), [12 a 15] (Adolescente).
- **Acciones:** Selección de tarjeta, Botón secundario "Generar nombre sorpresa".
- **Comportamiento Móvil:** Tarjetas apiladas verticalmente.

## 3. Pantalla: Tablero (Dashboard) - Versión 7-11 años
- **Objetivo:** Interfaz de punto de entrada diario.
- **Elementos Visuales:** 
  - Header: Saludo personalizado ("Hola, [Alias]"), Icono SOS (`Rojo Coral`) arriba a la derecha.
  - Centro: Pregunta "¿Cómo te sientes hoy?" con 5 emojis grandes interactivos (Feliz, Normal, Triste, Enojado, Asustado).
  - Inferior: Tarjeta "Actividad sugerida" (Ej. Respiración).
- **Acciones:** Tocar emoción lleva al flujo de Chat Guiado.

## 4. Pantalla: Chat de Acompañamiento
- **Objetivo:** Espacio seguro de conversación.
- **Elementos Visuales:**
  - Header: Botón "Salir/Cerrar rápido", Botón SOS.
  - Burbujas de chat. Las de "Lumi" tienen fondo `Teal Suave`, las del usuario fondo gris claro.
  - Inferior: Caja de texto (Input) adaptativa, Botón enviar. Para 3-6 años, este input se reemplaza por botones de opciones predefinidas y un botón de micrófono (futuro).
- **Mensaje Importante:** "Recuerda que si necesitas ayuda urgente, puedes presionar el botón SOS." (Aparece periódicamente o tras silencios prolongados).

## 5. Pantalla: Alerta SOS / Contención
- **Objetivo:** Ofrecer vías de escape humano cuando el usuario reporta violencia o pulsa SOS.
- **Elementos Visuales:**
  - Fondo cálido pero sólido (No usar rojo alarma que genere pánico, preferir un `Teal` más profundo).
  - Lumi **no aparece** en esta pantalla. (Diseño serio y contenedor).
  - Título grande: "Lo que me cuentas es importante. No estás solo."
- **Componentes:**
  - Tarjeta 1: "Hablar con mi persona de confianza" (si está configurada).
  - Tarjeta 2: Botones directos para llamar al 911 o Líneas de Vida.
- **Requisitos vinculados:** RF-011, RF-012, RN-005.
