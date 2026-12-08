import type { ReactNode } from 'react'

type SurfaceCardProps = {
  children: ReactNode
  className?: string
}

function SurfaceCard({ children, className = '' }: SurfaceCardProps) {
  return (
    <div
      className={`rounded-card border border-white/10 bg-white/[0.035] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.06] md:p-6 ${className}`}
    >
      {children}
    </div>
  )
}

export default SurfaceCard
