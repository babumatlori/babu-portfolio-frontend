import { useEffect, useState } from 'react'
import { statsAPI } from '../../services/api'

export default function Footer() {
  const [views, setViews] = useState(null)

  useEffect(() => {
    // Track this visit, then fetch updated total
    const trackAndFetch = async () => {
      try {
        await statsAPI.track()
        const res = await statsAPI.getViews()
        setViews(res.data.totalViews)
      } catch {
        // Fail silently — footer still renders fine without the count
      }
    }
    trackAndFetch()
  }, [])

  return (
    <footer
      className="py-7 border-t"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
          Designed &amp; built by{' '}
          <span style={{ color: 'var(--cyan)' }}>Babu Matlori</span>
          {' '}· Spring Boot + React
        </p>

        <div className="flex items-center gap-4">
          {views !== null && (
            <span className="font-mono text-xs flex items-center gap-1.5" style={{ color: 'var(--text-faint)' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              {views.toLocaleString()} views
            </span>
          )}
          <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
            <span style={{ color: 'var(--cyan)' }}>©</span> 2025 · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
