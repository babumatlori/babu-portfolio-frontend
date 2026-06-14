import { useState, useEffect } from 'react'
import { projects as staticProjects } from '../../data/projects'
import { projectsAPI } from '../../services/api'

export default function Projects() {
  const [projects, setProjects] = useState(staticProjects)
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    projectsAPI.getAll()
      .then(res => {
        if (res.data && res.data.length > 0) {
          // Map backend field names to frontend shape
          const mapped = res.data.map(p => ({
            id: p.id,
            title: p.title,
            subtitle: p.subtitle,
            description: p.description,
            tech: p.tech,
            github: p.githubUrl,
            live: p.liveUrl,
            featured: p.featured,
          }))
          setProjects(mapped)
        }
      })
      .catch(err => {
        console.error('Failed to fetch projects, using static data:', err)
        // staticProjects already set as default — graceful fallback
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="projects" className="py-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="reveal mb-14">
          <span className="section-tag">Projects</span>
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text-primary)', lineHeight: 1.15 }}
          >
            Things I've built
          </h2>
          <p className="mt-3" style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '480px' }}>
            Production-grade projects — microservices, AI integration, and real deployments.
          </p>
        </div>

        {/* Project cards */}
        {/* Project cards */}
        <div className="flex flex-col gap-8">
          {loading ? (
            <ProjectSkeleton />
          ) : (
            projects.map((project, idx) => (
            <div
              key={project.id}
              className="reveal card rounded-xl overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">

                {/* Left: content */}
                <div className="p-8">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span
                          className="font-mono text-xs px-2 py-0.5 rounded"
                          style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)' }}
                        >
                          Project 0{idx + 1}
                        </span>
                        {project.featured && (
                          <span
                            className="font-mono text-xs px-2 py-0.5 rounded"
                            style={{ background: 'var(--amber-dim)', color: 'var(--amber)' }}
                          >
                            Featured
                          </span>
                        )}
                      </div>
                      <h3
                        className="font-display font-bold"
                        style={{ fontSize: '22px', color: 'var(--text-primary)' }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="font-mono text-xs mt-0.5"
                        style={{ color: 'var(--text-faint)' }}
                      >
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className="mb-6 leading-relaxed"
                    style={{ color: 'var(--text-muted)', fontSize: '14.5px', lineHeight: 1.8 }}
                  >
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(t => (
                      <span
                        key={t}
                        className="font-mono text-xs px-3 py-1 rounded-full border"
                        style={{
                          color: 'var(--text-muted)',
                          borderColor: 'var(--border)',
                          background: 'var(--bg-secondary)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs font-medium px-4 py-2 rounded border transition-all duration-200"
                      style={{ color: 'var(--text-primary)', borderColor: 'var(--border)', background: 'transparent' }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--cyan)'
                        e.currentTarget.style.color = 'var(--cyan)'
                        e.currentTarget.style.background = 'var(--cyan-dim)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--border)'
                        e.currentTarget.style.color = 'var(--text-primary)'
                        e.currentTarget.style.background = 'transparent'
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                      </svg>
                      View Code
                    </a>

                    {project.live ? (
                        <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs font-medium px-4 py-2 rounded transition-all duration-200"
                        style={{ background: 'var(--cyan)', color: 'var(--bg-primary)', border: 'none' }}
                        onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
                        onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        Live Demo
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2 rounded border"
                        style={{ color: 'var(--text-faint)', borderColor: 'var(--border)', background: 'transparent' }}
                      >
                        🚀 Deploying soon
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: visual panel */}
                <div
                  className="p-6 border-t lg:border-t-0 lg:border-l flex flex-col gap-4"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
                >
                  {/* Architecture tags */}
                  <div>
                    <p
                      className="font-mono text-xs mb-3 uppercase tracking-wider"
                      style={{ color: 'var(--text-faint)' }}
                    >
                      Architecture
                    </p>
                    <div className="flex flex-col gap-2">
                      {getArchTags(project.id).map(tag => (
                        <div
                          key={tag.label}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg"
                          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                        >
                          <span style={{ fontSize: '14px' }}>{tag.icon}</span>
                          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                            {tag.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key metrics */}
                  <div>
                    <p
                      className="font-mono text-xs mb-3 uppercase tracking-wider"
                      style={{ color: 'var(--text-faint)' }}
                    >
                      Key Metrics
                    </p>
                    <div className="flex flex-col gap-2">
                      {getMetrics(project.id).map(m => (
                        <div key={m} className="flex items-start gap-2">
                          <span style={{ color: 'var(--cyan)', fontSize: '12px', marginTop: '2px' }}>▹</span>
                          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )))}
        </div>

      </div>
    </section>
  )
}

function getArchTags(id) {
  if (id === 1) return [
    { icon: '🏗️', label: 'Microservices + API Gateway' },
    { icon: '🔐', label: 'JWT Auth + RBAC' },
    { icon: '⚡', label: 'Redis Caching Layer' },
    { icon: '🤖', label: 'Gemini AI Integration' },
    { icon: '🐳', label: 'Docker Containerised' },
  ]
  return [
    { icon: '🏗️', label: 'MVC Architecture' },
    { icon: '🔐', label: 'Spring Security + RBAC' },
    { icon: '🗄️', label: 'MySQL + Indexing' },
    { icon: '⚛️', label: 'React.js Frontend' },
  ]
}

function getMetrics(id) {
  if (id === 1) return [
    '40% reduction in DB calls via Redis',
    'Eureka service discovery',
    '3 independently deployable modules',
  ]
  return [
    '35% faster API response time',
    '3 RBAC roles: Admin, Student, Faculty',
    'End-to-end event workflow',
  ]
}

function ProjectSkeleton() {
  return (
    <>
      {[1, 2].map(i => (
        <div key={i} className="card rounded-xl overflow-hidden animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
            <div className="p-8">
              <div className="h-4 w-24 rounded mb-4" style={{ background: 'var(--bg-secondary)' }} />
              <div className="h-7 w-64 rounded mb-2" style={{ background: 'var(--bg-secondary)' }} />
              <div className="h-3 w-48 rounded mb-6" style={{ background: 'var(--bg-secondary)' }} />
              <div className="h-3 w-full rounded mb-2" style={{ background: 'var(--bg-secondary)' }} />
              <div className="h-3 w-full rounded mb-2" style={{ background: 'var(--bg-secondary)' }} />
              <div className="h-3 w-3/4 rounded mb-8" style={{ background: 'var(--bg-secondary)' }} />
              <div className="flex gap-2 mb-8">
                {[1,2,3,4].map(j => (
                  <div key={j} className="h-6 w-20 rounded-full" style={{ background: 'var(--bg-secondary)' }} />
                ))}
              </div>
              <div className="flex gap-3">
                <div className="h-9 w-28 rounded" style={{ background: 'var(--bg-secondary)' }} />
                <div className="h-9 w-28 rounded" style={{ background: 'var(--bg-secondary)' }} />
              </div>
            </div>
            <div className="p-6 border-t lg:border-t-0 lg:border-l" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
              <div className="h-3 w-20 rounded mb-3" style={{ background: 'var(--bg-card)' }} />
              {[1,2,3].map(j => (
                <div key={j} className="h-10 w-full rounded-lg mb-2" style={{ background: 'var(--bg-card)' }} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
