import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../icons/Icon';
import { useApp } from '../../context/AppContext';
import { COACH_CARDS, CHAT_SUGGESTIONS, CHAT_REPLIES } from '../../data/mockData';

export default function Coach() {
  const navigate = useNavigate();
  const { chatLog, sendChatMessage } = useApp();
  const [input, setInput] = useState('');
  const logRef = useRef(null);

  useEffect(() => {
    logRef.current?.scrollIntoView({ block: 'nearest' });
  }, [chatLog]);

  function sendChat(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;
    const key = text.toLowerCase().replace(/[?.!]/g, '').trim();
    const reply = CHAT_REPLIES[key] || "Got it — I'll factor that into tomorrow's plan and let you know what changes.";
    sendChatMessage(text, reply);
    setInput('');
  }

  return (
    <>
      <div className="screen-head">
        <div>
          <h1>AI Coach</h1>
          <p className="sh-sub">Personalized nutrition &amp; fitness guidance, updated daily.</p>
        </div>
      </div>

      <div className="coach-layout">
        {COACH_CARDS.map((c, i) => (
          <div key={i} className={`card coach-card${c.tone ? ` tone-${c.tone}` : ''}`}>
            <span className="cc-icon"><Icon name={c.icon} /></span>
            <div className="grow">
              <div className="cc-tag">{c.tag}</div>
              <h4>{c.title}</h4>
              <p>{c.body}</p>
              {c.action && (
                <button className="btn btn-outline btn-sm cc-action" onClick={() => navigate(`/app/${c.action.screen}`)}>
                  {c.action.label}
                </button>
              )}
            </div>
          </div>
        ))}

        <div className="col" style={{ gap: 10, marginTop: 6 }} ref={logRef}>
          {chatLog.map((msg, i) => {
            const mine = msg.role === 'user';
            return (
              <div
                key={i}
                className="card"
                style={{
                  padding: '12px 16px',
                  maxWidth: '80%',
                  ...(mine ? { marginLeft: 'auto', background: 'var(--navy)', color: '#fff', border: 'none' } : {}),
                }}
              >
                <div style={{ fontSize: '.8438rem', lineHeight: 1.5 }}>{msg.text}</div>
              </div>
            );
          })}
        </div>

        <div className="chat-dock">
          <div className="chat-suggest">
            {CHAT_SUGGESTIONS.map((s) => (
              <button key={s} className="chip" onClick={() => sendChat(s)}>{s}</button>
            ))}
          </div>
          <div className="chat-input-row">
            <input
              type="text"
              placeholder="Ask your AI coach…"
              aria-label="Ask your AI coach"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') sendChat(input); }}
            />
            <button className="chat-send" aria-label="Send message" onClick={() => sendChat(input)}>
              <Icon name="i-send" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
