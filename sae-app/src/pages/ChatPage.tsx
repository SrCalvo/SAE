import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { Button } from '../components/ui/Button';
import { VoiceInput } from '../components/ui/VoiceInput';
import { TextToSpeech } from '../components/ui/TextToSpeech';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'lumi';
}

const DEMO_RESPONSES = [
  "Te escucho con atención. Hablar de lo que sentimos es muy valioso.",
  "Entiendo lo que me dices. Recuerda que no tienes que resolver todo de golpe.",
  "Gracias por compartir esto conmigo. ¿Te gustaría intentar un ejercicio de respiración en la sección de actividades?",
  "Es totalmente válido sentirse así. Estoy aquí para acompañarte mientras ordenas tus pensamientos."
];

const ChatPage: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: '¡Hola! Soy Lumi. Este es un espacio tranquilo donde puedes platicar lo que quieras (escribiendo o hablando por micrófono).', sender: 'lumi' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [lumiState, setLumiState] = useState<'default' | 'listening' | 'empathy'>('default');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userText = input.trim();
    const newMsg: Message = { id: Date.now(), text: userText, sender: 'user' };

    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);
    setLumiState('listening');

    // Simulate AI response delay
    setTimeout(() => {
      const randomReply = DEMO_RESPONSES[Math.floor(Math.random() * DEMO_RESPONSES.length)];
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: randomReply,
        sender: 'lumi'
      }]);
      setIsTyping(false);
      setLumiState('empathy');

      setTimeout(() => setLumiState('default'), 3000);
    }, 1400);
  };

  const handleVoiceTranscript = (transcriptText: string) => {
    setInput(prev => prev ? `${prev} ${transcriptText}` : transcriptText);
    setLumiState('listening');
  };

  return (
    <Card style={{ padding: 0, height: '78dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden', marginTop: '10px' }}>

      {/* Header with Lumi Hero Card styling */}
      <div style={{ padding: '12px 18px', borderBottom: '2px solid var(--bg-secondary)', backgroundColor: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Button variant="back" onClick={() => navigate('/dashboard')} style={{ margin: 0, padding: 0 }}>⬅ Volver</Button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Lumi size="mini" state={lumiState} />
          <div>
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)', display: 'block' }}>Lumi</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)', fontWeight: 600 }}>Acompañante Virtual</span>
          </div>
        </div>

        <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-secondary)', padding: '4px 8px', borderRadius: '8px', color: 'var(--text-muted)' }}>
          Demo
        </span>
      </div>

      {/* Demo Mode Notice Banner */}
      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '6px 12px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        ℹ️ Modo Demostración Ilustrativa: Respuestas simuladas. Puedes escribir o usar el micrófono.
      </div>

      {/* Messages Feed */}
      <div ref={scrollRef} style={{ flexGrow: 1, padding: '18px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: 'var(--bg-primary)' }}>
        {messages.map(m => (
          <div
            key={m.id}
            style={{
              maxWidth: '82%',
              padding: '12px 16px',
              fontSize: '0.98rem',
              lineHeight: 1.45,
              alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: m.sender === 'user' ? 'var(--primary-color)' : 'var(--surface)',
              color: m.sender === 'user' ? 'var(--primary-text)' : 'var(--text-main)',
              borderRadius: m.sender === 'user'
                ? '18px 18px 4px 18px'
                : '18px 18px 18px 4px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
              border: m.sender === 'lumi' ? '1px solid var(--bg-secondary)' : 'none',
              animation: 'fadeIn 0.3s ease-in-out',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <div>{m.text}</div>
            {m.sender === 'lumi' && (
              <div style={{ alignSelf: 'flex-start', marginTop: '2px' }}>
                <TextToSpeech text={m.text} size={16} />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="typing-indicator">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lumi está escribiendo...</span>
          </div>
        )}
      </div>

      {/* Input Field with Mic Button */}
      <div style={{ display: 'flex', padding: '12px 15px', gap: '8px', backgroundColor: 'var(--surface)', borderTop: '2px solid var(--bg-secondary)', alignItems: 'center' }}>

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
              handleSend();
            }
          }}
          placeholder="Escribe o habla por micrófono..."
          aria-label="Escribe o habla tu mensaje"
          style={{
            flexGrow: 1,
            border: '2px solid var(--bg-secondary)',
            borderRadius: 'var(--radius-btn)',
            padding: '12px 18px',
            resize: 'none',
            fontFamily: 'inherit',
            fontSize: '1rem',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-main)'
          }}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          style={{
            backgroundColor: input.trim() && !isTyping ? 'var(--primary-color)' : 'var(--bg-secondary)',
            color: input.trim() && !isTyping ? 'var(--primary-text)' : 'var(--text-muted)',
            border: 'none',
            borderRadius: '50%',
            width: '46px',
            height: '46px',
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
