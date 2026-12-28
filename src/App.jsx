import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { WhatIDo } from './components/WhatIDo'

function App() {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Process />
        <WhatIDo />
        <Certifications />
        <Projects />
        <Faq />
      </main>

      <Contact />
    </div>
  )
}

export default App
