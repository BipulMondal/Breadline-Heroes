'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const stories = [
  {
    id: 1,
    name: 'Sunita Devi',
    village: 'Baruipur Gram, South 24 Parganas',
    image: 'https://images.unsplash.com/photo-1493514789560-586cb221443d?w=600&h=400&fit=crop',
    quote:
      'Before VFSF came to our village, my children often went to bed hungry. Now we receive food kits every month. My children are healthier and can focus on their studies.',
  },
  {
    id: 2,
    name: 'Ram Prasad',
    village: 'Krishnanagar Para, Nadia',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop',
    quote:
      'I lost my job during the pandemic and had no way to feed my family. The food support from this foundation saved us. We are forever grateful for their kindness.',
  },
  {
    id: 3,
    name: 'Geeta Kumari',
    village: 'Berhampore Tola, Murshidabad',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&h=400&fit=crop',
    quote:
      'As a widow with three children, life was very difficult. The monthly ration kit gives us hope and dignity. My children no longer worry about where the next meal will come from.',
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="stories" className="section-padding bg-surface-light">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="heading-md text-slate-900 mb-2">
            Stories of <span className="text-primary-600">Change</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">Real families. Real stories. Real impact.</p>
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-card border border-slate-100"
            >
              <div className="relative h-44 lg:h-48">
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-sm text-slate-600 italic leading-relaxed mb-4 line-clamp-4">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <p className="font-bold text-slate-900 text-sm">{story.name}</p>
                <p className="text-xs text-primary-600 mt-0.5">{story.village}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl overflow-hidden shadow-card border border-slate-100"
          >
            <div className="relative h-48">
              <Image
                src={stories[activeIndex].image}
                alt={stories[activeIndex].name}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-600 italic leading-relaxed mb-4">
                &ldquo;{stories[activeIndex].quote}&rdquo;
              </p>
              <p className="font-bold text-slate-900 text-sm">{stories[activeIndex].name}</p>
              <p className="text-xs text-primary-600 mt-0.5">{stories[activeIndex].village}</p>
            </div>
          </motion.div>
        </div>

        {/* Carousel dots */}
        <div className="flex justify-center gap-2 mt-6 md:mt-8">
          {stories.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to story ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-7 bg-primary-600' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
