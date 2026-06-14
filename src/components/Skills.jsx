import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills, techStack } from '../data'

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" ref={ref} className="relative py-24 bg-gray-900/30">
      <div className="section-pad">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((group, gi) => (
            <div
              key={group.category}
              className="bg-gray-900/50 border border-gray-800 rounded-2xl p-7 hover:border-blue-500/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {group.category}
              </h3>
              <div className="space-y-5">
                {group.items.map((s, si) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-200">{s.name}</span>
                      <span className="text-sm text-gray-400">{s.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${s.level}%` } : {}}
                        transition={{ duration: 1, delay: gi * 0.2 + si * 0.1 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {techStack.map((t) => (
            <span
              key={t}
              className="px-4 py-2 text-sm font-medium bg-gray-800/60 text-gray-300 rounded-full border border-gray-700 hover:border-blue-500/50 hover:text-white transition"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
