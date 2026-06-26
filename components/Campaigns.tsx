'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Users, Heart, AlertCircle } from 'lucide-react'

interface Campaign {
  id: number
  title: string
  description: string
  icon: React.ReactNode
  goal: number
  raised: number
  color: string
}

export default function Campaigns() {
  const campaigns: Campaign[] = [
    {
      id: 1,
      title: 'Monthly Family Food Kit',
      description: 'Provides ration for a family for one month.',
      icon: <Users className="w-8 h-8" />,
      goal: 50000,
      raised: 35000,
      color: 'from-primary-600 to-primary-700',
    },
    {
      id: 2,
      title: 'Senior Citizen Support',
      description: 'Food assistance for elderly villagers.',
      icon: <Heart className="w-8 h-8" />,
      goal: 75000,
      raised: 58000,
      color: 'from-accent-orange to-accent-orange-dark',
    },
    {
      id: 3,
      title: 'Emergency Food Relief',
      description: 'Disaster and flood affected villages.',
      icon: <AlertCircle className="w-8 h-8" />,
      goal: 100000,
      raised: 82000,
      color: 'from-rose-500 to-pink-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="section-padding bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-md text-slate-900 dark:text-white mb-4">
            Current <span className="gradient-text">Campaigns</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Support our ongoing initiatives to help more families in need.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {campaigns.map((campaign) => {
            const percentage = (campaign.raised / campaign.goal) * 100

            return (
              <motion.div
                key={campaign.id}
                variants={itemVariants}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft hover:shadow-soft-xl transition-all duration-300 group"
              >
                {/* Icon Header */}
                <div className={`w-12 h-12 bg-gradient-to-br ${campaign.color} rounded-lg flex items-center justify-center text-white mb-4`}>
                  {campaign.icon}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {campaign.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                  {campaign.description}
                </p>

                {/* Progress Bar */}
                <div className="space-y-3 mb-6">
                  <div className="bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className={`h-full bg-gradient-to-r ${campaign.color}`}
                    />
                  </div>

                  {/* Progress Stats */}
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      ₹{campaign.raised.toLocaleString()}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">
                      Goal: ₹{campaign.goal.toLocaleString()}
                    </span>
                  </div>

                  {/* Percentage */}
                  <div className="text-right text-sm font-bold text-primary-600">
                    {percentage.toFixed(0)}% funded
                  </div>
                </div>

                {/* Donate Button */}
                <button className="w-full button-primary group flex items-center justify-center">
                  <span>₹{campaign.goal === 50000 ? '500' : campaign.goal === 75000 ? '1000' : '1500'} Donate</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
