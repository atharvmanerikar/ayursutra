import React, { useState } from 'react';

export default function ChatbotDrawer({ open, onClose }) {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I\'m your AyurSutra assistant. Ask me anything about appointments, doctors, or Ayurveda.' }
  ]);
  const [input, setInput] = useState('');

  function send() {
    const text = input.trim();
    if (!text) return;
    const userMsg = { from: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    // Mock AI reply
    setTimeout(() => {
      const reply = mockAIReply(text);
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);
    }, 500);
  }

  function mockAIReply(text) {
    if (/available|availability|doctor/i.test(text)) return 'You can view doctor availability on the Patient page. Available doctors are marked with a green badge.';
    if (/book|schedule/i.test(text)) return 'To schedule, go to the Patient page, choose a doctor, pick a date/time, and click Request Appointment.';
    if (/accept|pending/i.test(text)) return 'Doctors can accept pending appointments from the Doctor dashboard.';
    return 'Thanks for your question! I recommend checking the appropriate dashboard. Need anything else?';
  }

  return (
    <div
      className="chatbot-drawer"
      style={{
        position: 'fixed', top: 0, right: 0, height: '100vh', width: open ? 360 : 0,
        background: 'var(--surface-elevated)', boxShadow: 'var(--shadow-lg)', borderLeft: '1px solid var(--border)',
        transition: 'width 0.3s ease', overflow: 'hidden', zIndex: 2000
      }}
      aria-hidden={!open}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border)' }}>
        <strong>AI Assistant</strong>
        <button className="btn" onClick={onClose} aria-label="Close chatbot">✕</button>
      </div>
      <div style={{ padding: '1rem', height: 'calc(100% - 140px)', overflowY: 'auto' }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            marginBottom: '0.75rem',
            textAlign: m.from === 'user' ? 'right' : 'left'
          }}>
            <div style={{
              display: 'inline-block',
              padding: '0.5rem 0.75rem',
              borderRadius: 10,
              background: m.from === 'user' ? 'var(--gradient-primary)' : 'var(--surface)',
              color: m.from === 'user' ? 'white' : 'var(--text-primary)',
              border: '1px solid var(--border)'
            }}>{m.text}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about availability, booking, etc."
          style={{ flex: 1, padding: '0.75rem', border: '2px solid var(--border)', borderRadius: 8 }}
          onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
        />
        <button className="btn btn-primary" onClick={send}>Send</button>
      </div>
    </div>
  );
}
