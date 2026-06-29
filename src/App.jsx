import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './App.css' // We can leave it empty

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Gustavo Alejandro Ginés. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  )
}

export default App
