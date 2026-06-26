'use client'

import { motion } from 'framer-motion'
import { CircleIcon } from './IndianVisuals'
import { AlertTriangle, Baby, Trash2, Moon, Wheat, Users } from 'lucide-react'

const problems = [
  {
    icon: <AlertTriangle className="w-10 h-10" />,
    stat: '19.4 Crore',
    text: 'People in West Bengal go to bed hungry every night — many in the villages we serve firsthand.',
    color: '#1B2A4A',
  },
  {
    icon: <Baby className="w-10 h-10" />,
    stat: 'Every 10 sec',
    text: 'A child dies from hunger-related causes somewhere in the world — many in our own villages.',
    color: '#2A3F6A',
  },
  {
    icon: <Wheat className="w-10 h-10" />,
    stat: '68%',
    text: 'Of rural families in West Bengal cannot afford a nutritious meal every day, despite food being available.',
    color: '#3D4F73',
  },
  {
    icon: <Moon className="w-10 h-10" />,
    stat: '1 in 4',
    text: 'Rural households in West Bengal report skipping at least one meal a day.',
    color: '#1B2A4A',
  },
  {
    icon: <Trash2 className="w-10 h-10" />,
    stat: '40%',
    text: 'Of food produced in West Bengal is wasted while families in the same district go without.',
    color: '#2A3F6A',
  },
  {
    icon: <Users className="w-10 h-10" />,
    stat: '₹3000/mo',
    text: 'Is what a basic monthly ration kit costs — out of reach for landless labour families earning ₹4,000–6,000.',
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
