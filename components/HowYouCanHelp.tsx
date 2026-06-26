'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { HandHeart, Truck, Users, MapPin, Heart, ArrowRight } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/919876543210'

const ways = [
  {
    icon: <HandHeart className="w-6 h-6" strokeWidth={1.75} />,
    title: 'Contribute to the Next Drive',
    desc: 'Your monthly support helps us plan better and reach more families. Small contributions bring a big change.',
  },
  {
    icon: <Truck className="w-6 h-6" strokeWidth={1.75} />,
    title: 'Join a Distribution Drive',
    desc: 'Come with us to a village in West Bengal. Help pack kits, load the tempo, and distribute ration bags to families in need.',
  },
  {
    icon: <Users className="w-6 h-6" strokeWidth={1.75} />,
    title: 'Bring a Friend or Colleague',
    desc: 'The more people join hands, the greater the impact. Bring your friends, office groups, or classmates.',
  },
  {
    icon: (
      <span className="relative inline-flex">
        <MapPin className="w-6 h-6" strokeWidth={1.75} />
        <Heart className="w-2.5 h-2.5 absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 fill-gold text-gold" />
      </span>
    ),
    title: 'Connect Us to a Village',
    desc: 'Know a village or a para in West Bengal where families are struggling? Tell us. We will verify and reach out to help them.',
  },
]

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.883 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function HandHeartsArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M38 72C28 62 22 52 22 42C22 32 30 26 38 26C42 26 46 28 48 32C50 28 54 26 58 26C66 26 74 32 74 42C74 58 48 78 48 78C48 78 46 76 38 72Z"
        stroke="#1B2A4A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M48 78V88" stroke="#1B2A4A" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 88H56" stroke="#1B2A4A" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M58 18C56 14 52 12 50 12C46 12 42 16 42 20C42 16 38 12 34 12C30 12 26 16 26 20C26 28 42 36 42 36C42 36 58 28 58 20C58 19 58 18.5 58 18Z"
        stroke="#1B2A4A"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M78 28C76.5 25 74 24 72.5 24C70 24 68 26 68 28.5C68 26 66 24 63.5 24C61 24 58.5 26 58.5 28.5C58.5 34 68.5 40 68.5 40C68.5 40 78.5 34 78.5 28.5C78.5 28.2 78.3 28 78 28Z"
        stroke="#1B2A4A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M34 8C32.5 5.5 30.5 4.5 29 4.5C27 4.5 25 6 25 8C25 6 23 4.5 21 4.5C19 4.5 17 6 17 8C17 12.5 25 17 25 17C25 17 34 12.5 34 8Z"
        stroke="#1B2A4A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function HowYouCanHelp() {
  return (
    <section id="join" className="section-padding bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch mb-8 lg:mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-0 lg:h-full rounded-3xl overflow-hidden"
          >
            <Image
              src="/images/help-and-support.png"
              alt="A Village Food Support volunteer handing ration supplies to a family"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
            {ways.map((way, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="card-royal p-6 sm:p-7 flex flex-col items-center text-center h-full"
              >
                <div className="w-14 h-14 rounded-full bg-royal flex items-center justify-center text-gold mb-4 flex-shrink-0">
                  {way.icon}
                </div>
                <h3 className="font-bold text-royal text-sm sm:text-[15px] leading-snug mb-2.5">
                  {way.title}
                </h3>
                <div className="w-8 h-0.5 bg-gold mb-3" />
                <p className="text-muted text-sm leading-relaxed flex-1 mb-5">{way.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Learn more about ${way.title}`}
                  className="w-9 h-9 rounded-full bg-royal flex items-center justify-center text-white hover:bg-royal-700 transition-colors flex-shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-[#F0F4F0] border border-royal-100 px-6 py-8 sm:px-8 sm:py-9 lg:px-10"
        >
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
            <div className="flex-shrink-0 text-[#25D366]">
              <WhatsAppIcon className="w-14 h-14 sm:w-16 sm:h-16" />
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h3 className="font-bold text-royal text-lg sm:text-xl mb-1.5">
                Join Our Next Monthly Drive on WhatsApp
              </h3>
              <p className="text-muted text-sm sm:text-base">
                Be the reason a family gets to eat today.
              </p>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 bg-royal text-white font-semibold rounded-xl hover:bg-royal-700 transition-colors text-sm sm:text-base whitespace-nowrap shadow-card"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Join Our WhatsApp Group
              </a>
              <HandHeartsArt className="hidden sm:block w-20 h-16 lg:w-24 lg:h-20 opacity-80" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
