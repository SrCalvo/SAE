# Sistema de Diseño y Sistema Visual (Design System)

## 1. Identidad Visual
**Nombre Visible:** SAE
**Estilo Visual:** Cálido (Warm), amigable, seguro, espacioso y libre de estímulos abrumadores.
**Sensación:** Un refugio seguro. No debe sentirse como un entorno clínico, médico o escolar estricto. Tampoco debe emular un videojuego hiperestimulante. Transmite tranquilidad, respeto y empatía.

## 2. Paleta Cromática
La paleta prioriza el contraste accesible (WCAG 2.2 AA) manteniendo una temperatura visual cálida.

- **Color Principal (Acciones primarias):** `Teal Suave (#4DB6AC)` - Transmite calma, serenidad y confianza sin ser institucional. Texto sobre este color debe ser oscuro o blanco dependiendo del contraste.
- **Color Secundario (Acompañamiento):** `Naranja Pastel / Durazno (#FFB380)` - Aporta calidez, cercanía y energía positiva moderada.
- **Color de Fondo (Superficies):** `Blanco Hueso / Off-White (#FDFDFD a #F5F5F5)` - Reduce la fatiga visual característica del blanco puro.
- **Color de Texto Principal:** `Gris Pizarra Oscuro (#333333)` - Para máxima legibilidad sin el contraste agresivo del negro absoluto.
- **Color de Texto Secundario:** `Gris Medio (#555555)` - Para textos de ayuda o placeholders.
- **Color de Alerta/Emergencia (Solo para botones SOS):** `Rojo Coral (#E57373)` - Llamativo pero no agresivo, usado exclusivamente para contacto de emergencia o botones de ayuda.

## 3. Tipografía
Reutilizando las familias tipográficas actuales definidas en el proyecto base:
- **Títulos y Encabezados:** `Montserrat` (Pesos: 600, 700). Proyecta claridad y estructura amigable.
- **Cuerpo de Texto y Botones:** `Poppins` (Pesos: 300, 400, 600). Altamente legible, formas redondeadas que empatan con la estética infantil y juvenil.

## 4. Diseño de la Mascota Conceptual
**Nombre sugerido conceptualmente:** "Lumi" (derivado de luz/acompañamiento).
- **Concepto:** Una pequeña chispa de luz, nube suave o forma abstracta amigable. No debe ser un animal hiperrealista, ni un humanoide adulto. 
- **Apariencia:** Formas redondas (círculos orgánicos), sin bordes afilados. Diseño plano (flat design) o 3D muy suave (soft clay).
- **Personalidad visual:** Paciente, atenta, no invasiva. No tiene insignias de autoridad (no usa batas médicas ni uniformes).
- **Expresiones:**
  - *Escuchando:* Ojos grandes, postura inclinada hacia adelante.
  - *Empatizando:* Ojos semicerrados, colores ligeramente más cálidos.
  - *Alerta (Emergencia):* Expresión de preocupación sutil, cediendo protagonismo a los botones de ayuda humana.
- **Límites de Uso:** Lumi **no** aparece sonriendo durante relatos de trauma o duelo. Lumi **cede el espacio** (desaparece de la UI principal) cuando se activan protocolos de riesgo, para no infantilizar situaciones de emergencia real ni distraer de los botones de ayuda humana.

## 5. Componentes UI (Tokens Visuales)
- **Botones:** Bordes completamente redondeados (`border-radius: 24px` o `pill-shape`). Espaciado interno amplio (`padding: 12px 24px`) para facilitar el toque (Touch Targets grandes).
- **Tarjetas (Cards):** Fondos blancos o ligeramente tintados, bordes redondeados (`border-radius: 16px`), sombras muy sutiles (`box-shadow: 0 4px 12px rgba(0,0,0,0.05)`) para separar del fondo sin ruido visual.
- **Campos de Texto:** Bordes suaves, estados de "focus" resaltados con el `Teal Suave`, mensajes de ayuda integrados para el grupo C (12-15 años).
- **Microinteracciones:** Transiciones de estado (hover, click) suaves (300ms ease-in-out). Sin parpadeos ni animaciones bruscas.
