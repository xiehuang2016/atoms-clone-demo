import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
}

// 统一页面容器宽度，便于跨模块保持布局节奏。
function Container({ children, className = '' }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-[1306px] px-4 md:px-16 ${className}`}>{children}</div>
}

export default Container
