import type { AgentPageContent, UsecaseDetailContent, UsecasePageContent } from '../types/content'
import { pricingContent } from './landing-content'

// 核心产品页面的结构化内容；避免在页面组件中硬编码业务文案。
export const agentPageContent: AgentPageContent = {
  hero: {
    title: 'Build, launch and grow with your AI agent team',
    description:
      'Atoms coordinates research, planning, engineering and growth agents around one brief, so you can move from idea to a reviewable product faster.',
    primaryCta: 'Start for free',
  },
  roles: [
    {
      id: 'team-leader',
      name: 'Team Leader',
      role: 'Coordination',
      description: 'Keeps the workflow aligned and hands work to the right specialist.',
      accent: 'from-blue-500/20 to-indigo-500/10',
    },
    {
      id: 'research-agent',
      name: 'Researcher',
      role: 'Discovery',
      description: 'Studies demand and turns broad input into a focused opportunity.',
      accent: 'from-sky-500/20 to-cyan-500/10',
    },
    {
      id: 'architect-agent',
      name: 'Architect',
      role: 'Structure',
      description: 'Maps the product surface, data flow and page hierarchy.',
      accent: 'from-violet-500/20 to-purple-500/10',
    },
    {
      id: 'engineer-agent',
      name: 'Engineer',
      role: 'Implementation',
      description: 'Produces the first working interface and interaction structure.',
      accent: 'from-emerald-500/20 to-teal-500/10',
    },
    {
      id: 'seo-agent',
      name: 'SEO Analyst',
      role: 'Discoverability',
      description: 'Improves clarity, headings and search-aligned structure.',
      accent: 'from-rose-500/20 to-pink-500/10',
    },
    {
      id: 'ads-agent',
      name: 'Ads Agent',
      role: 'Acquisition',
      description: 'Drafts campaign hooks and conversion-focused messaging.',
      accent: 'from-amber-500/20 to-orange-500/10',
    },
  ],
  capabilities: {
    title: 'Everything your AI agents need to build, launch and grow',
    description: 'The team works from shared context instead of disconnected prompts.',
    items: [
      {
        id: 'one-brief',
        title: 'One prompt',
        description: 'Start from a plain-language brief.',
        icon: 'rocket',
      },
      {
        id: 'product-loop',
        title: 'Product loop',
        description: 'Research, design, build and review.',
        icon: 'app-window',
      },
      {
        id: 'launch-tools',
        title: 'Launch tools',
        description: 'Preview, publish and share.',
        icon: 'layout-dashboard',
      },
      {
        id: 'growth',
        title: 'Growth support',
        description: 'SEO, ads and conversion checkpoints.',
        icon: 'circle-dollar-sign',
      },
      {
        id: 'control',
        title: 'Full control',
        description: 'Review and edit before release.',
        icon: 'shield-check',
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        id: 'what-are-agents',
        question: 'What are Atoms AI Agents?',
        answer:
          'They are specialized roles coordinated around a brief to research, plan, build and grow a product.',
      },
      {
        id: 'agent-platform',
        question: 'Is Atoms an AI agent platform?',
        answer: 'Yes. It combines agent roles with a product-building workflow and publishing tools.',
      },
      {
        id: 'difference',
        question: 'How is Atoms different from a normal AI agent builder?',
        answer:
          'It is focused on the full product loop, not only chat responses or isolated code generation.',
      },
      {
        id: 'multi-agent',
        question: 'What is the multi-agent workflow?',
        answer:
          'Agents share context and hand work across research, planning, design, engineering and review.',
      },
      {
        id: 'coding',
        question: 'Do I need coding skills?',
        answer: 'No. You can start with a brief and refine the generated result through structured editing.',
      },
      {
        id: 'export',
        question: 'Can I export my code?',
        answer: 'Export options depend on your plan and project type. This Demo uses a mock workflow.',
      },
    ],
  },
}

export const usecasePageContent: UsecasePageContent = {
  hero: {
    title: 'Build a website, web app, or browser game with AI',
    description:
      'Explore practical starting points and turn a short brief into a working, shareable product.',
    primaryCta: 'Start building',
  },
  cards: [
    {
      id: 'ai-app-builder',
      href: '/usecases/ai-app-builder',
      title: 'AI App Builder',
      description: 'Create a useful web app flow with records, interactions and data.',
      badge: 'App',
      gradient: 'from-blue-500/20 to-indigo-500/10',
    },
    {
      id: 'ai-website-builder',
      href: '/usecases/ai-website-builder',
      title: 'AI Website Builder',
      description: 'Generate a brand-aligned website with pages and conversion paths.',
      badge: 'Website',
      gradient: 'from-emerald-500/20 to-teal-500/10',
    },
    {
      id: 'game-maker-ai',
      href: '/usecases/ai-app-builder',
      title: 'Game Maker AI',
      description: 'Prototype browser-native gameplay and lightweight progression.',
      badge: 'Game',
      gradient: 'from-fuchsia-500/20 to-purple-500/10',
    },
    {
      id: 'ai-presentation-maker',
      href: '/usecases/ai-website-builder',
      title: 'AI Presentation Maker',
      description: 'Turn a topic into a structured narrative and visual slides.',
      badge: 'Presentation',
      gradient: 'from-amber-500/20 to-orange-500/10',
    },
    {
      id: 'ai-video-generator',
      href: '/usecases/ai-website-builder',
      title: 'AI Video Generator',
      description: 'Organize scripts, scenes and media into a visual brief.',
      badge: 'Video',
      gradient: 'from-rose-500/20 to-pink-500/10',
    },
    {
      id: 'ai-page-generator',
      href: '/usecases/ai-app-builder',
      title: 'AI Page Generator',
      description: 'Build focused landing pages for campaigns and product launches.',
      badge: 'Page',
      gradient: 'from-cyan-500/20 to-sky-500/10',
    },
  ],
}

