import { useState, useEffect } from 'react'
import { experience as staticExperience } from '../../data/experience'
import { experienceAPI } from '../../services/api'

export default function Experience() {
  const [experience, setExperience] = useState(staticExperience)
  const [loading, setLoading]       = useState(true)

  useEffect(() => {
    experienceAPI.getAll()
      .then(res => {
        if (res.data && res.data.length > 0) {
          const mapped = res.data.map(e => ({
            id: e.id,
            role: e.role,
            company: e.company,
            location: e.location,
            period: e.period,
            bullets: e.bullets,
            tech: e.tech,
          }))
          setExperience(mapped)
        }
      })
      .catch(err => {
        console.error('Failed to fetch experience, using static data:', err)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="experience" className="py-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="reveal mb-14">
          <span className="section-tag">Experience</span>
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            Where I've worked
          </h2>
          <p className="mt-3" style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '480px' }}>
            Hands-on internship experience building and shipping real production systems.
          </p>
        </div>
{/* Timeline */}
        <div className="relative flex flex-col gap-8">

          {/* Vertical line */}
          <div
            className="absolute left-[19px] top-2 bottom-2 w-px hidden md:block"
            style={{ background: 'var(--border)' }}
          />

          {loading && <ExperienceSkeleton />}

          {!loading && experience.map((exp, idx) => (
            <div key={exp.id} className="reveal flex gap-6 md:gap-10">

              {/* Timeline dot */}
              <div className="hidden md:flex flex-col items-center flex-shrink-0">
                <div
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold flex-shrink-0"
                  style={{
                    borderColor: idx === 0 ? 'var(--cyan)' : 'var(--border)',
                    background:  idx === 0 ? 'var(--cyan-dim)' : 'var(--bg-secondary)',
                    color:       idx === 0 ? 'var(--cyan)' : 'var(--text-faint)',
                    zIndex: 1,
                  }}
                >
                  0{idx + 1}
                </div>
              </div>

              {/* Card */}
              <div className="card rounded-xl p-7 flex-1">

                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                  <div>
                    <h3
                      className="font-display font-bold mb-1"
                      style={{ fontSize: '19px', color: 'var(--text-primary)' }}
                    >
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-semibold text-sm"
                        style={{ color: 'var(--cyan)' }}
                      >
                        {exp.company}
                      </span>
                      <span style={{ color: 'var(--border)' }}>·</span>
                      <span
                        className="font-mono text-xs"
                        style={{ color: 'var(--text-faint)' }}
                      >
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Period badge */}
                  <span
                    className="font-mono text-xs px-3 py-1.5 rounded-full border flex-shrink-0"
                    style={{
                      color: 'var(--text-muted)',
                      borderColor: 'var(--border)',
                      background: 'var(--bg-secondary)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                {/* Divider */}
                <div className="mb-5" style={{ height: '1px', background: 'var(--border)' }} />

                {/* Bullets */}
                <ul className="flex flex-col gap-3 mb-6">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className="flex-shrink-0 mt-1"
                        style={{ color: 'var(--cyan)', fontSize: '12px' }}
                      >
                        ▹
                      </span>
                      <span
                        style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.75 }}
                      >
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Tech used */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map(t => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded border"
                      style={{
                        color: 'var(--amber)',
                        borderColor: 'var(--amber)',
                        background: 'var(--amber-dim)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

          {/* Education entry at bottom of timeline */}
          <div className="reveal flex gap-6 md:gap-10">
            <div className="hidden md:flex flex-col items-center flex-shrink-0">
              <div
                className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-base flex-shrink-0"
                style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)', zIndex: 1 }}
              >
                🎓
              </div>
            </div>

            <div className="card rounded-xl p-7 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h3
                    className="font-display font-bold mb-1"
                    style={{ fontSize: '19px', color: 'var(--text-primary)' }}
                  >
                    Master of Computer Applications (MCA)
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-sm" style={{ color: 'var(--cyan)' }}>
                      Dr. D.Y. Patil Institute of Management
                    </span>
                    <span style={{ color: 'var(--border)' }}>·</span>
                    <span className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                      Pune
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                    BCA — CGPA 7.45 · Full Stack Java React Certification — Bitcode Technologies
                  </p>
                </div>
                <span
                  className="font-mono text-xs px-3 py-1.5 rounded-full border flex-shrink-0"
                  style={{
                    color: 'var(--text-muted)',
                    borderColor: 'var(--border)',
                    background: 'var(--bg-secondary)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Aug 2025 – Jun 2027
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

function ExperienceSkeleton() {
  return (
    <>
      {[1, 2].map(i => (
        <div key={i} className="flex gap-6 md:gap-10 animate-pulse">
          <div className="hidden md:flex flex-col items-center flex-shrink-0">
            <div className="w-10 h-10 rounded-full" style={{ background: 'var(--bg-secondary)' }} />
          </div>
          <div className="card rounded-xl p-7 flex-1">
            <div className="h-5 w-56 rounded mb-2" style={{ background: 'var(--bg-secondary)' }} />
            <div className="h-3 w-40 rounded mb-5" style={{ background: 'var(--bg-secondary)' }} />
            {[1,2,3,4].map(j => (
              <div key={j} className="h-3 w-full rounded mb-3" style={{ background: 'var(--bg-secondary)' }} />
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
