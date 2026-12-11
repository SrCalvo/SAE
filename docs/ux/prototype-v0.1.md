# Prototipo Frontend v0.1

El prototipo v0.1 de SAE se ha implementado de manera exitosa preservando la arquitectura web pura (HTML/CSS/JS) sin *frameworks* de terceros, logrando una SPA (Single Page Application) navegable y altamente personalizable.

## 1. Identidad Visual "Refugio Seguro"
Se ha construido un sistema visual libre de estímulos agresivos, implementando:
- **Lumi:** Representado conceptualmente mediante CSS puro con animaciones sutiles (morphing lento), diseñado para transmitir tranquilidad sin depender de imágenes o assets comerciales.
- **Tipografía:** Montserrat y Poppins.
- **Formas:** Bordes redondeados generosos (16px a 24px) y botones amplios para facilitar la interacción de los menores.

## 2. Pantallas Implementadas
1. **Bienvenida (Onboarding):** Establece los límites, aclara que SAE es un programa y no una persona.
2. **Selección de Edad:** Recaba el "Alias" (sin PII) y segmenta al usuario en 3 grupos.
3. **Tablero Principal:** Saludo, instancia a Lumi y puntos de entrada a las rutas principales.
4. **Cuestionario Emocional:** Reestructuración de la versión antigua en tarjetas grandes con emojis interactivos, adaptando la cantidad de *inputs* de acuerdo con la edad del menor.
5. **Actividades:** Integración del reproductor de Spotify preexistente.
6. **Mi Espacio:** Configuración de personalización avanzada (Temas, Estilos, Accesibilidad).

## 3. Comportamiento por Edad
A través de selectores CSS (ej. `body[data-age="3-6"] .hide-for-kids`), el DOM se adapta inmediatamente:
- **3 a 6 años:** Solo ven emojis gigantes. Las preguntas textuales complejas (sueño, energía, desafío) desaparecen y el *submit* es inmediato con un solo botón visual.
- **7 a 11 años:** Ven los emojis y pueden acceder al cuestionario de texto corto si lo desean.
- **12 a 15 años:** No ven el botón "Ya terminé" dirigido a niños, obligando a una navegación más madura con la caja de texto libre para detallar su relato.

## 4. Limitaciones Actuales (By Design)
- **Cero Integración Backend:** El botón de "Ayuda SOS" en la navegación es funcional en UI, pero solo lanza una alerta simulada, ya que su implementación exige integración con pasarelas telefónicas u ONGs.
- **Prompts de IA ocultos:** La generación de la cadena de texto de la IA sigue operando *under the hood*, pero se muestra de manera minimalista para no romper la inmersión del prototipo visual. No hay llamadas a ninguna API real.
- **Persistencia Restringida:** Los datos emocionales no se guardan en el Local Storage por política de seguridad del MVP. Todo se borra al cerrar la sesión/refrescar (a excepción de las preferencias de color visual).
