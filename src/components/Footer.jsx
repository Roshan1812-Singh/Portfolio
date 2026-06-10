import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">&lt;</span>RSB<span className="text-accent">/&gt;</span>
        </p>
        <p className="text-sm text-muted text-center">
          Designed & built by {profile.name} · {new Date().getFullYear()}
        </p>
        <a href="#home" className="text-sm text-muted hover:text-white transition">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
