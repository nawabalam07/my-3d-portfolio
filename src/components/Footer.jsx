import { Link } from 'react-scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#030510] border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <Link to="hero" smooth duration={500} className="cursor-pointer">
          <span className="text-xl font-bold gradient-text">{'<Dev />'}</span>
        </Link>

        {/* Nav */}
        <ul className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
          {['about', 'skills', 'projects', 'experience', 'contact'].map((s) => (
            <li key={s}>
              <Link
                to={s}
                smooth
                duration={500}
                offset={-80}
                className="capitalize hover:text-[#00f5ff] cursor-pointer transition-colors"
              >
                {s}
              </Link>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="text-gray-600 text-sm">
          © {year} Nawab Alam. Built with{' '}
          <span className="text-[#00f5ff]">React</span> &amp;{' '}
          <span className="text-[#7c3aed]">Three.js</span>
        </p>
      </div>
    </footer>
  )
}
