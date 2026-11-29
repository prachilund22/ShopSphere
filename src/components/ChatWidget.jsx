import React, { useEffect, useRef, useState } from 'react';
import { useShopSphere } from '../context/ShopSphereContext';
import { buildChatContext } from '../utils/chatKnowledge';

const QUICK_REPLIES = ['Track my order', 'Return policy', 'Refund status', 'Help with checkout'];

export function ChatWidget() {
  const { currentUser, lastOrder, orderHistory, inventory } = useShopSphere();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Ask about ShopSphere orders, returns, checkout, or products without logging in. Sign in to check your personal order details.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async (value) => {
    const text = String(value || input).trim();
    if (!text || loading) return;

    const context = buildChatContext({ message: text, currentUser, lastOrder, orderHistory, inventory });

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, context })
      });

      const data = await response.json();
      const replyText = response.ok
        ? data.reply || 'No response returned.'
        : data.error || data.reply || 'Chat service unavailable.';
      setMessages((prev) => [...prev, { role: 'assistant', text: replyText }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Chat service unavailable.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-widget-shell">
      <button className="chat-widget-fab" type="button" onClick={() => setOpen((value) => !value)}>
        {open ? 'Close' : 'Need help'}
      </button>

      {open ? (
        <section className="chat-widget-panel" aria-label="ShopSphere support chat">
          <header className="chat-widget-header">
            <div>
              <strong>ShopSphere Help</strong>
              <p>General questions welcome — no login required.</p>
            </div>
          </header>

          <div className="chat-widget-replies" ref={scrollRef}>
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`chat-bubble ${message.role}`}>
                {message.text}
              </div>
            ))}
            {loading ? <div className="chat-bubble assistant">Typing...</div> : null}
          </div>

          <div className="chat-widget-quick-replies">
            {QUICK_REPLIES.map((reply) => (
              <button key={reply} type="button" onClick={() => sendMessage(reply)} disabled={loading}>
                {reply}
              </button>
            ))}
          </div>

          <form
            className="chat-widget-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question"
            />
            <button type="submit" disabled={loading}>
              Send
            </button>
          </form>
        </section>
      ) : null}
    </div>
  );
}
