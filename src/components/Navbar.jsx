import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function Navbar() {
  const { theme, toggleTheme } = useApp()
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`

  return (
    <nav className="navbar">
      <div className="nav-inner container">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span role="img" aria-label="bolt">⚡</span> Kabota
        </NavLink>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>

          <button className="btn small outline" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark' : 'Light'} mode
          </button>
        </div>
      </div>
    </nav>
  )
}