export const usecaseDetails: Record<'ai-app-builder' | 'ai-website-builder', UsecaseDetailContent> = {
  'ai-app-builder': {
    id: 'ai-app-builder',
    title: 'AI App Builder',
    description: 'Build a web app around the work you want to simplify.',
    heroTitle: 'Build a web app around the work you want to simplify',
    heroDescription:
      'Turn a booking process, research workflow or learning idea into a working app with records, interactions and structured data.',
    examples: [
      {
        id: 'mosslight',
        name: 'Mosslight Conservatory',
        summary: 'A plant-care workspace with reminders and records.',
        gradient: 'from-emerald-500/25 to-teal-500/10',
      },
      {
        id: 'range-ritual',
        name: 'Range Ritual',
        summary: 'A training tracker with weekly goals and progress.',
        gradient: 'from-blue-500/25 to-indigo-500/10',
      },
      {
        id: 'clipstack',
        name: 'Clipstack',
        summary: 'A reference library with tags and quick search.',
        gradient: 'from-fuchsia-500/25 to-purple-500/10',
      },
      {
        id: 'field-atlas',
        name: 'Field Atlas',
        summary: 'A learning workspace with lessons and notes.',
        gradient: 'from-amber-500/25 to-orange-500/10',
      },
    ],
    capabilities: [
      {
        id: 'records',
        title: 'Records',
        description: 'Store the data your app needs to continue across visits.',
      },
      { id: 'flows', title: 'Flows', description: 'Guide users through one useful path before expanding.' },
      { id: 'roles', title: 'Roles', description: 'Add permissions and account structure when needed.' },
      {
        id: 'connections',
        title: 'Connections',
        description: 'Connect external tools through supported integrations.',
      },
    ],
    flow: [
      {
        id: 'describe',
        title: 'Describe the task',
        description: 'Explain who uses the app and what should happen.',
      },
      {
        id: 'first-version',
        title: 'Try the first version',
        description: 'Review the generated screens and core interactions.',
      },
      {
        id: 'publish',
        title: 'Publish and learn from use',
        description: 'Share the app and iterate on real feedback.',
      },
    ],
    pricing: pricingContent,
    faq: [
      {
        id: 'kinds',
        question: 'What kinds of apps can I build?',
        answer:
          'Internal tools, trackers, booking flows, lightweight dashboards and other web-first applications.',
      },
      {
        id: 'coding',
        question: 'Can I start without coding experience?',
        answer: 'Yes. Start with a brief and refine the generated structure.',
      },
      {
        id: 'data',
        question: 'Can my app use accounts and saved data?',
        answer: 'Yes, depending on the project and plan. This Demo uses mock persistence.',
      },
      {
        id: 'native',
        question: 'Is this for web apps or native mobile apps?',
        answer: 'Atoms focuses on browser-first web apps and responsive interfaces.',
      },
    ],
  },
  'ai-website-builder': {
    id: 'ai-website-builder',
    title: 'AI Website Builder',
    description: 'Build a website around your brand and your customers.',
    heroTitle: 'Build a website around your brand and your customers',
    heroDescription:
      'Generate a structured website from your brand brief, then refine content, layout and conversion paths before publishing.',
    examples: [
      {
        id: 'pulp-club',
        name: 'Pulp Club',
        summary: 'A membership site with clear onboarding.',
        gradient: 'from-blue-500/25 to-indigo-500/10',
      },
      {
        id: 'rook-resin',
        name: 'Rook & Resin',
        summary: 'A product-focused commerce layout.',
        gradient: 'from-emerald-500/25 to-teal-500/10',
      },
      {
        id: 'photography',
        name: 'M. Vöss Photography',
        summary: 'A portfolio with strong image hierarchy.',
        gradient: 'from-fuchsia-500/25 to-purple-500/10',
      },
      {
        id: 'nightjar',
        name: 'Nightjar Works',
        summary: 'A service site with booking and proof sections.',
        gradient: 'from-amber-500/25 to-orange-500/10',
      },
    ],
    capabilities: [
      {
        id: 'branding',
        title: 'Branding',
        description: 'Apply your voice, visual tone and content structure.',
      },
      { id: 'pages', title: 'Pages', description: 'Build focused pages for products, services and stories.' },
      { id: 'forms', title: 'Forms', description: 'Add contact, booking or lead-capture flows.' },
      {
        id: 'responsive',
        title: 'Responsive',
        description: 'Keep the site usable across desktop and mobile.',
      },
    ],
    flow: [
      {
        id: 'brief',
        title: 'Share your brief',
        description: 'Describe the audience, offer and desired action.',
      },
      {
        id: 'refine',
        title: 'Refine the structure',
        description: 'Adjust pages, copy and visual hierarchy.',
      },
      {
        id: 'publish',
        title: 'Publish and update',
        description: 'Share the site and iterate after feedback.',
      },
    ],
    pricing: pricingContent,
    faq: [
      {
        id: 'coding',
        question: 'Can I build a website without coding?',
        answer: 'Yes. Start with a brief and refine the generated result.',
      },
      {
        id: 'branding',
        question: 'Can I use my own branding and content?',
        answer: 'Yes. You can provide copy, imagery and brand guidance.',
      },
      {
        id: 'pages',
        question: 'Can I build a website with multiple pages?',
        answer: 'Yes. Structure the site around products, services and content.',
      },
      {
        id: 'forms',
        question: 'Can I add forms, accounts, or payments?',
        answer: 'Atoms supports common flows depending on project type and plan.',
      },
    ],
  },
}
