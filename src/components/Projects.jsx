import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const projects = [
  {
    title: 'Fake News Detection',
    description:
      'A machine learning system for classifying news articles as real or fake based on content analysis, achieving over 90% accuracy.',
    tech: ['Python', 'Logistic Regression', 'TF-IDF', 'NLP'],
    github: 'https://github.com',
    live: '#',
    gradient: 'from-[#00f5ff] to-[#0080ff]',
    backDesc:
      'Developed using natural language processing techniques and machine learning algorithms (Logistic Regression, TF-IDF) to analyze content and accurately classify news articles.',
  },
  {
    title: 'Face Detection System',
    description:
      'A real-time Face Detection system achieving high detection accuracy across diverse lighting conditions and facial orientations.',
    tech: ['Python', 'OpenCV', 'Haar Cascade'],
    github: 'https://github.com',
    live: '#',
    gradient: 'from-[#7c3aed] to-[#a855f7]',
    backDesc:
      'Implemented real-time face tracking and detection using OpenCV and Haar Cascade Classifiers, ensuring robust performance across various environments.',
  },
  {
    title: 'Customer Feedback System',
    description:
      'A robust backend system enabling users to submit, store, and analyze feedback, improving data accessibility and response tracking by 80%.',
    tech: ['MySQL', 'Backend Architecture'],
    github: 'https://github.com',
    live: '#',
    gradient: 'from-[#a855f7] to-[#00f5ff]',
    backDesc:
      'Designed and developed the database schema and backend logic using MySQL to efficiently manage customer feedback and improve overall response metrics.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
}

function ProjectCard({ project, index, inView }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="card-flip-container h-80"
    >
      <div className="card-flip-inner">
        {/* Front */}
        <div className="card-face glass flex flex-col justify-between p-6">
          {/* Gradient top bar */}
          <div className={`h-1 w-full rounded-full bg-gradient-to-r ${project.gradient} mb-4`} />
          <div>
            <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded-full glass text-[#00f5ff] border border-[#00f5ff33]"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3 italic">Hover to flip ↩</p>
        </div>

        {/* Back */}
        <div className={`card-back flex flex-col justify-between p-6 bg-gradient-to-br ${project.gradient} bg-opacity-10`}
          style={{ background: 'rgba(5, 8, 22, 0.95)' }}
        >
          <div className={`h-1 w-full rounded-full bg-gradient-to-r ${project.gradient} mb-4`} />
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Under the Hood 🔧</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{project.backDesc}</p>
          </div>
          <div className="flex gap-3 mt-4">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center py-2 rounded-lg border border-white/20 text-sm text-gray-200 hover:border-[#00f5ff] hover:text-[#00f5ff] transition-all"
            >
              GitHub ⌥
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className={`flex-1 text-center py-2 rounded-lg bg-gradient-to-r ${project.gradient} text-black text-sm font-bold hover:opacity-90 transition-opacity`}
            >
              Live Demo ↗
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="section-padding bg-[#050816] relative">
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#7c3aed] opacity-5 blur-[100px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <p className="text-[#00f5ff] text-sm font-mono tracking-widest uppercase mb-2">
            What I've built
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-[#00f5ff] to-[#7c3aed] rounded-full" />
          <p className="text-gray-400 mt-4 text-sm">Hover cards to reveal tech details</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i + 1} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
