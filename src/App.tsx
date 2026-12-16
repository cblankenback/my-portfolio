import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <Hero />
      <main>
        <About />
        <Projects />
        <Timeline />
        <Skills />
      </main>
      <Footer />
    </MotionConfig>
  )
}
