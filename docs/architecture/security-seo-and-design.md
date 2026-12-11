# Especificación Técnica: SEO, Seguridad de Código, Datos Estructurados y Accesibilidad (WCAG 2.2 AA)

## 1. Datos Estructurados (Schema.org JSON-LD)
Para posicionar institucionalmente a SAE en motores de búsqueda como una aplicación web educativa y de bienestar para menores en México, se implementa el esquema `Schema.org/WebApplication`:

```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "SAE - Sistema de Acompañamiento Emocional",
  "alternateName": "SAE México",
  "url": "https://srcalvo.github.io/SAE/",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires JavaScript. Requires HTML5.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "MXN"
  },
  "audience": {
    "@type": "PeopleAudience",
    "suggestedMinAge": "3",
    "suggestedMaxAge": "15",
    "geographicArea": "Mexico"
  },
  "description": "Plataforma web gratuita e interactiva de acompañamiento socioemocional y exploración de emociones para niños, niñas y adolescentes en México.",
  "medicalDisclaimer": "SAE es una herramienta digital educativa y no reemplaza la atención psicológica, médica ni los servicios de emergencia."
}
```

## 2. Metadatos SEO, Open Graph y Twitter Cards
- **Title:** `SAE — Sistema de Acompañamiento Emocional para Niños y Adolescentes`
- **Description:** `Refugio digital seguro e interactivo para explorar emociones, realizar ejercicios de respiración guiada y encontrar herramientas socioemocionales para menores en México.`
- **Keywords:** `Acompañamiento emocional niños, Salud mental infantil México, Expresión de emociones adolescentes, Respiración guiada niños, Refugio digital seguro`
- **Open Graph / Twitter:**
  - `og:title`: SAE — Sistema de Acompañamiento Emocional
  - `og:description`: Espacio seguro y cálido para la exploración emocional de niñas, niños y adolescentes en México.
  - `og:image`: URL directa al logotipo/card oficial de Lumi.
  - `og:type`: `website`

## 3. Seguridad de Código (CSP, HTTPS y Anti-XSS)
1. **Forzado de HTTPS:** Redirección automática de HTTP a HTTPS en la cabecera HTML.
2. **Content Security Policy (CSP):** Restringe la ejecución de scripts no autorizados:
   `default-src 'self'; script-src 'self' 'unsafe-inline' https://fonts.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; iframe-src https://open.spotify.com;`
3. **Sanitización Anti-XSS (Input Cleaning):** Función utilitaria `sanitizeInput()` que convierte caracteres especiales (`<`, `>`, `&`, `"`, `'`) a entidades HTML seguras antes de renderizarlos en el Chat o Diario de Gratitud.

## 4. Favicon Dinámico en SVG
Se integra un Favicon vectorial SVG nativo representando la silueta luminosa de Lumi con sus mejillas rosadas, escalable a cualquier resolución (16x16, 32x32, 180x180 Apple Touch Icon) sin pérdida de nitidez ni consumo de ancho de banda.

## 5. Auditoría de Accesibilidad (WCAG 2.2 AA)
- **Contraste de Color:** Todos los pares de texto/fondo cumplen el ratio de contraste mínimo de 4.5:1 (Texto normal) y 3:1 (Texto grande y componentes interactivos).
- **Alt Text Audit:** Todo elemento de imagen posee una descripción adecuada (`alt="Lumi, acompañante virtual"`) y los elementos puramente decorativos tienen `aria-hidden="true"`.
- **Modo 404 de Contención:** Si el usuario intenta acceder a una ruta inexistente, Lumi aparece ofreciendo contención amable y un botón para volver al refugio seguro.
