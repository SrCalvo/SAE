/**
 * aiService.ts
 *
 * Servicio encargado de la comunicación con el backend (Agente IA Lumi).
 * Soporta un modo 'local' (mock) para desarrollo/demostración y un modo 'production'
 * que apuntará al endpoint de FastAPI.
 */

// Toggle this variable to switch between mock responses and real API calls
const IS_PRODUCTION = false; // Change to true when backend is ready
const API_URL = 'http://localhost:8000/api/v1/chat'; // Replace with actual backend URL

export interface ChatContext {
  emotion?: string;
  nuance?: string;
  notes?: string;
  alias?: string;
  gender?: 'girl' | 'boy' | 'neutral';
  ageGroup?: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'lumi';
  time: string;
  reaction?: string;
}

const DEMO_RESPONSES = [
  "Te escucho con mucha atención. Expresar lo que sientes es un gran paso.",
  "Entiendo lo que me dices. Recuerda que no tienes que resolver todo al mismo tiempo.",
  "Es muy válido sentirse así. Estoy aquí para acompañarte.",
  "Gracias por compartir eso conmigo. A veces solo hablarlo ayuda a sentirnos más ligeros."
];

const RESPONSES_BY_KEYWORD: Record<string, string> = {
  rabia: "Sentir rabia o enojo es totalmente natural. Una buena técnica es hacer una pausa de 10 segundos, apretar los puños y luego soltarlos lentamente mientras exhalas.",
  frustración: "La frustración nos avisa que algo no salió como esperábamos. Está bien hacer una pausa y volver a intentarlo cuando tu mente esté más tranquila.",
  ansiedad: "Cuando sientas ansiedad, intenta la técnica del 'Anclaje': nombra 3 cosas que veas a tu alrededor y haz 3 respiraciones profundas.",
  amigos: "Construir amistades toma tiempo. Ser amable, escuchar con atención y compartir pequeños momentos es un gran comienzo.",
  día: "Me alegra mucho que quieras compartir tu día conmigo. Platícame, ¿cuál fue el momento más especial o tranquilo de hoy?"
};

export const chatWithLumi = async (
  userText: string,
  context: ChatContext
): Promise<string> => {
  if (!IS_PRODUCTION) {
    // Mock Mode
    return new Promise((resolve) => {
      setTimeout(() => {
        let matchedReply = '';
        const lower = userText.toLowerCase();
        for (const key of Object.keys(RESPONSES_BY_KEYWORD)) {
          if (lower.includes(key)) {
            matchedReply = RESPONSES_BY_KEYWORD[key];
            break;
          }
        }
        if (!matchedReply) {
          matchedReply = DEMO_RESPONSES[Math.floor(Math.random() * DEMO_RESPONSES.length)];
        }
        resolve(matchedReply);
      }, 1500); // Simulate network latency (1.5s)
    });
  } else {
    // Production Mode (FastAPI Integration)
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userText,
          context: context
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      return data.reply || "Lo siento, tuve un pequeño problema conectándome. ¿Podrías repetirlo?";
    } catch (error) {
      console.error('Error communicating with Lumi backend:', error);
      return "Hubo un error de conexión. Por favor, intenta de nuevo más tarde.";
    }
  }
};
