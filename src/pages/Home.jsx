import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext.jsx'

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
}

export default function Home() {
  const { theme, toggleTheme, userName, setUserName } = useApp()
  const [count, setCount] = useState(0)

  return (
    <motion.section
      variants={page}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.2 }}
    >
      <h1>Welcome{userName ? `, ${userName}` : ''} 👋</h1>
      <p>
        This is a fast, modern SPA powered by Vite + React Router + Context.
      </p>

      <div className="card">
        <button className="btn" onClick={() => setCount((c) => c + 1)}>
          Count is {count}
        </button>
        <button className="btn outline" onClick={toggleTheme}>
          Toggle theme (current: {theme})
        </button>
      </div>

      <div className="field-row">
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          type="text"
          placeholder="Type to personalize…"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>
    </motion.section>
  )
}

