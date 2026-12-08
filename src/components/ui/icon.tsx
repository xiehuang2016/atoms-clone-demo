import { AppWindow, CircleDollarSign, LayoutDashboard, Rocket, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CapabilityItem } from '../../types/content'

const iconMap: Record<CapabilityItem['icon'], LucideIcon> = {
  rocket: Rocket,
  'app-window': AppWindow,
  'layout-dashboard': LayoutDashboard,
  'circle-dollar-sign': CircleDollarSign,
  'shield-check': ShieldCheck,
}

type FeatureIconProps = {
  icon: CapabilityItem['icon']
  className?: string
}

// 能力图标映射：避免在调用方直接依赖具体 lucide 组件。
function FeatureIcon({ icon, className = 'size-5' }: FeatureIconProps) {
  const IconComponent = iconMap[icon]
  return <IconComponent className={className} aria-hidden="true" />
}

export default FeatureIcon
