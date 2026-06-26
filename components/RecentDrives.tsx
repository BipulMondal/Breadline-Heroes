'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Calendar, Users } from 'lucide-react'

const driveImages = [
  { src: '/images/distribution.jpg', alt: 'Ration distribution in a village' },
  { src: '/images/volunteer-drive.png', alt: 'Volunteer handing food packets to a family' },
  { src: '/images/family-kit.jpg', alt: 'Family receiving their monthly ration kit' },
]

const drives = [
  { village: 'Baruipur Gram', date: 'Jan 2025', families: 120, district: 'South 24 Parganas' },
  { village: 'Krishnanagar Para', date: 'Dec 2024', families: 95, district: 'Nadia' },
  { village: 'Berhampore Tola', date: 'Nov 2024', families: 110, district: 'Murshidabad' },
  { village: 'Sonarpur Basti', date: 'Oct 2024', families: 85, district: 'South 24 Parganas' },
  { village: 'Canning Village', date: 'Sep 2024', families: 40, district: 'South 24 Parganas' },
  { village: 'Diamond Harbour Block', date: 'Aug 2024', families: 130, district: 'South 24 Parganas' },
]

export default function RecentDrives() {
  return (
    <section className="section-padding section-alt">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="heading-lg mb-3">Recent Drives</h2>
          <div className="gold-line mb-5 !mx-0" />
          <p className="text-muted">Monthly ration distributions across West Bengal — by our team, for our people.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {drives.map((drive, index) => {
            const photo = driveImages[index % driveImages.length]
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="card-royal overflow-hidden hover:shadow-card-lg transition-shadow"
              >
                <div className="relative h-40">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal/80 via-royal/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <p className="text-white font-serif font-bold text-lg">{drive.district}</p>
                    <p className="text-white/80 text-xs">West Bengal, India</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-royal mb-3">{drive.village}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-gold-dark" />
                      {drive.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-gold-dark" />
                      {drive.families} families
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
