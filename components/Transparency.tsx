'use client'

import { motion } from 'framer-motion'
import { PieChart, TrendingUp, DollarSign, Users } from 'lucide-react'

export default function Transparency() {
  const stats = [
    {
      label: 'Total Donations Received',
      value: '₹12,50,000',
      icon: <DollarSign className="w-8 h-8" />,
      color: 'from-primary-600 to-primary-700',
    },
    {
      label: 'Total Spent on Food',
      value: '₹10,75,000',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'from-accent-orange to-accent-orange-dark',
    },
    {
      label: 'Administrative Expenses',
      value: '₹75,000',
      icon: <PieChart className="w-8 h-8" />,
      color: 'from-rose-500 to-pink-600',
    },
    {
      label: 'Families Helped',
      value: '12,500',
      icon: <Users className="w-8 h-8" />,
      color: 'from-emerald-500 to-teal-600',
    },
  ]

  const chartData = [
    { label: 'Food & Supplies', percentage: 86, color: 'from-primary-600 to-primary-700' },
    { label: 'Administrative', percentage: 6, color: 'from-accent-orange to-accent-orange-dark' },
    { label: 'Logistics', percentage: 5, color: 'from-blue-500 to-cyan-600' },
    { label: 'Operations', percentage: 3, color: 'from-rose-500 to-pink-600' },
  ]

  return (
    <section className="section-padding bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-md text-slate-900 dark:text-white mb-4">
            Financial <span className="gradient-text">Transparency</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We believe in complete transparency. Here's how we use your donations.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-soft hover:shadow-soft-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-2">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-soft"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Fund Allocation
            </h3>

            <div className="space-y-4">
              {chartData.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {item.label}
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full bg-gradient-to-r ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Dashboard Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-soft"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Key Metrics
            </h3>

            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                  Cost Per Family
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold text-primary-600">₹860</p>
                  <p className="text-sm text-slate-500">per month</p>
                </div>
              </div>

              <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                  Efficiency Ratio
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold text-accent-orange">94%</p>
                  <p className="text-sm text-slate-500">funds to programs</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                  Overhead
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold text-rose-500">6%</p>
                  <p className="text-sm text-slate-500">of total budget</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Report Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a href="#" className="button-primary inline-flex">
            View Full Financial Reports
          </a>
        </motion.div>
      </div>
    </section>
  )
}
