import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const observeAll = () => {
      document
        .querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible)')
        .forEach(el => observer.observe(el))
    }

    // Initial scan
    observeAll()

    // Re-scan whenever new elements are added to the DOM
    // (e.g. Projects/Experience cards arriving after API fetch)
    const mutationObserver = new MutationObserver(() => {
      observeAll()
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])
}
