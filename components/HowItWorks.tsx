'use client'

import { motion } from 'framer-motion'
import { Gift, ShoppingCart, Package, Truck, BarChart3, ArrowRight } from 'lucide-react'

const steps = [
  { title: 'Receive Donations', icon: Gift },
  { title: 'Purchase Quality Food', icon: ShoppingCart },
  { title: 'Pack Food Kits', icon: Package },
  { title: 'Deliver to Families', icon: Truck },
  { title: 'Share Reports & Transparency', icon: BarChart3 },
]

export default function HowItWorks() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10 lg:mb-14"
        >
          <h2 className="heading-md text-slate-900 mb-2">How We Work</h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
            A transparent and efficient process to ensure your donations reach those who need them most.
          </p>
        </motion.div>

        {/* Desktop */}
        <div className="hidden lg:flex items-start justify-center">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-start"
              >
                <div className="flex flex-col items-center w-[150px]">
                  <div className="w-[60px] h-[60px] bg-primary-600 rounded-full flex items-center justify-center text-white shadow-soft-lg mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-slate-700 text-center leading-snug px-1">
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-300 mt-6 mx-1 flex-shrink-0" />
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Tablet horizontal scroll */}
        <div className="hidden sm:flex lg:hidden overflow-x-auto pb-2 gap-4 snap-x">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="flex items-start flex-shrink-0 snap-center">
                <div className="flex flex-col items-center w-[130px]">
                  <div className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center text-white mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-slate-700 text-center leading-snug">{step.title}</p>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-300 mt-5 mx-1" />
                )}
              </div>
            )
          })}
        </div>

        {/* Mobile vertical */}
        <div className="sm:hidden space-y-5">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative flex gap-4 items-center"
              >
                {index < steps.length - 1 && (
                  <div className="absolute left-[27px] top-14 w-0.5 h-6 bg-slate-200" />
                )}
                <div className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="font-semibold text-slate-800 text-sm">{step.title}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
