import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillBars = [
  { name: 'Python', level: 90, color: '#00f5ff' },
  { name: 'React.js / Node.js', level: 85, color: '#7c3aed' },
  { name: 'Django / FastAPI', level: 80, color: '#00f5ff' },
  { name: 'MySQL / MongoDB', level: 85, color: '#a855f7' },
  { name: 'HTML5 / Tailwind CSS', level: 90, color: '#7c3aed' },
  { name: 'C / Java', level: 70, color: '#00f5ff' },
]

const techStack = [
  { name: 'Python', icon: '🐍' },
  { name: 'Django', icon: '🎸' },
  { name: 'FastAPI', icon: '⚡' },
  { name: 'React.js', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'MySQL', icon: '🐬' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'SQL', icon: '🗄️' },
  { name: 'Tailwind CSS', icon: '🌬️' },
  { name: 'NumPy', icon: '🔢' },
  { name: 'Pandas', icon: '🐼' },
  { name: 'Git', icon: '🔱' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
}

function SkillBar({ name, level, color, index, inView }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="mb-5"
    >
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-300 font-medium">{name}</span>
        <span style={{ color }} className="font-semibold">{level}%</span>
      </div>
      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)`, boxShadow: `0 0 8px ${color}` }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="skills"
      className="section-padding relative"
      style={{ background: 'linear-gradient(180deg, #050816 0%, #0a0a1a 100%)' }}
    >
      <div className="absolute top-0 left-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#00f5ff] to-transparent opacity-40" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <p className="text-[#00f5ff] text-sm font-mono tracking-widest uppercase mb-2">
            What I work with
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Skills &amp; <span className="gradient-text">Tech Stack</span>
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-[#00f5ff] to-[#7c3aed] rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: Skill bars */}
          <div>
            <motion.h3
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-xl font-bold text-gray-200 mb-8"
            >
              Proficiency Levels
            </motion.h3>
            {skillBars.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} index={i + 2} inView={inView} />
            ))}
          </div>

          {/* Right: Tech grid */}
          <div>
            <motion.h3
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-xl font-bold text-gray-200 mb-8"
            >
              Technologies
            </motion.h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  variants={fadeUp}
                  custom={i + 2}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="glass rounded-xl p-4 flex flex-col items-center gap-2 cursor-default hover:neon-border transition-all group"
                >
                  <span className="text-2xl group-hover:scale-125 transition-transform">{tech.icon}</span>
                  <span className="text-xs text-gray-400 group-hover:text-[#00f5ff] transition-colors font-medium">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
