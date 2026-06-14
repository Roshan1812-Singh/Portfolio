import { motion } from 'framer-motion'
import { FaBriefcase, FaCheckCircle } from 'react-icons/fa'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="section-pad">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-gray-900/50 border border-gray-800 rounded-2xl p-7 hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg text-white text-xl">
                  <FaBriefcase />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white">{job.role}</h3>
                  <p className="text-blue-400 font-medium">{job.company}</p>
                  <p className="text-gray-400 text-sm">
                    {job.period} · {job.location}
                  </p>
                </div>
              </div>

              <p className="text-gray-400 mb-5">{job.description}</p>

              <div className="space-y-2.5">
                {job.achievements.map((a, ai) => (
                  <div key={ai} className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">{a}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
