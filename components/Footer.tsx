'use client'

import { motion } from 'framer-motion'
import { Leaf, Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-royal border-t border-royal-700">
      <div className="section-padding pb-8">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
          >
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center border border-gold/30">
                  <Leaf className="w-5 h-5 text-gold" />
                </div>
                <span className="font-bold text-white">Village Food Support</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                A volunteer team in West Bengal that pools contributions, buys ration, and delivers food kits
                to poor families in rural villages across the state. Not a charity — neighbours helping neighbours.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Group
              </a>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wide">Quick Links</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About Us', href: '#about' },
                  { label: 'Our Work', href: '#work' },
                  { label: 'Join Us', href: '#join' },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/60 hover:text-gold text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wide">Get Involved</h4>
              <ul className="space-y-2.5">
                {[
                  'Contribute to next drive',
                  'Join a distribution',
                  'Connect a village',
                  'Bring your team',
                ].map((item) => (
                  <li key={item}>
                    <a href="#join" className="text-white/60 hover:text-gold text-sm transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wide">Contact</h4>
              <div className="space-y-3">
                <a href="tel:+919876543210" className="flex items-center gap-3 text-white/60 hover:text-gold text-sm transition-colors">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  +91 98765 43210
                </a>
                <a href="mailto:team@villagefoodsupport.in" className="flex items-center gap-3 text-white/60 hover:text-gold text-sm transition-colors">
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                  team@villagefoodsupport.in
                </a>
                <div className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  Kolkata, West Bengal, India
                </div>
              </div>
            </div>
          </motion.div>

          <div className="h-px bg-white/10 mb-6" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-white/50">
            <p>Made with care for zero hunger · © {year} Village Food Support Team</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-gold transition-colors">Privacy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
