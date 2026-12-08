import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  className?: string
}

function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
