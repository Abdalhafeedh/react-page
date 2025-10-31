import React from 'react'
import { motion } from 'framer-motion'

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
}

export default function About() {
  return (
    <motion.section
      variants={page}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.2 }}
    >
      <h1>About</h1>
      <p>
        This demo showcases a minimal yet production-ready Single Page Application
        using React Router v6 for navigation, the Context API for global state, and
        Framer Motion for subtle route transitions. It is optimized for quick local
        development with Vite and easy deployment to Netlify or Vercel.
      </p>
    </motion.section>
  )
}

