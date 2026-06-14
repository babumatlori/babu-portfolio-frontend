import { useState, useRef, useEffect } from 'react'
import { chatAPI } from '../../services/api'

const SUGGESTED_QUESTIONS = [
  'What projects has Babu built?',
  'Does Babu know Docker?',
  'What roles is Babu looking for?',
]

const WELCOME_MESSAGE = {
  role: 'assistant',
  text: "Hi! I'm an AI assistant trained on Babu's resume and projects. Ask me anything about his skills, experience, or projects 👋",
}

export default function AiChat() {
  const [open, setOpen]       = useState(false)
  const [messages, setMessages] = useState([WELCOME_MESSAGE])
  const [input, setInput]     = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  const sendMessage = async (text) => {
    if (!text.trim()) return

    const userMsg = { role: 'user', text }
    const updatedMessages = [...messages, userMsg]
    setMessages(updatedMessages)
    setInput('')
    setLoading(true)

    try {
      // Send last 6 messages as history for context (excluding the new one)
      const history = updatedMessages
        .slice(0, -1)
        .filter(m => m.role !== 'system')
        .slice(-6)

      const res = await chatAPI.send({ message: text, history })

      if (res.data.success) {
        setMessages(prev => [...prev, { role: 'assistant', text: res.data.reply }])
      } else {
        setMessages(prev => [...prev, { role: 'assistant', text: res.data.error }])
      }
    } catch (err) {
      console.error('Chat error:', err)
      const errMsg = err.response?.data?.error ||
        "Something went wrong. Please try again or use the contact form below."
      setMessages(prev => [...prev, { role: 'assistant', text: errMsg }])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = e => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle AI chat"
        className="fixed bottom-6 right-6 z-[1000] flex items-center justify-center rounded-full transition-all duration-300"
        style={{
          width: '56px',
          height: '56px',
          background: 'var(--cyan)',
          color: 'var(--bg-primary)',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 20px var(--cyan-glow)',
          transform: open ? 'scale(0.9) rotate(90deg)' : 'scale(1) rotate(0deg)',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = open ? 'scale(0.95) rotate(90deg)' : 'scale(1.08)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = open ? 'scale(0.9) rotate(90deg)' : 'scale(1)' }}
      >
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="fixed z-[999] flex flex-col overflow-hidden rounded-xl"
          style={{
            bottom: '88px',
            right: '24px',
            width: 'min(380px, calc(100vw - 48px))',
            height: 'min(520px, calc(100vh - 140px))',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-5 py-4 border-b flex-shrink-0"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-display font-bold text-sm"
              style={{ background: 'var(--cyan)', color: 'var(--bg-primary)' }}
            >
              B
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                Ask about Babu
              </p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full a-pulse" style={{ background: '#10B981' }} />
                <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                  AI Assistant · Online
                </span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className="flex"
                style={{ justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}
              >
                <div
                  className="px-4 py-2.5 rounded-2xl text-sm"
                  style={{
                    maxWidth: '85%',
                    lineHeight: 1.6,
                    background: msg.role === 'user' ? 'var(--cyan)' : 'var(--bg-secondary)',
                    color: msg.role === 'user' ? 'var(--bg-primary)' : 'var(--text-primary)',
                    border: msg.role === 'user' ? 'none' : '1px solid var(--border)',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div
                  className="px-4 py-3 rounded-2xl flex items-center gap-1.5"
                  style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
                >
                  {[0, 1, 2].map(i => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: 'var(--text-faint)',
                        animation: `typingBounce 1.4s ease-in-out ${i * 0.15}s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Suggested questions — only show at start */}
            {messages.length === 1 && (
              <div className="flex flex-col gap-2 mt-2">
                <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                  Try asking:
                </p>
                {SUGGESTED_QUESTIONS.map(q => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-left px-3 py-2 rounded-lg border font-mono text-xs transition-all duration-200"
                    style={{
                      color: 'var(--cyan)',
                      borderColor: 'var(--cyan)',
                      background: 'var(--cyan-dim)',
                      cursor: 'pointer',
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3 py-3 border-t flex-shrink-0"
            style={{ borderColor: 'var(--border)' }}
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask a question..."
              disabled={loading}
              className="flex-1 px-3 py-2.5 rounded-lg border outline-none font-body text-sm"
              style={{
                background: 'var(--bg-secondary)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
              onFocus={e => { e.target.style.borderColor = 'var(--cyan)' }}
              onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200"
              style={{
                background: 'var(--cyan)',
                color: 'var(--bg-primary)',
                border: 'none',
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                opacity: loading || !input.trim() ? 0.5 : 1,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Typing animation keyframes */}
      <style>{`
        @keyframes typingBounce {
        0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
        30% { transform: translateY(-4px); opacity: 1; }
        }
        `}</style>
        </>
  )
}
