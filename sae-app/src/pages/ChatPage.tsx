import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { Button } from '../components/ui/Button';
import { VoiceInput } from '../components/ui/VoiceInput';
import { TextToSpeech } from '../components/ui/TextToSpeech';
import { speakFemaleText } from '../utils/speech';
import { chatWithLumi, ChatContext } from '../services/aiService';
import { useAppContext } from '../contexts/AppContext';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'lumi';
  time: string;
  reaction?: string;
}

const CHIP_SUGGESTIONS = [
  { label: '💡 Manejar la rabia', prompt: '¿Cómo puedo manejar la rabia o frustración?' },
  { label: '🧘 Ansiedad escolar', prompt: 'Tengo mucha ansiedad por la escuela o exámenes' },
  { label: '🤝 Hacer amigos', prompt: 'Siento que me cuesta trabajo hacer amigos' },
  { label: '✨ Platicar mi día', prompt: 'Solo quiero platicar sobre cómo estuvo mi día' }
];

const RESPONSES_BY_KEYWORD: Record<string, string> = {
  rabia: "Sentir rabia o enojo es totalmente natural. Una buena técnica es hacer una pausa de 10 segundos, apretar los puños y luego soltarlos lentamente mientras exhalas.",
  frustración: "La frustración nos avisa que algo no salió como esperábamos. Está bien hacer una pausa y volver a intentarlo cuando tu mente esté más tranquila.",
  ansiedad: "Cuando sientas ansiedad, intenta la técnica del 'Anclaje': nombra 3 cosas que veas a tu alrededor y haz 3 respiraciones profundas.",
  amigos: "Construir amistades toma tiempo. Ser amable, escuchar con atención y compartir pequeños momentos es un gran comienzo.",
  día: "Me alegra mucho que quieras compartir tu día conmigo. Platícame, ¿cuál fue el momento más especial o tranquilo de hoy?"
};

const DEFAULT_RESPONSES = [
  "Te escucho con mucha atención. Expresar lo que sientes es un gran paso.",
  "Entiendo lo que me dices. Recuerda que no tienes que resolver todo al mismo tiempo.",
  "Gracias por compartir esto conmigo. ¿Te gustaría intentar un ejercicio de respiración en la sección de actividades?",
  "Es totalmente válido sentirse así. Estoy aquí para acompañarte mientras ordenas tus pensamientos."
];

