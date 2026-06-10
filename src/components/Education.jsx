import { education, achievements } from '../data'

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="reveal">
            <p className="font-mono text-accent2 mb-2">05. Education</p>
            <h2 className="section-title">Academic background</h2>
          </div>
          <div className="mt-10 space-y-5">
            {education.map((e) => (
              <div key={e.institution} className="card-base p-6 reveal hover:border-accent/40">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">{e.degree}</h3>
                  <span className="shrink-0 px-2.5 py-1 rounded-md bg-accent2/15 text-accent2 text-xs font-semibold">
                    {e.score}
                  </span>
                </div>
                <p className="text-accent2/90 mt-1">{e.institution}</p>
                <p className="font-mono text-sm text-muted mt-2">
                  {e.period} · {e.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="reveal">
            <p className="font-mono text-accent2 mb-2">06. Achievements</p>
            <h2 className="section-title">Highlights</h2>
          </div>
          <div className="mt-10 space-y-5">
            {achievements.map((a) => (
              <div key={a.title} className="card-base p-6 reveal hover:border-accent/40">
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-9 w-9 rounded-lg bg-accent/15 text-accent flex items-center justify-center text-lg">
                    ★
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white leading-tight">{a.title}</h3>
                    <p className="text-sm text-accent2/90">{a.org}</p>
                  </div>
                </div>
                <p className="text-sm text-muted leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
