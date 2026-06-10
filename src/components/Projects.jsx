import { projects } from '../data'
import { ExternalIcon } from './Icons'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="reveal">
        <p className="font-mono text-accent2 mb-2">04. Projects</p>
        <h2 className="section-title">Things I've built</h2>
        <p className="text-muted max-w-2xl">
          A selection of projects that reflect my focus on usability, clean UI, and full-stack delivery.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="card-base p-7 reveal flex flex-col hover:border-accent/40 hover:-translate-y-1.5 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-accent/15 text-accent text-xs font-medium">
                  {p.domain}
                </span>
                {p.featured && (
                  <span className="px-2.5 py-1 rounded-md bg-accent2/15 text-accent2 text-xs font-medium">
                    Featured
                  </span>
                )}
              </div>
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-accent2 transition"
                  aria-label={`Visit ${p.title}`}
                >
                  <ExternalIcon className="w-5 h-5" />
                </a>
              )}
            </div>

            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-semibold text-white group-hover:gradient-text transition">
                {p.title}
              </h3>
            </div>
            <span className="font-mono text-xs text-muted">{p.period}</span>
            <p className="mt-3 text-sm text-muted leading-relaxed">{p.description}</p>

            <ul className="mt-4 space-y-2 flex-1">
              {p.points.map((pt, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-300">
                  <span className="text-accent2 mt-0.5 shrink-0">▹</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 text-muted">
                  {t}
                </span>
              ))}
            </div>

            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent/10 border border-accent/30 text-accent font-medium text-sm hover:bg-accent hover:text-white transition"
              >
                Visit Live Site
                <ExternalIcon className="w-4 h-4" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
