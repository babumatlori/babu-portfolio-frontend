import { useState, useEffect } from 'react'
import { useTheme } from '../../hooks/useTheme'
import { resumeAPI } from '../../services/api'

const LINKS = [
  { label: 'About',      href: '#about'      },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled,  setScrolled]  = useState(false)
  const [hidden,    setHidden]    = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [lastY,     setLastY]     = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      setHidden(y > lastY && y > 80)
      setLastY(y)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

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
    <>
      <nav
        style={{
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          borderBottomColor: scrolled ? 'var(--border)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        }}
        className={`
          fixed top-0 left-0 right-0 z-50 h-16
          border-b transition-all duration-300
          ${hidden ? '-translate-y-full' : 'translate-y-0'}
        `}
      >
        <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">

          {/* Logo */}
            <a
            href="#hero"
            className="font-mono text-sm font-medium"
            style={{ color: 'var(--cyan)' }}
          >
            babu<span style={{ color: 'var(--text-muted)' }}>.</span>dev
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium px-3 py-1.5 rounded transition-all duration-200"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={e => {
                    e.target.style.color = 'var(--text-primary)'
                    e.target.style.background = 'var(--cyan-dim)'
                  }}
                  onMouseLeave={e => {
                    e.target.style.color = 'var(--text-muted)'
                    e.target.style.background = 'transparent'
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded flex items-center justify-center text-base border transition-all duration-200"
              style={{
                color: 'var(--text-muted)',
                borderColor: 'var(--border)',
                background: 'transparent',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--cyan)'
                e.currentTarget.style.borderColor = 'var(--cyan)'
                e.currentTarget.style.background = 'var(--cyan-dim)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--text-muted)'
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {/* Resume button */}
            <button
              onClick={handleResume}
              className="hidden md:block text-xs font-semibold px-4 py-1.5 rounded border transition-all duration-200"
              style={{
                color: 'var(--cyan)',
                borderColor: 'var(--cyan)',
                background: 'transparent',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--cyan)'
                e.currentTarget.style.color = 'var(--bg-primary)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--cyan)'
              }}
            >
              Resume ↓
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              className="flex md:hidden flex-col justify-center gap-1.5 w-9 h-9 border rounded transition-all duration-200"
              style={{ borderColor: 'var(--border)', background: 'transparent' }}
            >
              <span
                className="block mx-auto transition-all duration-200 rounded"
                style={{
                  width: '18px', height: '1.5px',
                  background: 'var(--text-muted)',
                  transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
                }}
              />
              <span
                className="block mx-auto rounded"
                style={{
                  width: '18px', height: '1.5px',
                  background: 'var(--text-muted)',
                  opacity: menuOpen ? 0 : 1,
                  transition: 'opacity 0.2s ease',
                }}
              />
              <span
                className="block mx-auto transition-all duration-200 rounded"
                style={{
                  width: '18px', height: '1.5px',
                  background: 'var(--text-muted)',
                  transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="fixed top-16 left-0 right-0 z-40 border-b px-6 py-4 flex flex-col gap-1 md:hidden"
          style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
        >
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium px-3 py-2.5 rounded transition-all duration-200"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => {
                e.target.style.color = 'var(--text-primary)'
                e.target.style.background = 'var(--cyan-dim)'
              }}
              onMouseLeave={e => {
                e.target.style.color = 'var(--text-muted)'
                e.target.style.background = 'transparent'
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={handleResume}
            className="mt-2 text-xs font-semibold px-4 py-2 rounded border w-full text-left transition-all duration-200"
            style={{ color: 'var(--cyan)', borderColor: 'var(--cyan)', background: 'transparent' }}
          >
            Resume ↓
          </button>
        </div>
      )}
    </>
  )
}
