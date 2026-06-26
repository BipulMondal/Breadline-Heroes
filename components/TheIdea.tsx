'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const stats = [
  { value: '12,500+', label: 'Families Reached' },
  { value: '35+', label: 'Villages Covered' },
  { value: '48', label: 'Team Members' },
  { value: '0%', label: 'Admin Overhead' },
]

export default function TheIdea() {
  return (
    <section id="about" className="relative section-padding overflow-hidden bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-lg mb-3">The Idea</h2>
          <div className="gold-line" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-royal p-8"
          >
            <h3 className="heading-md mb-4">Who we are</h3>
            <p className="text-muted leading-relaxed mb-4">
              Village Food Support is <strong className="text-royal">not a charity or NGO</strong>.
              We are a volunteer team of friends, colleagues, and neighbours — mostly young working
              professionals from Kolkata, Howrah, and nearby districts of West Bengal.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              Every month, each team member contributes what they can. We collect the money together,
              buy ration items at wholesale rates — rice, atta, dal, oil, sugar, salt, and more —
              pack them into kits, and personally deliver them to poor families in rural West Bengal.
            </p>
            <p className="text-muted leading-relaxed">
              The families we serve include landless labourers, widows with children, elderly couples
              with no income, and daily-wage workers who lost work during lean seasons.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-royal overflow-hidden"
          >
            <div className="relative h-56 sm:h-64 lg:h-full min-h-[240px]">
              <Image
                src="/images/family-kit.jpg"
                alt="A family in their home with the monthly ration supplies we delivered"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-royal p-8 mb-14"
        >
          <h3 className="heading-md mb-4">Our vision</h3>
          <p className="text-muted leading-relaxed mb-4">
            Simple — no family in our villages should sleep hungry. We want to grow our team,
            cover more villages, and inspire others in every district to do the same thing:
            pool money, buy ration, and distribute directly.
          </p>
          <p className="text-muted leading-relaxed">
            100% of what we collect goes into food. There is no office, no salaries, no middlemen.
            One team member maintains a simple expense sheet that everyone in the group can see.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center card-royal py-8 px-4"
            >
              <p className="text-3xl sm:text-4xl font-serif font-bold text-royal mb-1">{stat.value}</p>
              <p className="text-muted text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
