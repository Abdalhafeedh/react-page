import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import { useApp } from './context/AppContext.jsx'

export default function App() {
  const location = useLocation()
  const { theme } = useApp()

  return (
    <div className={`app theme-${theme}`}>
      <header>
        <Navbar />
      </header>

      <main className="container">
        {/* AnimatePresence enables exit animations when routes change */}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

