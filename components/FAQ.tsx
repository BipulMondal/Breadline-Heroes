'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface FAQItem {
  id: number
  question: string
  answer: string
}

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1)

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: 'How are donations used?',
      answer:
        'Our donations are primarily used for purchasing food supplies (86%), with remaining funds allocated to logistics (5%), operations (3%), and administrative expenses (6%). We maintain complete transparency with regular financial reports.',
    },
    {
      id: 2,
      question: 'How do you select beneficiaries?',
      answer:
        'We identify beneficiary families through community surveys, local government records, and on-ground assessment. Our team ensures that the most vulnerable families receive support first.',
    },
    {
      id: 3,
      question: 'Can I volunteer?',
      answer:
        'Absolutely! We welcome volunteers of all ages and backgrounds. Volunteers can help in food distribution, packing kits, community outreach, and more. Visit our Volunteer section to get started.',
    },
    {
      id: 4,
      question: 'How do I receive receipts?',
      answer:
        'After making a donation, you will automatically receive a tax-deductible receipt via email within 24 hours. We also maintain a donor portal where you can track all your contributions.',
    },
    {
      id: 5,
      question: 'How do I sponsor a village?',
      answer:
        'You can sponsor an entire village by contacting our team directly. Village sponsorship includes all food supplies for families for a specified period. Reach out to us for customized sponsorship packages.',
    },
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
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Find answers to common questions about our programs and initiatives.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full"
              >
                <div className="bg-white dark:bg-slate-800 rounded-lg p-6 text-left shadow-soft hover:shadow-soft-lg transition-all duration-300 border-l-4 border-primary-600 hover:border-accent-orange">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white pr-4">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openId === faq.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-5 h-5 text-primary-600" />
                    </motion.div>
                  </div>
                </div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-slate-50 dark:bg-slate-900 p-6 text-slate-700 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
