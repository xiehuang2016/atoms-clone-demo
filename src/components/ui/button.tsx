import type { MouseEventHandler, ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = {
  children: ReactNode
  className?: string
  disabled?: boolean
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  size?: ButtonSize
  to?: string
  type?: 'button' | 'submit' | 'reset'
  variant?: ButtonVariant
  ariaLabel?: string
}

const baseClasses =
  'inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  secondary: 'bg-white/12 text-white hover:bg-white/18',
  ghost: 'bg-transparent text-white hover:bg-white/10',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

// 统一按钮样式，同时支持路由跳转、外部链接和普通按钮。
function Button({
  children,
  className = '',
  disabled = false,
  href,
  onClick,
  size = 'md',
  to,
  type = 'button',
  variant = 'primary',
  ariaLabel,
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'pointer-events-none opacity-50' : ''} ${className}`
  const accessibleProps = { className: classes, 'aria-label': ariaLabel, onClick }

  if (to)
    return (
      <Link {...accessibleProps} to={to} onClick={onClick as MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </Link>
    )
  if (href)
    return (
      <a {...accessibleProps} href={href} onClick={onClick as MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </a>
    )

  return (
    <button
      {...accessibleProps}
      type={type}
      onClick={onClick as MouseEventHandler<HTMLButtonElement>}
      disabled={disabled}
      aria-disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button