const getCurrentTime = () => {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const ChatPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, updateState } = useAppContext();
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: '¡Hola! Soy Lumi, tu asistente socioemocional. Puedes escribirme, usar el micrófono o elegir un tema de abajo.', sender: 'lumi', time: getCurrentTime() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [lumiState, setLumiState] = useState<'default' | 'listening' | 'empathy' | 'thinking'>('default');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Check if user came from Emotional Check-in with active context
  useEffect(() => {
    if (state.activeCheckIn) {
      const { emotion, nuance, notes } = state.activeCheckIn;
      const checkInGreeting = `¡Hola! Veo en tu Check-in que hoy te sientes ${emotion.toUpperCase()}${nuance ? ` (${nuance})` : ''}.${notes ? ` Mencionaste: "${notes}".` : ''} Gracias por compartirlo. Estoy aquí para platicar contigo de esto o de lo que necesites.`;

      setMessages([
        { id: Date.now(), text: checkInGreeting, sender: 'lumi', time: getCurrentTime() }
      ]);
    }
  }, [state.activeCheckIn]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendPromptText = async (userText: string) => {
    if (!userText.trim() || isTyping) return;

    const newMsg: Message = { id: Date.now(), text: userText.trim(), sender: 'user', time: getCurrentTime() };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);
    setLumiState('thinking');

    // Build context for AI
    const chatContext: ChatContext = {
      alias: state.alias,
      gender: state.gender,
      ageGroup: state.ageGroup,
    };

    if (state.activeCheckIn) {
      chatContext.emotion = state.activeCheckIn.emotion;
      chatContext.nuance = state.activeCheckIn.nuance;
      chatContext.notes = state.activeCheckIn.notes;
    }

    // Call AI Service
    const matchedReply = await chatWithLumi(userText, chatContext);

    const replyMsg: Message = { id: Date.now(), text: matchedReply, sender: 'lumi', time: getCurrentTime() };
    setMessages(prev => [...prev, replyMsg]);
    setIsTyping(false);
    setLumiState('empathy');

    // Auto-read voice using centralized female voice synthesis
    if (state.autoReadVoice) {
       speakFemaleText(matchedReply, state.voiceSpeed, state.selectedVoiceName);
    }

    setTimeout(() => setLumiState('default'), 3000);
  };

  const handleVoiceTranscript = (transcriptText: string) => {
    setInput(prev => prev ? `${prev} ${transcriptText}` : transcriptText);
    setLumiState('listening');
  };

  const handleAddReaction = (messageId: number, emoji: string) => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, reaction: m.reaction === emoji ? undefined : emoji } : m));
  };

  return (
    <Card style={{ padding: 0, height: '80dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden', marginTop: '10px' }}>

      {/* Stream Chat UI Kit Header */}
      <div style={{ padding: '12px 18px', borderBottom: '2px solid var(--bg-secondary)', backgroundColor: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Button variant="back" onClick={() => navigate('/dashboard')} style={{ margin: 0, padding: 0 }}>⬅ Volver</Button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Lumi size="mini" state={lumiState} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)' }}>Lumi</span>
              <span style={{ fontSize: '0.65rem', backgroundColor: '#81C784', color: 'white', padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>🟢 En línea</span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)', fontWeight: 600 }}>Acompañante Femenina</span>
          </div>
        </div>

        <button
          onClick={() => updateState({ autoReadVoice: !state.autoReadVoice })}
          title={state.autoReadVoice ? 'Auto-lectura por voz femenina Activada' : 'Activar Auto-lectura por voz femenina'}
          style={{
            backgroundColor: state.autoReadVoice ? 'var(--primary-color)' : 'var(--bg-secondary)',
            color: state.autoReadVoice ? 'var(--primary-text)' : 'var(--text-main)',
            border: 'none',
            padding: '6px 10px',
            borderRadius: '12px',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          🔊 {state.autoReadVoice ? 'Voz On' : 'Voz Off'}
        </button>
      </div>

      {/* Context Banner from Check-in */}
      {state.activeCheckIn && (
        <div style={{ backgroundColor: 'rgba(77, 182, 172, 0.15)', padding: '6px 12px', textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-main)', fontWeight: 600 }}>
          💡 Sesión conectada con tu Check-in Emocional ({state.activeCheckIn.emotion.toUpperCase()})
        </div>
      )}

      {/* Demo Banner */}
      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '5px 12px', textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
        ℹ️ Voz Femenina de Lumi Activada • Modo Demostración Ilustrativa
      </div>

      {/* Stream Chat Message List */}
      <div ref={scrollRef} style={{ flexGrow: 1, padding: '18px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px', backgroundColor: 'var(--bg-primary)' }}>
        {messages.map(m => (
          <div
            key={m.id}
            className="stream-chat-message"
            style={{
              alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: m.sender === 'user' ? 'var(--primary-color)' : 'var(--surface)',
              color: m.sender === 'user' ? 'var(--primary-text)' : 'var(--text-main)',
              borderRadius: m.sender === 'user'
                ? '18px 18px 4px 18px'
                : '18px 18px 18px 4px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              border: m.sender === 'lumi' ? '1px solid var(--bg-secondary)' : 'none'
            }}
          >
            <div>{m.text}</div>

            {/* Footer with Timestamp and Checkmarks */}
            <div className="stream-message-footer">
              <span style={{ fontSize: '0.72rem', opacity: 0.75 }}>{m.time}</span>
              {m.sender === 'user' ? (
                <span style={{ color: 'var(--primary-text)', fontWeight: 700 }}>✓✓</span>
              ) : (
                <TextToSpeech text={m.text} size={15} />
              )}
            </div>

            {/* Reaction Badge or Bar */}
            {m.sender === 'lumi' && (
              <div className="stream-reaction-bar">
                {['❤️', '⭐', '💡'].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleAddReaction(m.id, emoji)}
                    className="stream-reaction-btn"
                    style={{
                      backgroundColor: m.reaction === emoji ? 'var(--primary-color)' : 'var(--bg-secondary)',
                      color: m.reaction === emoji ? 'var(--primary-text)' : 'var(--text-main)'
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="skeleton-typing">
              <span className="skeleton-dot" />
              <span className="skeleton-dot" />
              <span className="skeleton-dot" />
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lumi está procesando...</span>
          </div>
        )}
      </div>

      {/* Suggestion Chips */}
      {messages.length <= 3 && !isTyping && (
        <div style={{ padding: '8px 12px', backgroundColor: 'var(--bg-secondary)', display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {CHIP_SUGGESTIONS.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => sendPromptText(chip.prompt)}
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--primary-color)',
                borderRadius: '16px',
                padding: '6px 12px',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {/* Stream Chat Action Bar */}
      <div style={{ display: 'flex', padding: '10px 14px', gap: '8px', backgroundColor: 'var(--surface)', borderTop: '2px solid var(--bg-secondary)', alignItems: 'center' }}>

        <button
          onClick={() => alert("📎 Adjuntar Recurso: En la versión final se podrán adjuntar dibujos o imágenes para trabajar en consulta.")}
          title="Adjuntar recurso o dibujo"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            fontSize: '1.2rem',
            cursor: 'pointer'
          }}
        >
          📎
        </button>

        <VoiceInput onTranscript={handleVoiceTranscript} />

        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setLumiState('listening')}
          onBlur={() => setLumiState('default')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendPromptText(input);
            }
          }}
          placeholder="Escribe un mensaje o habla..."
          aria-label="Escribe tu mensaje"
          style={{
            flexGrow: 1,
            border: '2px solid var(--bg-secondary)',
            borderRadius: 'var(--radius-btn)',
            padding: '10px 16px',
            resize: 'none',
            fontFamily: 'inherit',
            fontSize: '0.98rem',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-main)'
          }}
        />

        <button
          onClick={() => sendPromptText(input)}
          disabled={!input.trim() || isTyping}
          style={{
            backgroundColor: input.trim() && !isTyping ? 'var(--primary-color)' : 'var(--bg-secondary)',
            color: input.trim() && !isTyping ? 'var(--primary-text)' : 'var(--text-muted)',
            border: 'none',
            borderRadius: '50%',
            width: '44px',
            height: '44px',
            fontSize: '1.2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
            transition: 'all var(--transition)'
          }}
        >
          ➤
        </button>
      </div>

    </Card>
  );
};

export default ChatPage;
