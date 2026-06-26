'use client'

import { motion } from 'framer-motion'
import { Users, MapPin, Package, Heart } from 'lucide-react'

const stats = [
  { icon: Users, value: '12,500+', label: 'Families Supported', color: 'text-accent-orange', bg: 'bg-orange-50' },
  { icon: MapPin, value: '35+', label: 'Villages Reached', color: 'text-primary-600', bg: 'bg-green-50' },
  { icon: Package, value: '18,000+', label: 'Food Kits Distributed', color: 'text-accent-orange', bg: 'bg-orange-50' },
  { icon: Heart, value: '150+', label: 'Active Volunteers', color: 'text-primary-600', bg: 'bg-green-50' },
]

export default function Stats() {
  return (
    <section id="impact" className="bg-surface-light border-y border-slate-100">
      <div className="section-container py-8 lg:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`flex flex-col items-center text-center px-3 lg:px-6 ${
                  index < stats.length - 1 ? 'lg:border-r lg:border-slate-200' : ''
                }`}
              >
                <div className={`w-11 h-11 ${stat.bg} rounded-full flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 mb-0.5">{stat.value}</p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium leading-snug">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
