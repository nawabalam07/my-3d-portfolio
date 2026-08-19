import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import FloatingShapes from './FloatingShapes'

const ROLES = [
  'Backend Developer',
  'Python Enthusiast',
  'Computer Science Student',
  'AI/ML Learner',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    let timeout
    const current = ROLES[roleIndex]
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Canvas background */}
      <FloatingShapes />

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050816] to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-[#00f5ff] text-sm md:text-base font-mono tracking-widest uppercase mb-4"
        >
          Welcome to my portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-4"
        >
          Hi, I'm{' '}
          <span className="gradient-text neon-text">Nawab</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-xl md:text-3xl font-semibold text-gray-300 mb-8 h-10"
        >
          <span className="text-[#7c3aed]">{displayed}</span>
          <span className="animate-pulse text-[#00f5ff]">|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-gray-400 text-base md:text-lg max-w-xl mx-auto mb-10"
        >
          I am a Computer Science student with strong Python skills and a passion for backend development. I am eager to build scalable, real-world applications.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="projects"
            smooth
            duration={600}
            offset={-80}
            className="px-8 py-3 rounded-full bg-[#00f5ff] text-black font-bold text-sm uppercase tracking-wider cursor-pointer hover:scale-105 transition-transform neon-border"
          >
            View My Work
          </Link>
          <Link
            to="contact"
            smooth
            duration={600}
            offset={-80}
            className="px-8 py-3 rounded-full border border-[#7c3aed] text-[#7c3aed] font-bold text-sm uppercase tracking-wider cursor-pointer hover:bg-[#7c3aed] hover:text-white transition-all neon-border-purple"
          >
            Get In Touch
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#00f5ff] to-transparent animate-pulse" />
      </motion.div>
    </section>
  )
}
