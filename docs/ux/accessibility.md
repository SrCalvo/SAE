# Lineamientos de Accesibilidad Cognitiva y Visual

Los diseños de SAE deben aspirar a cumplir con WCAG 2.2 Nivel AA, con ajustes específicos para el desarrollo neurocognitivo infantil.

## 1. Contraste y Tipografía
- **Contraste Mínimo:** Todos los textos principales (ej. `Gris Pizarra Oscuro` #333333 sobre fondos claros) deben tener un ratio de contraste de al menos 4.5:1. 
- **Tamaño de Texto:** 
  - Grupos A y B: Tamaño base de fuente de `18px` a `20px` para facilitar la lectura incipiente. 
  - Grupo C: Tamaño base `16px`.
- **Interlineado:** Mínimo de 1.5 veces el tamaño de la fuente para evitar dislexia por apilamiento.

## 2. Objetivos Táctiles (Touch Targets)
- Ningún botón interactivo medirá menos de `48x48 px`. 
- El espaciado (gap) entre botones adyacentes (ej. entre opciones de emociones) será de al menos `16px` para evitar toques accidentales por problemas de motricidad fina.

## 3. Accesibilidad Cognitiva y Reducción de Carga
- **Lenguaje Claro (Plain Language):** Evitar frases en pasiva, dobles negaciones y metáforas complejas, especialmente en grupos A y B.
- **Iconografía Acompañante:** Toda acción principal basada en texto (ej. "Llamar ayuda", "Respirar", "Salir") debe ir acompañada de un ícono universal y claro.
- **Reducción de Memoria a Corto Plazo:** El sistema no debe requerir que el menor recuerde información de pantallas pasadas. Si la IA pregunta algo basado en un mensaje anterior, debe citar brevemente a qué se refiere.

## 4. Alternativas y Tolerancia a Errores
- **Alternativas a la lectura:** Para el grupo A (3-6 años), el sistema a futuro requerirá integración de Text-to-Speech (TTS) natural. Actualmente, las respuestas deben ser predecibles mediante colores y formas.
- **Tolerancia a toques accidentales:** Botones destructivos o de salida no deben ejecutarse al roce; los flujos críticos como salir en caso de que alguien entre al cuarto ("Botón de pánico/cierre rápido") deben ser de acción en 1 solo tap continuo.

## 5. Reducción de Movimiento
- Respetar la preferencia `prefers-reduced-motion` del sistema operativo (CSS).
- Prohibir parpadeos a más de 3 destellos por segundo (riesgo de convulsiones fotosensibles).
- Las animaciones de "Lumi" deben ser lentas y cíclicas (tipo respiración), nunca espasmódicas.
