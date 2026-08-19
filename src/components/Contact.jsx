import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
}

export default function Contact() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate send
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    }, 1500)
  }

  return (
    <section id="contact" className="section-padding bg-[#050816] relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#00f5ff] opacity-[0.03] blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-3xl mx-auto">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-12"
        >
          <p className="text-[#00f5ff] text-sm font-mono tracking-widest uppercase mb-2">
            Let's work together
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-[#00f5ff] to-[#7c3aed] rounded-full" />
          <p className="text-gray-400 mt-4 max-w-md mx-auto">
            Have a project in mind or want to collaborate? Drop me a message — I typically respond within 24 hours.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-8 md:p-10"
        >
          {sent ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold gradient-text mb-2">Message Sent!</h3>
              <p className="text-gray-400">I'll get back to you within 24 hours.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 text-sm text-[#00f5ff] hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Nawab Alam"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-[#00f5ff] focus:shadow-[0_0_10px_#00f5ff44] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="nawab@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-[#00f5ff] focus:shadow-[0_0_10px_#00f5ff44] transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm text-gray-400 mb-2" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-[#00f5ff] focus:shadow-[0_0_10px_#00f5ff44] transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all relative overflow-hidden group disabled:opacity-70"
                style={{
                  background: 'linear-gradient(135deg, #00f5ff, #7c3aed)',
                  boxShadow: '0 0 20px #00f5ff44',
                }}
              >
                <span className="relative z-10">
                  {loading ? 'Sending...' : 'Send Message 🚀'}
                </span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          )}
        </motion.form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-gray-500 text-sm">or reach out directly</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Direct contact links */}
        <motion.div
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap justify-center gap-4"
        >
          {[
            { label: '+91 9555819883', href: 'tel:+919555819883', icon: '📞' },
            { label: 'LinkedIn', href: 'https://linkedin.com', icon: '💼' },
            { label: 'GitHub', href: 'https://github.com', icon: '⌥' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl text-sm text-gray-300 hover:text-[#00f5ff] hover:neon-border transition-all"
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
