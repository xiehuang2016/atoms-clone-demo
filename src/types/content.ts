// 官网内容模型：页面组件只消费这些结构化数据，不直接硬编码业务文案。
export type ShowcaseItem = {
  id: string
  title: string
  description: string
  badge: string
  gradient: string
}

export type TrustMetric = {
  id: string
  label: string
  value: string
  description: string
}

export type TrustStory = {
  id: string
  title: string
  description: string
  source: string
}

export type TrustPaper = {
  id: string
  title: string
  conference: string
}

export type AgentRole = {
  id: string
  name: string
  role: string
  description: string
  accent: string
}

export type CapabilityItem = {
  id: string
  title: string
  description: string
  icon: 'rocket' | 'app-window' | 'layout-dashboard' | 'circle-dollar-sign' | 'shield-check'
}

export type PlatformArea = {
  id: string
  title: string
  description: string
  bullets: string[]
}

export type SuccessStory = {
  id: string
  title: string
  category: string
  description: string
  gradient: string
  author: string
  location: string
  quote: string
}

export type PricingPlan = {
  id: string
  name: string
  monthlyPrice: number | null
  yearlyPrice: number | null
  description: string
  credits?: string
  features: string[]
  cta: string
  highlighted?: boolean
  badge?: string
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type LandingContent = {
  hero: {
    title: string
    description: string
    primaryCta: string
    secondaryCta: string
    highlights: string[]
  }
  showcase: {
    title: string
    description: string
    items: ShowcaseItem[]
  }
  trust: {
    title: string
    description: string
    globalReach: TrustMetric
    community: {
      value: string
      title: string
      description: string
    }
    github: TrustMetric
    story: TrustStory
    papers: {
      value: string
      title: string
      items: TrustPaper[]
    }
    recognition: {
      label: string
      title: string
      description: string
    }
    trustedCompanies: string[]
  }
  agentTeam: {
    title: string
    description: string
    roles: AgentRole[]
  }
  capabilities: {
    title: string
    description: string
    items: CapabilityItem[]
  }
  platform: {
    title: string
    description: string
    areas: PlatformArea[]
  }
  successStories: {
    title: string
    description: string
    cta: string
    items: SuccessStory[]
  }
  pricing: {
    title: string
    description: string
    plans: PricingPlan[]
  }
  faq: {
    title: string
    description: string
    items: FaqItem[]
  }
  cta: {
    title: string
    description: string
    primaryCta: string
  }
}

export type AgentPageContent = {
  hero: {
    title: string
    description: string
    primaryCta: string
  }
  roles: AgentRole[]
  capabilities: {
    title: string
    description: string
    items: CapabilityItem[]
  }
  faq: {
    title: string
    items: FaqItem[]
  }
}

export type UsecaseCard = {
  id: string
  href: string
  title: string
  description: string
  badge: string
  gradient: string
}

export type UsecasePageContent = {
  hero: {
    title: string
    description: string
    primaryCta: string
  }
  cards: UsecaseCard[]
}

export type UsecaseDetailContent = {
  id: 'ai-app-builder' | 'ai-website-builder'
  title: string
  description: string
  heroTitle: string
  heroDescription: string
  examples: Array<{ id: string; name: string; summary: string; gradient: string }>
  capabilities: Array<{ id: string; title: string; description: string }>
  flow: Array<{ id: string; title: string; description: string }>
  pricing: LandingContent['pricing']
  faq: FaqItem[]
}
