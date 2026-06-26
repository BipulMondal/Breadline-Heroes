'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

interface Story {
  id: number
  name: string
  village: string
  story: string
  image: string
  impact: string
}

export default function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const stories: Story[] = [
    {
      id: 1,
      name: 'Raj Kumar Family',
      village: 'Village Sumerpur',
      story: 'Thanks to the food support program, our family received monthly ration support during difficult times. Our children are now healthier and attending school regularly.',
      image: 'https://images.unsplash.com/photo-1516451733246-7bc60e8b3ba7?w=500&h=300&fit=crop',
      impact: 'Family health improved by 85%',
    },
    {
      id: 2,
      name: 'Priya Singh',
      village: 'Village Chandpur',
      story: 'The nutritious food kits helped my children grow stronger. I am grateful for the volunteers who visit regularly and ensure our family\'s wellbeing.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop',
      impact: 'Children nutrition level increased',
    },
    {
      id: 3,
      name: 'Meera Devi',
      village: 'Village Harpur',
      story: 'As a widow with three children, I struggled to provide food. The foundation\'s support gave us hope and dignity. We no longer go hungry.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=300&fit=crop',
      impact: 'Family lifted out of extreme poverty',
    },
    {
      id: 4,
      name: 'Ramesh Patel',
      village: 'Village Fatehpur',
      story: 'The emergency food relief during floods saved our lives. We will forever be grateful for the quick response and continuous support from the foundation.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=300&fit=crop',
      impact: 'Family recovered from disaster',
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length)
  }

  return (
    <section id="stories" className="section-padding bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-md text-slate-900 dark:text-white mb-4">
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Real stories of transformation and hope from families we've supported.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Stories Grid */}
          <div className="relative h-[400px] lg:h-[300px]">
            {stories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: index === currentIndex ? 1 : 0,
                  x: index === currentIndex ? 0 : 100,
                }}
                transition={{ duration: 0.5 }}
                className={`absolute inset-0 ${index === currentIndex ? 'visible' : 'invisible'}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                  {/* Image */}
                  <div className="relative h-full rounded-xl overflow-hidden shadow-soft-lg">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center">
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-accent-orange fill-accent-orange" />
                      ))}
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {story.name}
                    </h3>
                    <p className="text-sm text-primary-600 font-semibold mb-4">
                      📍 {story.village}
                    </p>

                    <p className="text-lg text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                      "{story.story}"
                    </p>

                    <div className="bg-primary-50 dark:bg-slate-800 rounded-lg p-3 inline-block">
                      <p className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                        ✨ {story.impact}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-all duration-300 hover:shadow-soft-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {stories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-primary-600'
                      : 'w-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-all duration-300 hover:shadow-soft-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Counter */}
          <div className="text-center mt-6">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Story {currentIndex + 1} of {stories.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
