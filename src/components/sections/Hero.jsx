import { useEffect, useRef } from 'react'
import { resumeAPI } from '../../services/api'

const PHRASES = [
  'Spring Boot APIs.',
  'React frontends.',
  'Microservices.',
  'AI-powered apps.',
  'production systems.',
]

const STATS = [
  { value: '2+',    label: 'Internships'      },
  { value: '2',     label: 'Projects Shipped'  },
  { value: '35%',   label: 'API Speedup'       },
  { value: '1.5yr', label: 'Experience'        },
]

const STACK = ['"Spring Boot"', '"React.js"', '"PostgreSQL"', '"Redis"', '"Docker"']
const TAGS  = ['Java 17', 'Spring Boot', 'Microservices', 'JWT', 'Redis', 'Docker', 'AI']

export default function Hero() {
  const twRef = useRef(null)
  const state = useRef({ pIdx: 0, cIdx: 0, deleting: false, timer: null })

  useEffect(() => {
    function tick() {
      const s    = state.current
      const word = PHRASES[s.pIdx]

      if (!s.deleting) {
        s.cIdx++
        if (twRef.current) twRef.current.textContent = word.slice(0, s.cIdx)
        if (s.cIdx === word.length) {
          s.deleting = true
          s.timer = setTimeout(tick, 2000)
          return
        }
        s.timer = setTimeout(tick, 85)
      } else {
        s.cIdx--
        if (twRef.current) twRef.current.textContent = word.slice(0, s.cIdx)
        if (s.cIdx === 0) {
          s.deleting = false
          s.pIdx = (s.pIdx + 1) % PHRASES.length
          s.timer = setTimeout(tick, 350)
          return
        }
        s.timer = setTimeout(tick, 45)
      }
    }

    state.current.timer = setTimeout(tick, 1000)
    return () => clearTimeout(state.current.timer)
  }, [])

  const handleResume = async () => {
    try {
      const res = await resumeAPI.download()
      const url = URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = 'Babu_Matlori_Resume.pdf'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Resume download error:', err)
      alert('Resume download failed. Please try again or contact me directly.')
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '64px' }}
    >
      {/* ── Grid background ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          opacity: 0.3,
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      {/* ── Cyan glow ── */}
      <div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '520px', height: '520px',
          background: 'radial-gradient(circle, var(--cyan-glow) 0%, transparent 70%)',
          top: '40%', right: '10%',
          transform: 'translateY(-50%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 xl:gap-20 items-center">

          {/* ════ LEFT: TEXT ════ */}
          <div>

            {/* Availability badge */}
            <div className="a-1 inline-flex items-center gap-2 mb-6">
              <span
                className="w-2 h-2 rounded-full a-pulse"
                style={{ background: 'var(--cyan)' }}
              />
              <span className="font-mono text-xs" style={{ color: 'var(--cyan)' }}>
                Available for full-time roles · Pune &amp; Bengaluru
              </span>
            </div>

            {/* Name */}
            <h1
              className="a-2 font-display font-bold leading-none tracking-tight mb-3"
              style={{
                fontSize: 'clamp(48px, 8vw, 80px)',
                color: 'var(--text-primary)',
              }}
            >
              Babu<br />
              <span style={{ color: 'var(--cyan)' }}>Matlori.</span>
            </h1>

            {/* Typewriter */}
            <div className="a-3 flex items-center gap-3 mb-5" style={{ minHeight: '36px' }}>
              <span
                className="font-display font-medium"
                style={{
                  fontSize: 'clamp(18px, 2.8vw, 26px)',
                  color: 'var(--text-muted)',
                }}
              >
                I build
              </span>
              <span
                className="font-mono font-medium"
                style={{
                  fontSize: 'clamp(16px, 2.2vw, 22px)',
                  color: 'var(--amber)',
                }}
              >
                <span ref={twRef} />
                <span className="tw-cursor" aria-hidden="true" />
              </span>
            </div>

            {/* Description */}
            <p
              className="a-4 mb-8"
              style={{
                fontSize: '16px',
                lineHeight: '1.8',
                color: 'var(--text-muted)',
                maxWidth: '480px',
              }}
            >
              <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                Full Stack Java Developer
              </strong>{' '}
              specialising in backend systems — Spring Boot microservices,
              React frontends, Redis caching, and AI-powered features.
              Two internships. Two products shipped.
            </p>

            {/* CTAs */}
            <div className="a-5 flex flex-wrap gap-3 mb-10">
              <button
                onClick={handleResume}
                className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded transition-all duration-200"
                style={{
                  background: 'var(--cyan)',
                  color: 'var(--bg-primary)',
                  border: 'none',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1';    e.currentTarget.style.transform = 'translateY(0)' }}
              >
                ↓ Download Resume
              </button>

                <a
                href="#projects"
                className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded border transition-all duration-200"
                style={{
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border)',
                  background: 'transparent',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--cyan)'
                  e.currentTarget.style.background  = 'var(--cyan-dim)'
                  e.currentTarget.style.transform   = 'translateY(-1px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background  = 'transparent'
                  e.currentTarget.style.transform   = 'translateY(0)'
                }}
              >
                View Projects →
              </a>
            </div>

            {/* Social links */}
            <div className="a-6 flex items-center gap-2">
              {[
                {
                  label: 'GitHub',
                  href: 'https://github.com/babumatlori',
                  icon: (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                  ),
                },
                {
                  label: 'LinkedIn',
                  href: 'https://linkedin.com/in/babu-matlori-1b1991249',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  ),
                },
                {
                  label: 'Email',
                  href: 'mailto:babumatlori@gmail.com',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  ),
                },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded border flex items-center justify-center transition-all duration-200"
                  style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--cyan)'
                    e.currentTarget.style.borderColor = 'var(--cyan)'
                    e.currentTarget.style.background  = 'var(--cyan-dim)'
                    e.currentTarget.style.transform   = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--text-muted)'
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.background  = 'transparent'
                    e.currentTarget.style.transform   = 'translateY(0)'
                  }}
                >
                  {s.icon}
                </a>
              ))}

              <div
                className="mx-2"
                style={{ width: '1px', height: '20px', background: 'var(--border)' }}
                aria-hidden="true"
              />
              <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                babumatlori@gmail.com
              </span>
            </div>
          </div>

          {/* ════ RIGHT: CODE CARD ════ */}
          <div
            className="a-card rounded-xl overflow-hidden"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--cyan)'
              e.currentTarget.style.boxShadow   = '0 0 28px var(--cyan-glow)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.boxShadow   = 'var(--shadow)'
            }}
          >
            {/* Window bar */}
            <div
              className="flex items-center gap-2 px-4 py-3 border-b"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
            >
              <span className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
              <span className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
              <span className="ml-2 font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                BabuMatlori.java
              </span>
            </div>

            {/* Code block */}
            <div className="p-5 font-mono text-xs leading-loose">
              <div style={{ color: '#6272A4' }}>{'// Full Stack Java Developer'}</div>
              <div>
                <span style={{ color: '#FF79C6' }}>public class </span>
                <span style={{ color: '#8BE9FD' }}>BabuMatlori </span>
                <span style={{ color: 'var(--text-muted)' }}>{'{'}</span>
              </div>
              <br />
              <div>
                &nbsp;&nbsp;<span style={{ color: '#FF79C6' }}>private final </span>
                <span style={{ color: '#8BE9FD' }}>String </span>
                <span style={{ color: 'var(--text-muted)' }}>role =</span>
              </div>
              <div>
                &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#F1FA8C' }}>"Full Stack Java Developer"</span>
                <span style={{ color: 'var(--text-muted)' }}>;</span>
              </div>
              <br />
              <div>
                &nbsp;&nbsp;<span style={{ color: '#8BE9FD' }}>String</span>
                <span style={{ color: 'var(--text-muted)' }}>[] </span>
                <span style={{ color: 'var(--cyan)' }}>stack </span>
                <span style={{ color: 'var(--text-muted)' }}>= {'{'}</span>
              </div>
              {STACK.map((s, i) => (
                <div key={s}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span style={{ color: '#F1FA8C' }}>{s}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{i < STACK.length - 1 ? ',' : ''}</span>
                </div>
              ))}
              <div>&nbsp;&nbsp;<span style={{ color: 'var(--text-muted)' }}>{'};'}</span></div>
              <br />
              <div>
                &nbsp;&nbsp;<span style={{ color: '#FF79C6' }}>boolean </span>
                <span style={{ color: 'var(--cyan)' }}>openToWork </span>
                <span style={{ color: 'var(--text-muted)' }}>= </span>
                <span style={{ color: '#FF79C6' }}>true</span>
                <span style={{ color: 'var(--text-muted)' }}>;</span>
              </div>
              <div>
                &nbsp;&nbsp;<span style={{ color: '#8BE9FD' }}>String </span>
                <span style={{ color: 'var(--cyan)' }}>location </span>
                <span style={{ color: 'var(--text-muted)' }}>= </span>
                <span style={{ color: '#F1FA8C' }}>"Pune, IN"</span>
                <span style={{ color: 'var(--text-muted)' }}>;</span>
              </div>
              <br />
              <div>
                &nbsp;&nbsp;<span style={{ color: 'var(--amber)' }}>getMe</span>
                <span style={{ color: 'var(--text-muted)' }}>() → </span>
                <span style={{ color: '#F1FA8C' }}>"I ship things."</span>
              </div>
              <div><span style={{ color: 'var(--text-muted)' }}>{'}'}</span></div>
            </div>

            {/* Stats grid */}
            <div
              className="grid grid-cols-2 border-t"
              style={{ borderColor: 'var(--border)', gap: '1px', background: 'var(--border)' }}
            >
              {STATS.map(s => (
                <div
                  key={s.label}
                  className="flex flex-col gap-0.5 px-5 py-3"
                  style={{ background: 'var(--bg-card)' }}
                >
                  <span className="font-display font-bold text-xl" style={{ color: 'var(--cyan)' }}>
                    {s.value}
                  </span>
                  <span className="font-mono uppercase tracking-wider" style={{ fontSize: '10px', color: 'var(--text-faint)' }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech tags */}
            <div
              className="flex flex-wrap gap-1.5 px-5 py-3 border-t"
              style={{ borderColor: 'var(--border)' }}
            >
              {TAGS.map(t => (
                <span
                  key={t}
                  className="font-mono text-xs px-2.5 py-0.5 rounded-full border"
                  style={{
                    color: 'var(--amber)',
                    background: 'var(--amber-dim)',
                    borderColor: 'var(--amber)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="a-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <div
          className="rounded-xl flex justify-center"
          style={{
            width: '22px', height: '36px',
            border: '2px solid var(--border)',
            paddingTop: '6px',
          }}
        >
          <div
            className="rounded-sm a-bounce"
            style={{ width: '3px', height: '6px', background: 'var(--cyan)' }}
          />
        </div>
        <span className="font-mono uppercase tracking-widest" style={{ fontSize: '10px', color: 'var(--text-faint)' }}>
          scroll
        </span>
      </div>
    </section>
  )
}
