import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { AmbientBackground } from './components/AmbientBackground'
import { BackToTop } from './components/BackToTop'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { Strengths } from './components/Strengths'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <AmbientBackground />
        <ScrollProgress />
        <CustomCursor />
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Strengths />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}

export default App
