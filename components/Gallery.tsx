'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface GalleryImage {
  id: number
  title: string
  image: string
  category: string
}

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const images: GalleryImage[] = [
    {
      id: 1,
      title: 'Food Distribution',
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop',
      category: 'Distribution',
    },
    {
      id: 2,
      title: 'Volunteers Packing',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      category: 'Packing',
    },
    {
      id: 3,
      title: 'Village Outreach',
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop',
      category: 'Outreach',
    },
    {
      id: 4,
      title: 'Children Support',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop',
      category: 'Children',
    },
    {
      id: 5,
      title: 'Community Events',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      category: 'Events',
    },
    {
      id: 6,
      title: 'Team Volunteer',
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop',
      category: 'Volunteers',
    },
    {
      id: 7,
      title: 'Ration Kits',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
      category: 'Kits',
    },
    {
      id: 8,
      title: 'Happy Families',
      image: 'https://images.unsplash.com/photo-1493514789560-586cb221443d?w=800&h=600&fit=crop',
      category: 'Impact',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (selectedImage === null) return

    const imageIds = images.map((img) => img.id)
    const currentIdx = imageIds.indexOf(selectedImage)
    const newIdx =
      direction === 'next'
        ? (currentIdx + 1) % imageIds.length
        : (currentIdx - 1 + imageIds.length) % imageIds.length

    setSelectedImage(imageIds[newIdx])
  }

  return (
    <section className="section-padding bg-white dark:bg-slate-950">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-md text-slate-900 dark:text-white mb-4">
            Our <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Visual stories of our work and the impact we create in communities.
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-max"
        >
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className={`relative group cursor-pointer overflow-hidden rounded-lg shadow-soft hover:shadow-soft-xl transition-all duration-300 ${
                [3, 4].includes(index) ? 'lg:col-span-2' : ''
              } ${[1, 2].includes(index) ? 'lg:row-span-2' : ''}`}
              onClick={() => setSelectedImage(image.id)}
            >
              {/* Image */}
              <div className="relative w-full h-64 sm:h-72 lg:h-80">
                <Image
                  src={image.image}
                  alt={image.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-300 flex items-end p-4">
                <div className="text-white">
                  <p className="text-xs font-semibold text-accent-orange mb-1">
                    {image.category}
                  </p>
                  <h3 className="text-lg font-bold">{image.title}</h3>
                </div>
              </div>

              {/* Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* Image */}
            <div className="relative h-96 md:h-screen max-h-96 md:max-h-screen">
              <Image
                src={images.find((img) => img.id === selectedImage)?.image || ''}
                alt="Gallery view"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Navigation */}
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:-translate-x-20 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-20 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-4 text-white text-sm">
              {images.findIndex((img) => img.id === selectedImage) + 1} / {images.length}
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}
