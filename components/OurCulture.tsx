'use client'

import { motion } from 'framer-motion'

const values = [
  'zero overhead',
  '100% to food',
  'team first',
  'families next',
  'full transparency',
  'no middlemen',
  'direct delivery',
  'monthly consistency',
  'apolitical',
  'all faiths',
  'neighbours helping',
  'do more, talk less',
]

export default function OurCulture() {
  return (
    <section className="section-padding section-alt">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="heading-lg mb-3">Our Culture</h2>
          <div className="gold-line mb-5" />
          <p className="text-gold-dark font-semibold tracking-wide">
            Team First → Families Next → Zero Overhead
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="card-royal py-5 px-4 text-center hover:border-gold/40 hover:shadow-royal transition-all"
            >
              <p className="text-royal font-semibold text-sm sm:text-base capitalize">{value}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted mt-10 text-sm"
        >
          Any questions about how we work?{' '}
          <a href="#contact" className="text-gold-dark hover:underline font-medium">
            Talk to us
          </a>
        </motion.p>
      </div>
    </section>
  )
}
