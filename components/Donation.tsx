'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Heart, Check } from 'lucide-react'

export default function Donation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    amount: '500',
    customAmount: '',
    paymentMethod: 'upi',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const quickAmounts = [500, 1000, 2000, 5000]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleQuickAmount = (amount: number) => {
    setFormData((prev) => ({
      ...prev,
      amount: amount.toString(),
      customAmount: '',
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        amount: '500',
        customAmount: '',
        paymentMethod: 'upi',
      })
      setIsSubmitted(false)
    }, 3000)
  }

  const finalAmount = formData.customAmount || formData.amount

  return (
    <section id="donate" className="section-padding bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-md text-slate-900 dark:text-white mb-4">
            Make a <span className="gradient-text">Donation</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Your generous donation helps us provide essential food supplies to families in need.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-soft-lg"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white mx-auto mb-4"
                >
                  <Check className="w-8 h-8" />
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Thank You!
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Your donation of ₹{finalAmount} has been received. We'll send you a confirmation email shortly.
                </p>
              </motion.div>
            ) : (
              <>
                {/* Personal Information */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>
                </div>

                {/* Donation Amount */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Donation Amount
                  </label>

                  {/* Quick Amounts */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    {quickAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => handleQuickAmount(amount)}
                        className={`py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                          formData.amount === amount.toString() && !formData.customAmount
                            ? 'bg-primary-600 text-white shadow-soft-lg'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600'
                        }`}
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <label className="block text-xs text-slate-600 dark:text-slate-400 mb-2">
                      Custom Amount
                    </label>
                    <div className="flex gap-2">
                      <span className="flex items-center px-4 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg font-semibold">
                        ₹
                      </span>
                      <input
                        type="number"
                        name="customAmount"
                        value={formData.customAmount}
                        onChange={handleChange}
                        className="flex-1 px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
                        placeholder="Enter custom amount"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Payment Method
                  </label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600"
                  >
                    <option value="upi">UPI Transfer</option>
                    <option value="razorpay">Razorpay</option>
                    <option value="bank">Bank Transfer</option>
                  </select>
                </div>

                {/* Donate Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full button-primary group justify-center text-lg py-4"
                >
                  <Heart className="w-5 h-5 mr-2 group-hover:fill-white" />
                  Donate ₹{finalAmount}
                </motion.button>

                {/* Security Info */}
                <p className="text-center text-xs text-slate-600 dark:text-slate-400 mt-4">
                  🔒 Your payment is secure and encrypted
                </p>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
