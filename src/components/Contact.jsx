import { profile } from '../data'
import { MailIcon, PhoneIcon, LocationIcon, GitHubIcon, LinkedInIcon } from './Icons'

export default function Contact() {
  const items = [
    { icon: MailIcon, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: PhoneIcon, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: LocationIcon, label: 'Location', value: profile.location, href: null },
  ]

  return (
    <section id="contact" className="section-pad">
      <div className="card-base p-8 sm:p-14 text-center reveal relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative">
          <p className="font-mono text-accent2 mb-2">07. Contact</p>
          <h2 className="section-title">Let's build something together</h2>
          <p className="text-muted max-w-xl mx-auto">
            I'm open to internships, freelance work, and collaboration. Have an idea or an opportunity?
            My inbox is always open.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent text-white font-medium hover:bg-accent/90 transition shadow-lg shadow-accent/20"
          >
            <MailIcon className="w-5 h-5" />
            Say Hello
          </a>

          <div className="mt-12 grid sm:grid-cols-3 gap-4 text-left">
            {items.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="card-base p-5 h-full hover:border-accent/40 transition">
                  <Icon className="w-6 h-6 text-accent2 mb-3" />
                  <p className="text-xs text-muted">{label}</p>
                  <p className="text-sm text-white break-words mt-0.5">{value}</p>
                </div>
              )
              return href ? (
                <a key={label} href={href} className="block">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition" aria-label="GitHub">
              <GitHubIcon className="w-6 h-6" />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition" aria-label="LinkedIn">
              <LinkedInIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
