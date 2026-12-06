import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Journey from './sections/Journey'
import Contact from './sections/Contact'

function App() {
  return (
    <div className="min-h-screen bg-night text-snow">
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <Journey />
      <Contact />
    </div>
  )
}

export default App
