const FACTS = [
  { value: '2',    label: 'Internships Completed' },
  { value: '2',    label: 'Products Shipped'       },
  { value: '35%',  label: 'Avg. API Performance Gain' },
]

export default function About() {
  return (
    <section id="about" className="py-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Text ── */}
          <div className="reveal">

            <span className="section-tag">About me</span>

            <h2
              className="font-display font-bold mb-6"
              style={{
                fontSize: 'clamp(28px, 4vw, 42px)',
                color: 'var(--text-primary)',
                lineHeight: 1.15,
              }}
            >
              Building systems that{' '}
              <span style={{ color: 'var(--cyan)' }}>scale</span>
              {' '}and{' '}
              <span style={{ color: 'var(--amber)' }}>ship.</span>
            </h2>

            <div
              className="flex flex-col gap-4 mb-8"
              style={{ color: 'var(--text-muted)', fontSize: '15.5px', lineHeight: 1.85 }}
            >
              <p>
                I'm a Full Stack Java Developer and MCA student at{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  Dr. D.Y. Patil Institute of Management, Pune
                </strong>
                {' '}— currently open to full-time roles in Pune and Bengaluru.
              </p>
              <p>
                My focus is backend-first engineering: designing{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  Spring Boot microservices
                </strong>
                , securing APIs with JWT and RBAC, optimising databases,
                and integrating AI via Gemini. I don't just build features —
                I think about performance, maintainability, and deployment from day one.
              </p>
              <p>
                Through internships at{' '}
                <strong style={{ color: 'var(--text-primary)' }}>Ascentwar</strong>
                {' '}and{' '}
                <strong style={{ color: 'var(--text-primary)' }}>AavidSoft</strong>
                , I've shipped production features, cut API response times, and
                worked across the full SDLC in Agile teams. I'm comfortable
                owning a feature end-to-end — from schema to deployment.
              </p>
            </div>

            {/* Location + availability */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: '📍', text: 'Talegaon, Pune' },
                { icon: '🎓', text: 'MCA @ DYPIM' },
                { icon: '💼', text: 'Open to full-time' },
              ].map(item => (
                <span
                  key={item.text}
                  className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-full border"
                  style={{
                    color: 'var(--text-muted)',
                    borderColor: 'var(--border)',
                    background: 'var(--bg-card)',
                  }}
                >
                  {item.icon} {item.text}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right: Stats + Terminal ── */}
          <div className="reveal flex flex-col gap-5">

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-3">
              {FACTS.map(f => (
                <div
                  key={f.label}
                  className="card rounded-xl p-5 text-center"
                >
                  <div
                    className="font-display font-bold mb-1"
                    style={{ fontSize: '28px', color: 'var(--cyan)' }}
                  >
                    {f.value}
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: '10px', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}
                  >
                    {f.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Terminal card */}
            <div className="card rounded-xl overflow-hidden">
              {/* Terminal bar */}
              <div
                className="flex items-center gap-2 px-4 py-2.5 border-b"
                style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#FF5F57' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#FEBC2E' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28C840' }} />
                <span className="ml-2 font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                  terminal
                </span>
              </div>

              {/* Terminal content */}
              <div className="p-5 font-mono text-xs" style={{ lineHeight: 2 }}>
                {[
                  { prompt: '~', cmd: 'whoami', out: 'babu-matlori' },
                  { prompt: '~', cmd: 'cat role.txt', out: 'Full Stack Java Developer' },
                  { prompt: '~', cmd: 'cat stack.txt', out: 'Spring Boot · React · Redis · Docker · AI' },
                  { prompt: '~', cmd: 'cat status.txt', out: '✅ Open to full-time — Pune & Bengaluru' },
                ].map((line, i) => (
                  <div key={i}>
                    <div>
                      <span style={{ color: 'var(--cyan)' }}>babu</span>
                      <span style={{ color: 'var(--text-faint)' }}>@portfolio</span>
                      <span style={{ color: 'var(--text-faint)' }}> {line.prompt} </span>
                      <span style={{ color: 'var(--amber)' }}>$ </span>
                      <span style={{ color: 'var(--text-primary)' }}>{line.cmd}</span>
                    </div>
                    <div style={{ color: 'var(--text-muted)', paddingLeft: '8px' }}>
                      {line.out}
                    </div>
                  </div>
                ))}
                {/* Blinking cursor line */}
                <div>
                  <span style={{ color: 'var(--cyan)' }}>babu</span>
                  <span style={{ color: 'var(--text-faint)' }}>@portfolio ~ </span>
                  <span style={{ color: 'var(--amber)' }}>$ </span>
                  <span className="tw-cursor" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
