import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="reveal">
        <p className="font-mono text-accent2 mb-2">03. Experience</p>
        <h2 className="section-title">Where I've worked</h2>
      </div>

      <div className="mt-12 relative">
        <div className="absolute left-0 sm:left-2 top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent2/40 to-transparent" />
        {experience.map((job) => (
          <div key={job.company} className="relative pl-8 sm:pl-12 reveal">
            <span className="absolute left-[-5px] sm:left-[3px] top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20" />
            <div className="card-base p-6 sm:p-8 hover:border-accent/40">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                  <p className="text-accent2 font-medium">{job.company}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm text-muted">{job.period}</p>
                  <p className="text-xs text-muted">{job.location}</p>
                </div>
              </div>

              <p className="mt-4 text-sm text-muted leading-relaxed italic border-l-2 border-white/10 pl-4">
                {job.about}
              </p>

              <ul className="mt-5 space-y-2.5">
                {job.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-300">
                    <span className="text-accent2 mt-1 shrink-0">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
