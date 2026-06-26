'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const milestones = [
  {
    period: '2022 — Beginning',
    title: 'First drive in one village',
    image: '/images/volunteer-drive.png',
    alt: 'Volunteers distributing ration packets in a village',
    stats: ['8 Team Members', '1 Village', '40 Families'],
    story:
      'Eight friends in Kolkata pooled ₹500 each and delivered ration kits to 40 families in a village near Baruipur, South 24 Parganas. We saw the need firsthand and decided to keep going every month.',
  },
  {
    period: '2023 — Growing',
    title: 'More villages, more hands',
    image: '/images/distribution.jpg',
    alt: 'Food items being handed to families during a distribution drive',
    stats: ['24 Team Members', '12 Villages', '800 Families'],
    story:
      'Word spread through WhatsApp and office groups. Colleagues joined, contributions grew, and we started covering villages in Nadia, Murshidabad, and Hooghly districts of West Bengal.',
  },
  {
    period: '2024–25 — Today',
    title: 'A self-sustaining team',
    image: '/images/family-kit.jpg',
    alt: 'A family with their monthly ration kit at home',
    stats: ['48 Team Members', '35+ Villages', '12,500+ Families'],
    story:
      'We now run monthly drives across West Bengal. Every rupee is tracked. Every family is known by name. We are not an organisation — we are neighbours who chose to act.',
  },
]

export default function OurJourney() {
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="heading-lg mb-3">Our Journey</h2>
          <div className="gold-line mb-5" />
          <p className="text-muted max-w-2xl mx-auto">
            On our first night of distribution in West Bengal, we realised that feeding 40 families once was not enough.
            Hunger in our villages needed a consistent answer — so we came back every month.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {milestones.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="card-royal overflow-hidden flex flex-col hover:shadow-card-lg transition-shadow"
            >
              <div className="relative h-48 sm:h-52">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal/60 to-transparent" />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <p className="text-gold-dark text-sm font-semibold mb-1">{item.period}</p>
                <h3 className="text-lg font-serif font-bold text-royal mb-3">{item.title}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.stats.map((s) => (
                    <span key={s} className="text-xs bg-royal-50 text-royal-500 px-3 py-1 rounded-full border border-royal-100">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-muted text-sm leading-relaxed flex-1">{item.story}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
