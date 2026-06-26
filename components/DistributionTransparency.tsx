'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { DollarSign, PieChart, Users, FileText } from 'lucide-react'

const distributionImages = [
  'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1493514789560-586cb221443d?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1532629345422-7515f3d9bb06?w=400&h=300&fit=crop',
]

const transparencyCards = [
  {
    icon: DollarSign,
    label: 'Total Donations Received',
    value: '₹12.5 Lakhs',
    iconColor: 'text-primary-600',
    iconBg: 'bg-green-50',
  },
  {
    icon: PieChart,
    label: 'Directly Used for Food',
    value: '92%',
    iconColor: 'text-accent-orange',
    iconBg: 'bg-orange-50',
  },
  {
    icon: Users,
    label: 'Families Helped',
    value: '12,500+',
    iconColor: 'text-primary-600',
    iconBg: 'bg-green-50',
  },
  {
    icon: FileText,
    label: 'Annual Report',
    value: 'View Full Report →',
    iconColor: 'text-accent-orange',
    iconBg: 'bg-orange-50',
    isLink: true,
  },
]

export default function DistributionTransparency() {
  return (
    <section className="section-padding bg-surface-light">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="heading-sm text-slate-900">
                Recent <span className="text-primary-600">Distributions</span>
              </h2>
              <a href="#" className="text-sm font-semibold text-primary-600 hover:text-primary-700">
                View All →
              </a>
            </div>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {distributionImages.map((src, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-xl overflow-hidden shadow-soft group"
                >
                  <Image
                    src={src}
                    alt={`Food distribution ${index + 1}`}
                    fill
                    sizes="(max-width: 1024px) 33vw, 16vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-sm text-slate-900 mb-5">
              Transparency You Can <span className="text-primary-600">Trust</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {transparencyCards.map((card, index) => {
                const Icon = card.icon
                const inner = (
                  <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-soft hover:shadow-card transition-shadow h-full">
                    <div className={`w-10 h-10 ${card.iconBg} rounded-lg flex items-center justify-center mb-3`}>
                      <Icon className={`w-5 h-5 ${card.iconColor}`} />
                    </div>
                    <p className="text-xs text-slate-500 font-medium mb-1">{card.label}</p>
                    <p
                      className={`text-lg font-bold ${
                        card.isLink ? 'text-accent-orange' : 'text-slate-900'
                      }`}
                    >
                      {card.value}
                    </p>
                  </div>
                )

                return card.isLink ? (
                  <a key={index} href="#" className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={index}>{inner}</div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
