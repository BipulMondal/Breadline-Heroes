'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { Check, Heart, Lock } from 'lucide-react'

const rationItems = [
  'Rice 5 kg',
  'Wheat Flour 5 kg',
  'Potatoes 2 kg',
  'Pulses 1 kg',
  'Edible Oil 1 L',
  'Sugar 1 kg',
  'Salt 500 g',
  'Biscuits 200 g',
  'Baby Food 400 g',
  'Milk Powder 500 g',
  'Hygiene Essentials',
]

const donationTiers = [
  { amount: 500, label: '₹500', duration: '1 Month Food Support' },
  { amount: 1000, label: '₹1,000', duration: '2 Months Food Support' },
  { amount: 2000, label: '₹2,000', duration: '4 Months Food Support' },
]

export default function RationItems() {
  const [selectedTier, setSelectedTier] = useState(500)

  return (
    <section id="programs" className="section-padding bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left: checklist + image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="heading-sm text-slate-900 mb-2">
                What Your <span className="text-primary-600">Donation</span> Provides
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Every food kit is carefully packed with essential items to nourish an entire family for a month.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 items-center">
              <ul className="space-y-2.5">
                {rationItems.map((item, index) => (
                  <li key={index} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-slate-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-card bg-surface-light">
                <Image
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&h=600&fit=crop"
                  alt="Burlap food kit bag with groceries"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 rounded-xl px-3 py-2.5 text-center shadow-soft">
                  <p className="text-[10px] font-semibold text-primary-600 uppercase tracking-wide">
                    Village Food Support Foundation
                  </p>
                  <p className="text-sm font-bold text-slate-900">Monthly Food Kit</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: donation card */}
          <motion.div
            id="donate"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-6 lg:p-7 shadow-card border border-slate-100 lg:sticky lg:top-24"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-1">Choose Your Impact</h3>
            <p className="text-sm text-slate-500 mb-6">Select an amount to support a family</p>

            <div className="space-y-3 mb-6">
              {donationTiers.map((tier) => (
                <button
                  key={tier.amount}
                  type="button"
                  onClick={() => setSelectedTier(tier.amount)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedTier === tier.amount
                      ? 'border-primary-600 bg-primary-50/60'
                      : 'border-slate-200 hover:border-primary-300 bg-white'
                  }`}
                >
                  <div>
                    <p className="text-xl font-bold text-slate-900">{tier.label}</p>
                    <p className="text-sm text-slate-500 mt-0.5">{tier.duration}</p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selectedTier === tier.amount
                        ? 'border-primary-600 bg-primary-600'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selectedTier === tier.amount && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <a href="#donate" className="button-primary w-full justify-center text-base py-3.5 rounded-md">
              <Heart className="w-5 h-5 fill-white" />
              Donate Now
            </a>

            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-500">
              <Lock className="w-3.5 h-3.5 text-primary-600" />
              <span>100% Secure Donation</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
