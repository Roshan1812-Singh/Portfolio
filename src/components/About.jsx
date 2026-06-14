import { motion } from 'framer-motion'
import { FaBriefcase, FaTachometerAlt, FaCode, FaGraduationCap } from 'react-icons/fa'
import { profile, highlights, education } from '../data'

const iconMap = {
  briefcase: FaBriefcase,
  gauge: FaTachometerAlt,
  code: FaCode,
}

export default function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="section-pad">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-5 mb-6">
              <div className="relative shrink-0">
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur opacity-50" />
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover object-top border-2 border-gray-800"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{profile.name}</h3>
                <p className="text-blue-400">{profile.role}</p>
                <p className="text-gray-500 text-sm">{profile.location}</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6">{profile.summary}</p>

            <div className="space-y-4">
              {education.map((e) => (
                <div
                  key={e.degree}
                  className="flex items-start gap-4 bg-gray-900/50 border border-gray-800 rounded-xl p-4"
                >
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg text-white">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{e.degree}</h4>
                    <p className="text-blue-400 text-sm">{e.institution}</p>
                    <p className="text-gray-500 text-sm">
                      {e.period} · {e.location} · {e.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-1 gap-5">
            {highlights.map((h, i) => {
              const Icon = iconMap[h.icon] || FaCode
              return (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg text-white text-xl">
                      <Icon />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">{h.title}</h3>
                      <p className="text-gray-400">{h.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
