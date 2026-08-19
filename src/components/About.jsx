import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
}

const stats = [
  { label: 'CGPA', value: '8.2' },
  { label: 'Projects Built', value: '3+' },
  { label: 'Technologies', value: '12+' },
  { label: 'Passionate', value: 'Learner' },
]

export default function About() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding bg-[#050816] relative">
      {/* Subtle bg glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-[#00f5ff] opacity-5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-[#7c3aed] opacity-5 blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <p className="text-[#00f5ff] text-sm font-mono tracking-widest uppercase mb-2">
            Get to know me
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-[#00f5ff] to-[#7c3aed] rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Animated 3D-like avatar / graphic */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full border-2 border-[#00f5ff] opacity-30 animate-spin" style={{ animationDuration: '8s' }} />
              <div className="absolute inset-4 rounded-full border border-[#7c3aed] opacity-40 animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
              {/* Avatar placeholder */}
              <div className="absolute inset-8 rounded-full glass flex items-center justify-center neon-border">
                <span className="text-7xl select-none">👨‍💻</span>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-3 -right-3 glass rounded-xl px-3 py-1 text-xs font-bold text-[#00f5ff] neon-border">
                CS Student ✓
              </div>
              <div className="absolute -bottom-3 -left-3 glass rounded-xl px-3 py-1 text-xs font-bold text-[#7c3aed] neon-border-purple">
                Backend 🚀
              </div>
            </div>
          </motion.div>

          {/* Right: Bio text */}
          <div>
            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-gray-300 text-lg leading-relaxed mb-6"
            >
              I am a <span className="text-[#00f5ff] font-semibold">Computer Science (AIML)</span> student at Noida Institute of Engineering and Technology, graduating in 2027. I have a strong foundation in Python and a deep passion for backend development.
            </motion.p>
            <motion.p
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-gray-400 text-base leading-relaxed mb-8"
            >
              I am familiar with technologies like <span className="text-[#7c3aed] font-medium">Flask, Django, REST APIs, and various databases</span>. I have hands-on experience building projects ranging from machine learning models to robust backend systems, and I'm eager to build scalable, real-world applications.
            </motion.p>

            {/* Social links */}
            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="flex flex-wrap gap-4"
            >
              {[
                { label: 'GitHub', href: 'https://github.com/nawabalam07', icon: '⌥' },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/nawabalam07', icon: '💼' },
                { label: 'LeetCode', href: 'https://leetcode.com/u/nawabalam07', icon: '💻' },
                { label: 'GFG', href: 'https://www.geeksforgeeks.org/profile/nawabalam07', icon: '📝' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass px-4 py-2 rounded-lg text-sm font-medium text-[#00f5ff] hover:neon-border transition-all hover:scale-105 flex items-center gap-2"
                >
                  <span>{s.icon}</span> {s.label}
                </a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={i + 5}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="glass rounded-2xl p-6 text-center hover:neon-border transition-all"
            >
              <div className="text-4xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
