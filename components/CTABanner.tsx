'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function CTABanner() {
  return (
    <section id="get-involved" className="bg-primary-700 relative overflow-hidden">
      {/* Heart watermark */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden">
        <div className="relative w-64 h-64 lg:w-96 lg:h-96 -mr-16 lg:-mr-8 opacity-[0.07]">
          <Heart className="w-full h-full text-white fill-white" />
          <Heart className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] text-white fill-white rotate-12" />
        </div>
      </div>

      <div className="section-container py-12 sm:py-14 lg:py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
            Be the Reason Someone Eats Today
          </h2>
          <p className="text-white/80 text-sm sm:text-base mb-7">
            Your generosity can turn hunger into hope for a family in need.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#donate" className="button-primary justify-center rounded-md py-3.5 px-8">
              <Heart className="w-5 h-5 fill-white" />
              Donate Now
            </a>
            <a href="#donate" className="button-ghost-white justify-center rounded-md py-3.5 px-8">
              Sponsor a Family
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
