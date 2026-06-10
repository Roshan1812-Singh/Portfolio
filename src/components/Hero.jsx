import { useEffect, useState } from 'react'
import { profile } from '../data'
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon, ArrowIcon } from './Icons'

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
      timeout = setTimeout(() => {
        setText(current.substring(0, text.length + (deleting ? -1 : 1)))
      }, deleting ? speed / 2 : speed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIdx, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-float" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-accent2/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="section-pad relative w-full pt-32 grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-3">
          <p className="font-mono text-accent2 mb-4 animate-fadeUp">Hi there, I'm</p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight animate-fadeUp">
            {profile.name}
          </h1>
          <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold text-muted animate-fadeUp">
            I'm a <span className="gradient-text">{typed}</span>
            <span className="text-accent animate-pulse">|</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted leading-relaxed animate-fadeUp">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 animate-fadeUp">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent/90 transition shadow-lg shadow-accent/20"
            >
              View My Work
              <ArrowIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-white font-medium hover:bg-white/5 transition"
            >
              <DownloadIcon className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 animate-fadeUp">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition" aria-label="GitHub">
              <GitHubIcon className="w-6 h-6" />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition" aria-label="LinkedIn">
              <LinkedInIcon className="w-6 h-6" />
            </a>
            <a href={`mailto:${profile.email}`} className="text-muted hover:text-accent transition" aria-label="Email">
              <MailIcon className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="md:col-span-2 flex justify-center md:justify-end animate-fadeUp">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent to-accent2 blur-2xl opacity-40 animate-float" />
            <div className="relative h-56 w-56 sm:h-72 sm:w-72 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
              <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover object-top" />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-card border border-white/10 text-xs font-medium text-white whitespace-nowrap shadow-lg">
              Open to opportunities
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
