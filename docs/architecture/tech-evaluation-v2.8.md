# Evaluación Tecnológica SAE - Fase 2.8 (Backend y Arquitectura)

Este documento presenta una comparativa tecnológica exhaustiva para tomar decisiones sobre el *Stack* definitivo de SAE, considerando que el alojamiento será Render (plan gratuito), presupuesto $0, y se requiere integración con el modelo de IA `nvidia/nemotron-3.5-super-vl-120b-a12b`.

---

## 1. Evaluación de Frontend

Aunque el prototipo v0.2 funciona con Vanilla JS, la complejidad en el manejo de estado (edad, temas, flujos de chat) exige adoptar un framework moderno que soporte compilación multiplataforma (PWA/Capacitor).

| Tecnología | Mantenibilidad | Curva de Aprendizaje | Ecosistema / Capacitor | Veredicto |
|------------|----------------|----------------------|------------------------|-----------|
| **Vanilla JS (Modular)** | Muy Baja (Espagueti a futuro) | Muy Fácil | Pobre | **Descartado** para producción de SPA compleja. |
| **React + Vite + TS** | Alta (Estándar de industria) | Moderada (Hooks) | Excelente | **Altamente Recomendado.** |
| **Vue + Vite + TS** | Muy Alta (Composition API limpia) | Fácil | Muy Bueno | **Altamente Recomendado.** |

* **Recomendación Frontend:** **React + Vite + TypeScript**.
* **¿Por qué?:** Aunque Vue es más fácil, el ecosistema de **React** domina el desarrollo móvil híbrido (Capacitor/React Native). Garantiza que si SAE evoluciona a una App nativa compleja a futuro, habrá toneladas de recursos, librerías y documentación disponible para el equipo. Permite alojar los estáticos en **GitHub Pages gratis**.

---

## 2. Evaluación de Backend (BFF y API)

El backend de SAE no es un monolito que deba escupir HTML (Por eso se descarta PHP/Laravel). Es un servidor "Proxy" o **BFF (Backend For Frontend)**. Su única labor es: Recibir texto -> Analizar si es suicidio/violencia -> Si es seguro, inyectar la API Key oculta -> Llamar a NVIDIA Nemotron -> Devolver el texto al Frontend.

| Tecnología | Escalabilidad | Seguridad (NLP/Regex) | Integración Nemotron/IA | Memoria / Render Free |
|------------|---------------|-----------------------|-------------------------|-----------------------|
| **Node.js + TS (Express/Fastify)** | Muy Alta | Media (Librerías JS limitadas) | Muy Buena | Excelente (Bajo consumo) |
| **Python + FastAPI** | Muy Alta | **Excelente** (Pydantic / Regex nativo) | **Sobresaliente** (Estándar IA) | Buena (FastAPI es ligero) |

* **Recomendación Backend:** **Python + FastAPI**.
* **¿Por qué?:** El corazón del backend de SAE es la **Capa de Protección Infantil**. Python tiene el mejor ecosistema para procesamiento de lenguaje natural (NLP), filtros de groserías, evaluación de sentimientos rápidos y validación de esquemas con `Pydantic`. Además, los SDK de NVIDIA / OpenAI funcionan de manera nativa y con soporte de primer nivel en Python. 

---

## 3. Desafíos y Evaluación de RENDER (Plan Gratuito)

Implementar el backend en la capa gratuita de Render.com impone severas restricciones arquitectónicas:

1. **Suspensión por Inactividad (Sleep Mode):** El servidor se suspende si no recibe tráfico en 15 minutos. 
   - *Impacto:* La primera vez que un niño escriba, el mensaje tardará entre 30 y 50 segundos en ser procesado mientras el contenedor despierta. Esto frustrará al usuario.
   - *Solución UX:* El Frontend deberá estar preparado para manejar este "Cold Start" mostrando una animación muy larga ("Lumi está despertando...") y no lanzar un error de Timeout (Cortar la petición en el Frontend recién a los 60s).
2. **Sistema de Archivos Efímero:**
   - *Impacto:* No podemos guardar logs emocionales en archivos de texto locales (como `logs.txt`), pues Render los borra en cada reinicio.
   - *Solución:* Enviar los errores a la consola (`stdout`) o integrar a futuro un Logger cloud. Todo estado será "Stateless" (sin memoria). No se usarán Bases de Datos por ahora (cumpliendo el límite de $0).
3. **Limitaciones de Instancia:** RAM muy limitada (512MB). FastAPI es capaz de correr sin problemas en esta memoria al no usar Bases de datos complejas.

---

## 4. Contratos de Comunicación (API Design)

El contrato entre React y FastAPI debe ser estricto para evitar filtraciones de datos (PII).

**POST** `/api/v1/chat`
* **Request (Frontend a Backend):**
```json
{
  "age_group": "12-15",
  "message": "Me siento muy triste hoy",
  "session_id": "uuid-temporal-no-pii"
}
```

* **Response (Backend a Frontend - Flujo Seguro):**
```json
{
  "status": "success",
  "risk_detected": false,
  "reply": "Lamento mucho que te sientas así. ¿Te gustaría contarme un poco más?"
}
```

* **Response (Backend a Frontend - Flujo Peligro/Autolesión):**
```json
{
  "status": "blocked",
  "risk_detected": true,
  "risk_type": "self_harm",
  "reply": null
}
```
*(El Frontend interpreta el `blocked` y activa la pantalla roja SOS inmediatamente sin esperar nada más).*

---

## 5. Propuesta de Arquitectura Objetivo

1. **Frontend (GitHub Pages):** Aplicación `React.js (Vite)`. Guarda el tema y edad en `localStorage`. Envía el mensaje al servidor.
2. **Backend (Render):** Aplicación `FastAPI (Python)`. 
   - *Módulo A (Shield):* Recibe mensaje. Evalúa regex de emergencia. Si hay emergencia, devuelve `blocked`.
   - *Módulo B (Brain):* Si no hay riesgo, toma la variable de entorno `NVIDIA_API_KEY`, arma un prompt de sistema estricto (ej. "Eres un acompañante virtual para adolescentes..."), llama a la API de **Nemotron-3.5**, recibe el mensaje y lo retorna.

---

## 6. Riesgos Técnicos y Próximos Pasos

* **Riesgo Crítico (Render Sleep):** Si la API de Render duerme, y a su vez, la API de NVIDIA tarda en generar la inferencia, la conexión HTTPS puede expirar. 
* **Paso 1 (Inmediato):** Autorizar la creación de la estructura base del Backend en una subcarpeta (ej. `/server` o `/backend`) dentro de este repositorio con la configuración de `FastAPI`.
* **Paso 2:** Autorizar la migración del Frontend actual a una arquitectura basada en componentes Vite, asegurando que el prototipo actual v0.2 siga funcionando de forma local antes de eliminar los archivos antiguos.
