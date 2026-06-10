import { profile } from '../data'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="reveal">
        <p className="font-mono text-accent2 mb-2">01. About</p>
        <h2 className="section-title">Get to know me</h2>
      </div>

      <div className="mt-12 grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-2 reveal flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent to-accent2 blur-2xl opacity-30 animate-float" />
            <div className="relative h-60 w-60 sm:h-72 sm:w-72 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
              <p className="font-mono text-xs text-muted">Currently</p>
              <p className="text-sm text-white font-medium">Intern @ Netlink</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 reveal">
          <p className="text-muted leading-relaxed text-base sm:text-lg">{profile.summary}</p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="card-base p-4 text-center hover:border-accent/40">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">{s.value}</p>
                <p className="text-xs text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
