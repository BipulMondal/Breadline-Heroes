'use client'

import { motion } from 'framer-motion'
import { Heart, Users, Award, Target } from 'lucide-react'
import Image from 'next/image'

export default function Volunteer() {
  const benefits = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Help Local Communities',
      description: 'Make a direct impact in the lives of underprivileged families.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Participate in Food Drives',
      description: 'Join our team in organizing and conducting food distribution events.',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Create Social Impact',
      description: 'Be part of a mission to end hunger in rural communities.',
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Gain Certificates',
      description: 'Receive recognition certificates for your volunteer contributions.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="volunteer" className="section-padding bg-white dark:bg-slate-950">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-96 md:h-full rounded-xl overflow-hidden shadow-soft-lg hidden md:block"
          >
            <Image
              src="https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=600&h=500&fit=crop"
              alt="Volunteers working together"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="heading-md text-slate-900 dark:text-white mb-4">
              Become a <span className="gradient-text">Volunteer</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-600 dark:text-slate-400 mb-8"
            >
              Join our team of dedicated volunteers making a difference in the lives of families in rural communities. Your contribution, big or small, matters.
            </motion.p>

            {/* Benefits Grid */}
            <motion.div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-orange rounded-lg flex items-center justify-center text-white">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={itemVariants}>
              <a href="#donate" className="button-primary inline-flex">
                Join Our Team
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
