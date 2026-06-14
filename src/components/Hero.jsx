import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowRight, FiDownload } from 'react-icons/fi'
import { profile } from '../data'

function useTypewriter(words, speed = 90, pause = 1600) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIdx((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => setText(current.substring(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIdx, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl animate-blob" />
        <div
          className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl animate-blob"
          style={{ animationDelay: '3s' }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="section-pad relative w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-blue-400 mb-4">Hi there, I'm</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
            {profile.name}
          </h1>
          <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-gray-400">
            I'm a <span className="gradient-text">{typed}</span>
            <span className="text-blue-400 animate-pulse">|</span>
          </h2>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-gray-400 leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/40 transition"
            >
              View Projects
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-700 text-white font-medium hover:bg-gray-800 transition"
            >
              <FiDownload />
              Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-12 h-12 rounded-full bg-gray-800 hover:bg-blue-500 flex items-center justify-center transition hover:scale-110"
            >
              <FaGithub className="text-xl" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-12 h-12 rounded-full bg-gray-800 hover:bg-blue-500 flex items-center justify-center transition hover:scale-110"
            >
              <FaLinkedinIn className="text-xl" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:block"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-2xl opacity-20" />
            <div className="relative bg-gray-900/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <pre className="text-sm leading-relaxed font-mono text-gray-300 overflow-x-auto">
                <code>{profile.codeSnippet.join('\n')}</code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-label="Scroll to about"
      >
        <div className="animate-bounce w-6 h-10 border-2 border-blue-500 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-blue-500 rounded-full" />
        </div>
      </motion.button>
    </section>
  )
}
