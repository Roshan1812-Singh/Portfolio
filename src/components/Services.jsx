import { motion } from 'framer-motion'
import { FaLaptopCode, FaReact, FaServer, FaCheck } from 'react-icons/fa'
import { services } from '../data'

const iconMap = {
  layout: FaLaptopCode,
  react: FaReact,
  server: FaServer,
}

export default function Services() {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="section-pad">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            What I <span className="gradient-text">Do</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-7">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] || FaLaptopCode
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-gray-900/50 border border-gray-800 rounded-2xl p-7 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="w-14 h-14 mb-5 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform duration-300">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                <p className="text-gray-400 mb-5">{s.description}</p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <FaCheck className="text-blue-400 text-xs" /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
