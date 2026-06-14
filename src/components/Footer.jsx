import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-10">
      <div className="section-pad flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm text-center sm:text-left">
          © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            <FaGithub className="text-lg" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            <FaLinkedinIn className="text-lg" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            <FaEnvelope className="text-lg" />
          </a>
        </div>
      </div>
    </footer>
  )
}
