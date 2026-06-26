'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end pt-16 bg-white">
      <div className="absolute inset-0 top-[70px]">
        <Image
          src="/images/home-banner.png"
          alt="Volunteer handing ration packets to a family in a rural village"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-white/40" />
      </div>

      <div className="relative z-10 section-container w-full pb-16 sm:pb-20 lg:pb-28 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-gold-dark font-semibold text-sm sm:text-base mb-4 tracking-widest uppercase">
            Rural West Bengal
          </p>
          <h1 className="heading-xl mb-6">
            Hunger is a crisis that leaves millions of West Bengal families behind every single day.
          </h1>
          <p className="text-lg text-royal-400 max-w-2xl leading-relaxed mb-8">
            We are a small team in West Bengal — friends and neighbours from Kolkata and nearby districts —
            who pool our own money, buy ration items in bulk, and deliver food kits directly to poor
            families in villages across South 24 Parganas, Nadia, and Murshidabad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#join" className="btn-gold">Join Our Team</a>
            <a href="#about" className="btn-outline">How We Work</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
