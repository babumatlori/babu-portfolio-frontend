import { useState } from 'react'
import { contactAPI } from '../../services/api'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent' | 'error'

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')

    try {
      await contactAPI.send(form)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(null), 3000)
    } catch (err) {
      console.error('Contact form error:', err)
      setStatus('error')
      setTimeout(() => setStatus(null), 3000)
    }
  }

  return (
    <section id="contact" className="py-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="reveal text-center mb-14">
          <span className="section-tag" style={{ justifyContent: 'center' }}>Contact</span>
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            Let's build something
          </h2>
          <p
            className="mt-3 mx-auto"
            style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '480px' }}
          >
            Open to full-time Full Stack / Backend roles in Pune & Bengaluru.
            Reach out — I usually respond within a day.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} className="card rounded-xl p-8 flex flex-col gap-5">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: 'var(--text-faint)' }}
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="px-4 py-3 rounded-lg border outline-none font-body text-sm transition-colors duration-200"
                  style={{
                    background: 'var(--bg-secondary)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--cyan)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: 'var(--text-faint)' }}
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="px-4 py-3 rounded-lg border outline-none font-body text-sm transition-colors duration-200"
                  style={{
                    background: 'var(--bg-secondary)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--cyan)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="font-mono text-xs uppercase tracking-wider"
                style={{ color: 'var(--text-faint)' }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or opportunity..."
                className="px-4 py-3 rounded-lg border outline-none font-body text-sm resize-none transition-colors duration-200"
                style={{
                  background: 'var(--bg-secondary)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--cyan)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-lg transition-all duration-200"
              style={{
                background: status === 'sent' ? '#10B981' : 'var(--cyan)',
                color: 'var(--bg-primary)',
                border: 'none',
                cursor: status === 'sending' ? 'wait' : 'pointer',
                opacity: status === 'sending' ? 0.7 : 1,
              }}
            >
              {status === 'sending' && 'Sending...'}
              {status === 'sent' && '✓ Message Sent!'}
              {status === 'error' && 'Failed — Try Again'}
              {!status && 'Send Message →'}
            </button>

            {!status && (
              <p className="font-mono text-xs text-center" style={{ color: 'var(--text-faint)' }}>
                Connects to Spring Boot API in Phase 3
              </p>
            )}
          </form>

          {/* ── Contact info card ── */}
          <div className="flex flex-col gap-4">

            <div className="card rounded-xl p-6">
              <p className="font-mono text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--text-faint)' }}>
                Get in touch
              </p>

              <div className="flex flex-col gap-3">
                {[
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                      </svg>
                    ),
                    label: 'Email',
                    value: 'babumatlori@gmail.com',
                    href: 'mailto:babumatlori@gmail.com',
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    ),
                    label: 'LinkedIn',
                    value: 'babu-matlori',
                    href: 'https://linkedin.com/in/babu-matlori-1b1991249',
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                      </svg>
                    ),
                    label: 'GitHub',
                    value: 'babumatlori',
                    href: 'https://github.com/babumatlori',
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    ),
                    label: 'Location',
                    value: 'Talegaon, Pune',
                    href: null,
                  },
                ].map(item => {
                  const Wrapper = item.href ? 'a' : 'div'
                  const props = item.href
                    ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
                    : {}
                  return (
                    <Wrapper
                      key={item.label}
                      {...props}
                      className="flex items-center gap-3 p-3 rounded-lg transition-all duration-200"
                      style={{
                        background: 'var(--bg-secondary)',
                        cursor: item.href ? 'pointer' : 'default',
                      }}
                      onMouseEnter={e => {
                        if (item.href) {
                          e.currentTarget.style.background = 'var(--cyan-dim)'
                        }
                      }}
                      onMouseLeave={e => {
                        if (item.href) {
                          e.currentTarget.style.background = 'var(--bg-secondary)'
                        }
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)' }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>{item.label}</p>
                        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{item.value}</p>
                      </div>
                    </Wrapper>
                  )
                })}
              </div>
            </div>

            {/* Status card */}
            <div className="card rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full a-pulse" style={{ background: '#10B981' }} />
                <span className="font-mono text-xs font-medium" style={{ color: '#10B981' }}>
                  Available for opportunities
                </span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '13.5px', lineHeight: 1.7 }}>
                Looking for Full Stack Java / Backend Developer roles.
                Open to relocation within Pune and Bengaluru. Available to join immediately.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
