'use client'

import { Leaf } from 'lucide-react'

interface LogoProps {
  variant?: 'light' | 'dark'
  showTagline?: boolean
  size?: 'sm' | 'md'
}

export default function Logo({ variant = 'dark', showTagline = true, size = 'md' }: LogoProps) {
  const isLight = variant === 'light'
  const iconSize = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10'
  const leafSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'

  return (
    <div className="flex items-center gap-2.5">
      <div className={`relative ${iconSize} flex-shrink-0`}>
        <div className={`${iconSize} bg-primary-600 rounded-full flex items-center justify-center`}>
          <Leaf className={`${leafSize} text-white`} />
        </div>
        <div
          className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-accent-orange rounded-full border-2 ${
            isLight ? 'border-footer' : 'border-white'
          }`}
        />
      </div>
      <div>
        <p
          className={`font-bold leading-tight ${
            size === 'sm' ? 'text-sm' : 'text-sm lg:text-base'
          } ${isLight ? 'text-white' : 'text-slate-900'}`}
        >
          Village Food Support Foundation
        </p>
        {showTagline && (
          <p className={`text-[10px] lg:text-xs font-medium ${isLight ? 'text-gray-400' : 'text-primary-600'}`}>
            Feed a Family, Change a Life
          </p>
        )}
      </div>
    </div>
  )
}
