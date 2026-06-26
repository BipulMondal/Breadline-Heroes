'use client'

import { motion } from 'framer-motion'
import { CircleIcon } from './IndianVisuals'
import { AlertTriangle, Baby, Trash2, Moon, Wheat, Users } from 'lucide-react'

const problems = [
  {
    icon: <AlertTriangle className="w-10 h-10" />,
    stat: '10+ Crore',
    text: 'People live in West Bengal, where thousands of vulnerable families still struggle to access nutritious food regularly.',
    color: '#1B2A4A',
  },
  {
    icon: <Baby className="w-10 h-10" />,
    stat: '31.6%',
    text: 'Of children under five in West Bengal are stunted due to chronic undernutrition.',
    color: '#2A3F6A',
  },
  {
    icon: <Wheat className="w-10 h-10" />,
    stat: '20.3%',
    text: 'Of children under five in West Bengal are underweight, reflecting persistent nutrition challenges.',
    color: '#3D4F73',
  },
  {
    icon: <Moon className="w-10 h-10" />,
    stat: '7.8%',
    text: 'Of children under five in West Bengal suffer from wasting, a sign of acute malnutrition.',
    color: '#1B2A4A',
  },
  {
    icon: <Trash2 className="w-10 h-10" />,
    stat: '8+ Crore',
    text: 'People in West Bengal rely on subsidized food grains through the Public Distribution System (PDS).',
    color: '#2A3F6A',
  },
  {
    icon: <Users className="w-10 h-10" />,
    stat: '₹3000/mo',
    text: 'Can provide a nutritious monthly ration kit for a vulnerable family through our programme.',
    color: '#3D4F73',
  },
]

export default function Problem() {
  return (
    <section className="section-padding section-alt">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="heading-lg mb-3">The Problem</h2>
          <div className="gold-line mb-5" />
          <p className="text-muted max-w-2xl mx-auto text-base sm:text-lg">
            The challenge is not a lack of food — it is making ration reach the poorest families
            in West Bengal&apos;s villages, consistently and with dignity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="text-center card-royal p-6"
            >
              <CircleIcon color={item.color}>{item.icon}</CircleIcon>
              <p className="text-gold-dark font-bold text-lg mt-5 mb-2">{item.stat}</p>
              <p className="text-muted text-sm leading-relaxed px-2">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
