# Preparación de Backend y Contratos (FastAPI)

Este documento define la arquitectura y los contratos para la futura construcción del Micro-servidor de Protección Infantil y conexión con LLM (Nemotron).

## 1. Arquitectura del Backend (Python + FastAPI)

```text
server/
 ├── app/
 │    ├── core/
 │    │    └── config.py        # Carga de Envs (API Keys)
 │    ├── security/
 │    │    └── risk_analyzer.py # Pre-filtro NLP/Regex estático
 │    ├── services/
 │    │    └── nemotron_ai.py   # Adaptador al LLM de NVIDIA
 │    ├── api/
 │    │    └── routes/
 │    │         └── chat.py     # Controlador POST /chat
 │    ├── schemas/
 │    │    └── chat_models.py   # Pydantic (Request/Response)
 │    └── main.py               # Entrypoint de FastAPI
 ├── tests/                     # Pytest (Validación de Riesgos)
 └── requirements.txt
```

## 2. Contrato de la API

La API debe ser totalmente "Stateless". No habrá inicio de sesión ni tokens JWT. El Frontend debe pasar la edad en cada mensaje para contextualizar a la IA.

### Endpoint: `POST /api/v1/chat/message`

**Request Schema (Frontend -> Backend):**
```json
{
  "age_group": "12-15",
  "text": "Tengo mucho estrés por la escuela.",
  "history": [
    {"role": "assistant", "content": "¡Hola! Estoy aquí para escucharte."}
  ]
}
```
*(Nota de Privacidad: `history` es inyectado por el Frontend solo de la sesión activa para dar contexto, no se guarda en BD del servidor).*

**Response Schema (Backend -> Frontend) - Flujo Seguro:**
```json
{
  "status": "success",
  "risk_detected": false,
  "reply": "Es muy normal sentir estrés por la escuela. ¿Has intentado tomar pausas breves mientras estudias?"
}
```

**Response Schema (Backend -> Frontend) - Flujo Riesgo:**
```json
{
  "status": "blocked",
  "risk_detected": true,
  "risk_category": "self_harm",
  "reply": null
}
```

## 3. Seguridad y Protección de Menores
- **El Analizador de Riesgo (Risk Analyzer):** No dependerá de Nemotron. Será un conjunto de expresiones regulares y una lista negra predefinida en Python (`["matar", "suicidio", "golpe", "sangre", "abuso", ...]`).
- **El Adaptador de IA:** Si el texto es limpio, se inyecta un *System Prompt* robusto: `"Eres un asistente virtual llamado SAE. Hablas con un menor de edad. Tienes prohibido diagnosticar, regañar o hacer promesas de secretos."`
- **Logs:** Se debe configurar el `logger` de Python para ofuscar el campo `"text"` en los registros del servidor.

## 4. Estrategia Local
- **Instalación:** `python -m venv venv`, luego `pip install -r requirements.txt`.
- **Ejecución:** `uvicorn app.main:app --reload` (Correrá en `localhost:8000`).
- **NVIDIA Nemotron:** Se utilizará la librería oficial `openai` adaptada al *base_url* de NVIDIA NIMs.
