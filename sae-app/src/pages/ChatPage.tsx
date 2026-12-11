import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { Button } from '../components/ui/Button';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'lumi';
}

const ChatPage: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: '¡Hola! Este es un espacio seguro. Puedes platicarme lo que necesites o simplemente estar aquí.', sender: 'lumi' }
  ]);
  const [input, setInput] = useState('');
  const [lumiState, setLumiState] = useState<'default' | 'listening' | 'empathy'>('default');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg: Message = { id: Date.now(), text: input.trim(), sender: 'user' };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setLumiState('empathy');

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: 'Te entiendo perfectamente. Aquí estoy para escucharte. Esta es una simulación visual y no hay una IA real conectada por seguridad.',
        sender: 'lumi'
      }]);
      setLumiState('default');
    }, 1500);
  };

  return (
    <Card style={{ padding: 0, height: '75dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden', marginTop: '10px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 20px', borderBottom: '2px solid var(--bg-secondary)', backgroundColor: 'var(--surface)' }}>
        <Button variant="back" onClick={() => navigate('/dashboard')} style={{ margin: 0, padding: 0 }}>⬅ Volver</Button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600 }}>
          <Lumi size="mini" state={lumiState} />
          <span>Lumi</span>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ flexGrow: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px', backgroundColor: 'var(--bg-primary)' }}>
        {messages.map(m => (
          <div
            key={m.id}
            style={{
              maxWidth: '85%',
              padding: '12px 16px',
              fontSize: '1rem',
              lineHeight: 1.4,
              alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: m.sender === 'user' ? 'var(--primary-color)' : 'var(--bg-secondary)',
              color: m.sender === 'user' ? 'var(--primary-text)' : 'var(--text-main)',
              borderRadius: m.sender === 'user'
                ? 'var(--radius-md) var(--radius-md) 4px var(--radius-md)'
                : 'var(--radius-md) var(--radius-md) var(--radius-md) 4px',
              animation: 'fadeIn 0.3s ease-in-out'
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: 'flex', padding: '15px', gap: '10px', backgroundColor: 'var(--surface)', borderTop: '2px solid var(--bg-secondary)' }}>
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
          placeholder="Escribe aquí..."
          style={{
            flexGrow: 1,
            border: '2px solid var(--bg-secondary)',
            borderRadius: 'var(--radius-btn)',
            padding: '12px 20px',
            resize: 'none',
            fontFamily: 'inherit',
            fontSize: '1rem',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-main)'
          }}
        />
        <button
          onClick={handleSend}
          style={{
            backgroundColor: 'var(--primary-color)',
            color: 'var(--primary-text)',
            border: 'none',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            fontSize: '1.2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          ➤
        </button>
      </div>

    </Card>
  );
};

export default ChatPage;
