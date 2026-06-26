import { ReactNode } from 'react'

interface SceneProps {
  className?: string
}

export function VillageScene({ className = '' }: SceneProps) {
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#EEF1F7" />
      <circle cx="320" cy="60" r="40" fill="#C9A227" opacity="0.2" />
      <path d="M0 200 Q100 170 200 190 T400 180 L400 300 L0 300Z" fill="#D5DCE9" />
      <path d="M0 220 Q150 200 300 215 L400 210 L400 300 L0 300Z" fill="#EEF1F7" />
      <rect x="60" y="130" width="70" height="55" fill="#C9A227" opacity="0.4" />
      <polygon points="45,130 95,95 145,130" fill="#1B2A4A" opacity="0.6" />
      <rect x="250" y="140" width="60" height="45" fill="#C9A227" opacity="0.35" />
      <polygon points="235,140 280,110 325,140" fill="#1B2A4A" opacity="0.5" />
      <circle cx="180" cy="210" r="18" fill="#D4A574" />
      <rect x="168" y="228" width="24" height="35" rx="4" fill="#1B2A4A" opacity="0.8" />
      <circle cx="220" cy="205" r="14" fill="#D4A574" />
      <rect x="212" y="219" width="16" height="28" rx="3" fill="#C9A227" opacity="0.8" />
      <rect x="155" y="245" width="90" height="12" rx="4" fill="#C9A227" opacity="0.4" />
      <text x="200" y="285" textAnchor="middle" fill="#1B2A4A" opacity="0.4" fontSize="10" fontFamily="sans-serif">
        Village
      </text>
    </svg>
  )
}

export function TeamScene({ className = '' }: SceneProps) {
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#F8F9FC" />
      <circle cx="200" cy="280" r="120" fill="#EEF1F7" />
      {[80, 160, 240, 320].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={140 + (i % 2) * 10} r={22} fill="#D4A574" />
          <rect
            x={x - 18}
            y={162 + (i % 2) * 10}
            width={36}
            height={50}
            rx={6}
            fill={i % 2 === 0 ? '#1B2A4A' : '#3D4F73'}
          />
        </g>
      ))}
      <rect x="120" y="220" width="160" height="40" rx="8" fill="#C9A227" opacity="0.35" />
      <text x="200" y="245" textAnchor="middle" fill="#1B2A4A" fontSize="11" fontFamily="sans-serif" opacity="0.6">
        Ration Kits
      </text>
    </svg>
  )
}

export function CircleIcon({
  children,
  color = '#1B2A4A',
}: {
  children: ReactNode
  color?: string
}) {
  return (
    <div
      className="circle-frame w-full max-w-[160px] mx-auto flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, ${color}, #EEF1F7)` }}
    >
      <div className="text-royal scale-125">{children}</div>
    </div>
  )
}
