import React from 'react'
import Navigation   from './components/Navigation'
import ScrollProgress from './components/ui/ScrollProgress'
import BackToTop    from './components/ui/BackToTop'
import CustomCursor from './components/ui/CustomCursor'
import Hero         from './components/sections/Hero'
import About        from './components/sections/About'
import Skills       from './components/sections/Skills'
import Projects     from './components/sections/Projects'
import Experience   from './components/sections/Experience'
import Achievements from './components/sections/Achievements'
import Leadership   from './components/sections/Leadership'
import Statement    from './components/sections/Statement'
import Contact      from './components/sections/Contact'
import Footer       from './components/Footer'

const App: React.FC = () => (
  <>
    <CustomCursor />
    <ScrollProgress />
    <Navigation />
    <BackToTop />
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Leadership />
      <Statement />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
