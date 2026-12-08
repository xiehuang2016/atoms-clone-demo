import type { ReactNode } from 'react'

type SectionHeadingProps = {
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

// 区块标题：保持各页面标题层级的统一节奏。
function SectionHeading({ title, description, align = 'left', className = '' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`${alignment} ${className}`}>
      <h2 className="text-3xl font-medium leading-tight text-text-primary md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 max-w-3xl text-base leading-7 text-text-muted md:text-lg md:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SectionHeading
export type { SectionHeadingProps }
export type { ReactNode }
