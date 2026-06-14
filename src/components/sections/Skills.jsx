import { useState } from 'react'
import { skills } from '../../data/skills'

const GROUP_ICONS = {
  'Languages':      '{ }',
  'Backend':        '⚙️',
  'Frontend':       '🖥️',
  'Databases':      '🗄️',
  'DevOps & Tools': '🛠️',
  'Testing':        '✅',
}

export default function Skills() {
  const [active, setActive] = useState(skills[0].group)

  const activeSkills = skills.find(s => s.group === active)?.items || []

  return (
    <section id="skills" className="py-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="reveal text-center mb-14">
          <span className="section-tag" style={{ justifyContent: 'center' }}>
            Tech Stack
          </span>
          <h2
            className="font-display font-bold"
            style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              color: 'var(--text-primary)',
              lineHeight: 1.15,
            }}
          >
            What I work with
          </h2>
          <p
            className="mt-3 mx-auto"
            style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '480px' }}
          >
            A backend-first stack built for production — from API design to deployment.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">

          {/* ── Tab list ── */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {skills.map(s => (
              <button
                key={s.group}
                onClick={() => setActive(s.group)}
                className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-left whitespace-nowrap lg:whitespace-normal font-mono text-xs font-medium border transition-all duration-200 w-full"
                style={{
                  background:   active === s.group ? 'var(--cyan-dim)'  : 'transparent',
                  borderColor:  active === s.group ? 'var(--cyan)'       : 'var(--border)',
                  color:        active === s.group ? 'var(--cyan)'       : 'var(--text-muted)',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: '14px' }}>{GROUP_ICONS[s.group]}</span>
                {s.group}
                <span
                  className="ml-auto font-mono rounded-full px-1.5 py-0.5"
                  style={{
                    fontSize: '10px',
                    background: active === s.group ? 'var(--cyan)' : 'var(--border)',
                    color:      active === s.group ? 'var(--bg-primary)' : 'var(--text-faint)',
                  }}
                >
                  {s.items.length}
                </span>
              </button>
            ))}
          </div>

          {/* ── Skill badges ── */}
          <div
            className="card rounded-xl p-6"
            style={{ minHeight: '260px' }}
          >
            {/* Group label */}
            <div className="flex items-center gap-3 mb-5 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
              <span style={{ fontSize: '20px' }}>{GROUP_ICONS[active]}</span>
              <div>
                <div className="font-display font-semibold" style={{ color: 'var(--text-primary)', fontSize: '16px' }}>
                  {active}
                </div>
                <div className="font-mono" style={{ fontSize: '11px', color: 'var(--text-faint)' }}>
                  {activeSkills.length} technologies
                </div>
              </div>
            </div>

            {/* Badge grid */}
            <div className="flex flex-wrap gap-3">
              {activeSkills.map(skill => (
                <div
                  key={skill}
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-lg border font-mono text-sm font-medium transition-all duration-200"
                  style={{
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border)',
                    background: 'var(--bg-secondary)',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--cyan)'
                    e.currentTarget.style.color       = 'var(--cyan)'
                    e.currentTarget.style.background  = 'var(--cyan-dim)'
                    e.currentTarget.style.transform   = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color       = 'var(--text-primary)'
                    e.currentTarget.style.background  = 'var(--bg-secondary)'
                    e.currentTarget.style.transform   = 'translateY(0)'
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: 'var(--cyan)', flexShrink: 0 }}
                  />
                  {skill}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Bottom: all groups overview ── */}
        <div className="reveal mt-6 card rounded-xl p-5">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {skills.map(s => (
              <div key={s.group} className="text-center">
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>
                  {GROUP_ICONS[s.group]}
                </div>
                <div
                  className="font-mono font-medium"
                  style={{ fontSize: '11px', color: 'var(--text-primary)' }}
                >
                  {s.group}
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: '10px', color: 'var(--text-faint)' }}
                >
                  {s.items.length} skills
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
