import { ThemeProvider } from './context/ThemeContext'
import { useScrollReveal } from './hooks/useScrollReveal'
import Navbar     from './components/layout/Navbar'
import Footer     from './components/layout/Footer'
import Hero       from './components/sections/Hero'
import About      from './components/sections/About'
import Skills     from './components/sections/Skills'
import Projects   from './components/sections/Projects'
import Experience from './components/sections/Experience'
import AiChat from './components/ui/AiChat'
import Contact from './components/sections/Contact'
import ScrollProgress from './components/ui/ScrollProgress'
import PageLoader from './components/ui/PageLoader'
import BackToTop from './components/ui/BackToTop'

function PortfolioContent() {
  useScrollReveal()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <PageLoader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <AiChat />
      <BackToTop />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  )
}
