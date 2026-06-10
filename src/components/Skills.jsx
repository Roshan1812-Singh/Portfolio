import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="reveal">
        <p className="font-mono text-accent2 mb-2">02. Skills</p>
        <h2 className="section-title">Technologies I work with</h2>
        <p className="text-muted max-w-2xl">
          A toolkit focused on building fast, accessible, and maintainable interfaces.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((group) => (
          <div key={group.category} className="card-base p-6 reveal hover:border-accent/40 hover:-translate-y-1">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent2" />
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-sm text-gray-300 hover:text-white hover:border-accent/40 transition"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
