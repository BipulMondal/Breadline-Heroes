'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Check, Package } from 'lucide-react'

const rationItems = [
  'Chilli Powder — 100 g',
  'Turmeric Powder — 100 g',
  'Soya Chunks — 1 kg (1 Packet)',
  'Red Lentils (Musur Dal) — 1 kg',
  'Cumin Seeds — 100 g',
  'Five-Spice Blend (Panch Phoron) — 100 g',
  'All-Purpose Flour (Maida) — 3 kg',
  'Sugar — 1 kg',
  'Biscuits — 1 Packet',
  'Puffed Rice (Muri) — 1 kg',
  'Chanachur (Spicy Mix) — 500 g (1 Packet)',
  'Potatoes — 3 kg',
  'Masterd oil — 2 litre',
  'Refined Oil —  500 ml',
]

const steps = [
  { step: '01', title: 'Team contributes', desc: 'Each member sends their share via UPI before the 10th of every month.' },
  { step: '02', title: 'We buy in bulk', desc: 'Two volunteers purchase ration from wholesale mandi at best rates.' },
  { step: '03', title: 'Pack the kits', desc: 'We pack identical kits — one kit feeds a family of 4–5 for a month.' },
  { step: '04', title: 'Deliver personally', desc: 'Team members drive to villages and hand kits directly to families.' },
  { step: '05', title: 'Share the report', desc: 'Photos, receipts, and family list shared in our team WhatsApp group.' },
]

export default function WhatWeDo() {
  return (
    <section id="work" className="section-padding section-alt">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-lg mb-3">What We Provide</h2>
          <div className="gold-line mb-5" />
          <p className="text-muted max-w-2xl mx-auto">
            Every kit is the same — carefully packed with items a poor family in rural West Bengal actually needs and uses daily.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden mb-12 h-56 sm:h-72 lg:h-80"
        >
          <Image
            src="/images/ration.webp"
            alt="Volunteers handing food items to families during a ration distribution drive"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-royal/70 to-transparent flex items-center">
            <p className="text-white font-serif text-xl sm:text-2xl font-bold max-w-md px-8">
              Real food, handed directly — with dignity.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-royal p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold-50 rounded-full flex items-center justify-center border border-gold/30">
                <Package className="w-6 h-6 text-gold-dark" />
              </div>
              <h3 className="heading-md">Monthly Ration Kit</h3>
            </div>
            <ul className="grid grid-cols-1 gap-6 ml-[17px]">
              {rationItems.map((item, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-royal-500">
                  <div className="w-5 h-5 rounded-full bg-royal flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-gold" strokeWidth={3} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gold-dark font-semibold">
              Approx. cost per kit: ₹3000 · Funded entirely by our team
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="heading-md mb-2">How a drive works</h3>
            {steps.map((item, i) => (
              <div key={i} className="card-royal p-5 flex gap-4 items-start">
                <span className="text-gold-dark font-bold text-lg flex-shrink-0 font-serif">{item.step}</span>
                <div>
                  <p className="font-semibold text-royal mb-1">{item.title}</p>
                  <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
