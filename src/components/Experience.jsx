import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
  {
    role: 'Project Based Intern',
    company: 'HCL Tech',
    duration: 'Recent',
    type: 'Internship',
    description:
      'Developed an Urban Real Estate Intelligence web application with interactive dashboards. Integrated REST APIs for map-based property analysis and contributed to a machine learning-based property valuation prediction system.',
    color: '#00f5ff',
  },
  {
    role: 'B.Tech in CSE (AIML)',
    company: 'Noida Institute of Engineering and Technology',
    duration: 'Sep 2023 – Sep 2027',
    type: 'Education (CGPA: 8.2)',
    description:
      'Pursuing Bachelor of Technology in Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning.',
    color: '#7c3aed',
  },
  {
    role: 'Intermediate (12th Grade)',
    company: 'Shabnam Memorial Inter College',
    duration: 'Apr 2021 – Mar 2022',
    type: 'Education (70%)',
    description:
      'Completed intermediate education.',
    color: '#a855f7',
  },
]

const fadeUp = {
  hidden: { opacity: 0, x: -40 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
}

export default function Experience() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="experience"
      className="section-padding relative"
      style={{ background: 'linear-gradient(180deg, #0a0a1a 0%, #050816 100%)' }}
    >
      <div className="absolute top-0 left-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#7c3aed] to-transparent opacity-40" />

      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <p className="text-[#00f5ff] text-sm font-mono tracking-widest uppercase mb-2">
            My journey
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-[#00f5ff] to-[#7c3aed] rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00f5ff] via-[#7c3aed] to-transparent opacity-30" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 z-10 mt-2"
                  style={{
                    borderColor: exp.color,
                    background: '#050816',
                    boxShadow: `0 0 10px ${exp.color}`,
                  }}
                />

                {/* Card */}
                <div className={`ml-16 md:ml-0 w-full md:w-[45%] ${i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <div className="glass rounded-2xl p-6 hover:neon-border transition-all">
                    {/* Top bar accent */}
                    <div
                      className="h-0.5 w-12 rounded-full mb-4"
                      style={{ background: exp.color, boxShadow: `0 0 8px ${exp.color}` }}
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <span
                        className="text-xs px-2 py-1 rounded-full font-medium"
                        style={{ color: exp.color, border: `1px solid ${exp.color}44`, background: `${exp.color}11` }}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <p className="font-semibold mb-1" style={{ color: exp.color }}>
                      {exp.company}
                    </p>
                    <p className="text-xs text-gray-500 mb-3">{exp.duration}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
