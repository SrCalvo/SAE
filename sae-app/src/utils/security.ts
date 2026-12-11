/**
 * Utilitarios de Seguridad y Sanitización para SAE
 */

/**
 * Sanitiza una cadena de texto para evitar inyecciones XSS
 */
export function sanitizeInput(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Rate Limiter simple en memoria para prevenir spam de mensajes
 */
class MessageRateLimiter {
  private lastMessageTime = 0;
  private readonly minIntervalMs = 1000; // Máximo 1 mensaje por segundo

  public canSendMessage(): boolean {
    const now = Date.now();
    if (now - this.lastMessageTime < this.minIntervalMs) {
      return false;
    }
    this.lastMessageTime = now;
    return true;
  }
}

export const rateLimiter = new MessageRateLimiter();
