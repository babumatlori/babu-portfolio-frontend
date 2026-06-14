import { useState, useEffect } from 'react'

export default function PageLoader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`page-loader ${hidden ? 'hidden' : ''}`} aria-hidden="true">
      <div className="loader-text">
        <span>babu.dev</span>
        <span className="loader-dot" />
        <span className="loader-dot" />
        <span className="loader-dot" />
      </div>
    </div>
  )
}
