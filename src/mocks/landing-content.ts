import type { LandingContent } from '../types/content'

export const pricingContent: LandingContent['pricing'] = {
  title: 'Pricing',
  description: 'Choose the capacity that matches how often you build and launch.',
  plans: [
    {
      id: 'free',
      name: 'Free',
      monthlyPrice: 0,
      yearlyPrice: 0,
      credits: '15 credits / month',
      description: 'Try the complete product-building workflow.',
      features: [
        'All core AI agents',
        'Web and app projects',
        'Preview and local export',
        'Community support',
        'Standard build queue',
        'Project history',
        'Responsive output',
      ],
      cta: 'Get Started',
    },
    {
      id: 'pro',
      name: 'Pro',
      monthlyPrice: 20,
      yearlyPrice: 10,
      credits: '150 credits / month',
      description: 'For founders shipping their first products.',
      features: [
        'Everything in Free',
        'More projects and credits',
        'Priority agent execution',
        'Advanced editing',
        'Custom domains',
        'SEO workflows',
        'Faster support',
      ],
      cta: 'Get Started',
      highlighted: true,
      badge: 'Most popular',
    },
    {
      id: 'max',
      name: 'Max',
      monthlyPrice: 100,
      yearlyPrice: 50,
      credits: '500 credits / month',
      description: 'For teams that need capacity and controls.',
      features: [
        'Everything in Pro',
        'Higher agent capacity',
        'Advanced integrations',
        'Team collaboration',
        'Priority builds',
        'Expanded analytics',
        'Dedicated onboarding',
      ],
      cta: 'Get Started',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthlyPrice: null,
      yearlyPrice: null,
      credits: 'Custom credits and capacity',
      description: 'Custom usage, security and support.',
      features: [
        'Everything in Max',
        'Custom credit limits',
        'Security review',
        'SSO and team controls',
        'Custom integrations',
        'Dedicated support',
        'Procurement support',
      ],
      cta: 'Submit a request',
    },
  ],
}

// 官网结构化文案与视觉信息；页面组件只能通过 Content Service 获取。
export const landingContent: LandingContent = {
  hero: {
    title: 'Turn ideas into products that sell',
    description: 'AI employees to validate ideas, build products, and acquire customers.',
    primaryCta: 'Start building',
    secondaryCta: 'Explore Atoms',
    highlights: ['Research', 'Design', 'Engineering', 'Marketing'],
  },
  showcase: {
    title: 'What can Atoms build?',
    description:
      'A flexible surface for landing pages, commerce flows, media sites, product tools and interactive web experiences.',
    items: [
      {
        id: 'saas-landing-page',
        title: 'SaaS landing page',
        description: 'Position the product, show the core flow and convert visitors with a clear next step.',
        badge: 'SaaS',
        gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
      },
      {
        id: 'independent-brands',
        title: 'Independent brands and wholesale',
        description:
          'Build product stories, catalog structure and simple purchasing paths for niche businesses.',
        badge: 'Commerce',
        gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      },
      {
        id: 'film-studio-website',
        title: 'Film studio website',
        description: 'Present projects, press materials and booking information with a cinematic layout.',
        badge: 'Media',
        gradient: 'from-fuchsia-500/20 via-purple-500/10 to-transparent',
      },
      {
        id: 'recommendation-platform',
        title: 'Popular recommendation platform',
        description: 'Organize rankings, reviews and discovery flows around a focused content topic.',
        badge: 'Product',
        gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
      },
      {
        id: 'creative-videos',
        title: 'Creative videos',
        description: 'Turn a creative brief into a structured visual presentation with playable media.',
        badge: 'Video',
        gradient: 'from-rose-500/20 via-pink-500/10 to-transparent',
      },
      {
        id: 'shooting-game',
        title: 'Shooting game',
        description: 'Prototype browser-native gameplay loops, controls and lightweight progression.',
        badge: 'Game',
        gradient: 'from-sky-500/20 via-cyan-500/10 to-transparent',
      },
    ],
  },
  trust: {
    title: 'Why do people trust Atoms?',
    description:
      'The product combines applied agent research, open collaboration and shipping-focused workflows. It is designed to help builders validate ideas quickly.',
    globalReach: {
      id: 'global-reach',
      label: 'Global reach',
      value: '170+',
      description: 'Countries and regions using Atoms.',
    },
    community: {
      value: '1M+',
      title: 'Builders in our community',
      description: 'Bringing ideas to life with Atoms.',
    },
    github: {
      id: 'open-source',
      label: 'Open source',
      value: '168K',
      description: 'GitHub stars across our team’s open-source projects.',
    },
    story: {
      id: 'revenue-ready-app',
      title: 'How I Built a Revenue-Ready App With Atoms AI',
      description:
        'A practical walkthrough of turning a narrow product idea into a reviewable, launch-ready flow.',
      source: 'Creating courses',
    },
    papers: {
      value: '~30 Papers',
      title: 'Research behind the product',
      items: [
        {
          id: 'foundation-agents',
          title: 'Advances and Challenges in Foundation Agents',
          conference: 'arXiv 2025',
        },
        {
          id: 'atom-of-thoughts',
          title: 'Atom of Thoughts',
          conference: 'NeurIPS 2025',
        },
        {
          id: 'autowebworld',
          title: 'AutoWebWorld',
          conference: 'ICML 2026',
        },
      ],
    },
    recognition: {
      label: 'Product of the Week',
      title: '#1',
      description: 'A product builders keep recommending.',
    },
    trustedCompanies: ['NVIDIA', 'Stanford', 'Google', 'Amazon', 'MIT', 'Microsoft'],
  },
  agentTeam: {
    title: 'Your AI team to build faster and win customers',
    description:
      'Each agent covers a distinct part of the product loop. They coordinate around the brief, share context and hand work to the next stage.',
    roles: [
      {
        id: 'research-agent',
        name: 'Iris',
        role: 'Deep Researcher',
        description:
          'Finds demand signals, narrows the niche and translates observations into a useful opportunity.',
        accent: 'from-sky-500/20 to-blue-500/10',
      },
      {
        id: 'architect-agent',
        name: 'Bob',
        role: 'Architect',
        description:
          'Defines the system blueprint, page structure and data flow before implementation begins.',
        accent: 'from-violet-500/20 to-indigo-500/10',
      },
      {
        id: 'engineer-agent',
        name: 'Ada',
        role: 'Engineer',
        description: 'Turns the plan into working interfaces, interactions and maintainable code structure.',
        accent: 'from-emerald-500/20 to-teal-500/10',
      },
      {
        id: 'product-manager-agent',
        name: 'Maya',
        role: 'Product Manager',
        description:
          'Clarifies scope, priorities and acceptance criteria so the team builds the right slice first.',
        accent: 'from-amber-500/20 to-orange-500/10',
      },
      {
        id: 'seo-agent',
        name: 'Nia',
        role: 'SEO Analyst',
        description:
          'Improves discoverability with clearer information architecture and search-aligned copy.',
        accent: 'from-rose-500/20 to-pink-500/10',
      },
      {
        id: 'ads-agent',
        name: 'Adrian',
        role: 'Ads Agent',
        description: 'Drafts campaign angles and landing-page hooks that connect product value to demand.',
        accent: 'from-cyan-500/20 to-sky-500/10',
      },
    ],
  },
  capabilities: {
    title: 'Research, design, coding, marketing all in one place',
    description:
      'Instead of switching between disconnected tools, the team keeps context from the first brief through launch and growth.',
    items: [
      {
        id: 'go-live',
        title: 'Go live in minutes, not weeks',
        description: 'Turn a brief into a reviewable flow quickly.',
        icon: 'rocket',
      },
      {
        id: 'real-apps',
        title: 'Real apps, not just demos',
        description: 'Generate structured pages and interactions.',
        icon: 'app-window',
      },
      {
        id: 'business-toolkits',
        title: 'Business toolkits, all in one place',
        description: 'Keep content, analytics and launch tools together.',
        icon: 'layout-dashboard',
      },
      {
        id: 'revenue',
        title: 'Gain paying customers and revenue',
        description: 'Connect the product story to acquisition channels.',
        icon: 'circle-dollar-sign',
      },
      {
        id: 'control',
        title: 'Stay fully in control',
        description: 'Review, edit and iterate before publishing.',
        icon: 'shield-check',
      },
    ],
  },
  platform: {
    title: 'Everything you need to build, launch and generate revenue in one place',
    description:
      'Atoms brings product planning, interface generation, distribution and feedback into a single workflow.',
    areas: [
      {
        id: 'build',
        title: 'Build',
        description: 'Create pages, flows and interactive tools from a single brief.',
        bullets: ['Structured content', 'Interactive components', 'Reusable layouts'],
      },
      {
        id: 'launch',
        title: 'Launch',
        description: 'Preview, publish and share the product with a public URL.',
        bullets: ['Preview review', 'Publishing controls', 'Shareable links'],
      },
      {
        id: 'grow',
        title: 'Grow',
        description: 'Improve discoverability and acquisition after the first release.',
        bullets: ['SEO suggestions', 'Campaign hooks', 'Conversion checkpoints'],
      },
      {
        id: 'operate',
        title: 'Operate',
        description: 'Track what users do and iterate on the highest-impact change.',
        bullets: ['Usage signals', 'Feedback loops', 'Iteration history'],
      },
    ],
  },
  successStories: {
    title: 'Success stories across the world',
    description: 'Founders and teams use Atoms to validate ideas, publish products and find early customers.',
    cta: 'Start your success story',
    items: [
      {
        id: 'mirabelle',
        title: 'Mirabelle',
        category: 'Template',
        description: 'A compact starter for a focused product story.',
        gradient: 'from-blue-500/30 to-indigo-500/10',
        author: 'Maya',
        location: 'United States',
        quote:
          'I used Atoms to turn a narrow idea into a polished product story and a reviewable first version in one afternoon.',
      },
      {
        id: 'windfall-creamery',
        title: 'Windfall Creamery',
        category: 'Commerce',
        description: 'A friendly storefront with a clear product catalog.',
        gradient: 'from-emerald-500/30 to-teal-500/10',
        author: 'Noah',
        location: 'Canada',
        quote:
          'The agent team helped me organize the catalog, sharpen the offer and launch a storefront that feels like the brand.',
      },
      {
        id: 'highday',
        title: 'Highday',
        category: 'SaaS',
        description: 'A landing page for a workflow tool.',
        gradient: 'from-fuchsia-500/30 to-purple-500/10',
        author: 'Sam',
        location: 'United Kingdom',
        quote:
          'I replaced several disconnected tools with one workflow for positioning, page design and launch preparation.',
      },
      {
        id: 'noreut',
        title: 'Noreut',
        category: 'Media',
        description: 'A structured media site with strong visual hierarchy.',
        gradient: 'from-amber-500/30 to-orange-500/10',
        author: 'Avery',
        location: 'Australia',
        quote:
          'Atoms gave the site a clear visual hierarchy and a content structure I could keep editing after the first release.',
      },
    ],
  },
  pricing: pricingContent,
  faq: {
    title: 'Frequently asked questions',
    description: 'Answers about building, publishing and using Atoms.',
    items: [
      {
        id: 'what-is-atoms',
        question: 'What is Atoms?',
        answer:
          'Atoms is an AI product-building platform that helps you move from a plain-language brief to a reviewable website or web app.',
      },
      {
        id: 'what-can-i-build',
        question: 'What can I build with Atoms?',
        answer:
          'Landing pages, commerce flows, media sites, dashboards, internal tools and lightweight web apps.',
      },
      {
        id: 'coding-skills',
        question: 'Do I need coding or technical skills to use Atoms?',
        answer:
          'No. You can start from a brief, then refine the generated result visually or with follow-up instructions.',
      },
      {
        id: 'deployment',
        question: 'How are Atoms apps or websites deployed?',
        answer: 'Projects can be previewed and published through the platform, producing a shareable link.',
      },
      {
        id: 'credits',
        question: 'How does the Credit system work, and is the pricing transparent?',
        answer:
          'Credits track work performed by agents and platform resources. Plans define available usage and limits.',
      },
      {
        id: 'paying-customers',
        question: 'How does Atoms help me win paying customers?',
        answer:
          'The workflow includes positioning, launch pages, distribution hooks and iteration after early feedback.',
      },
      {
        id: 'ownership',
        question: 'Do I own what I build with Atoms?',
        answer:
          'You keep ownership of your project content and configuration within the limits of the service terms.',
      },
      {
        id: 'integrations',
        question: 'Can Atoms integrate with the tools I already use?',
        answer:
          'The platform supports common publishing and integration workflows, with more tools added over time.',
      },
      {
        id: 'native-language',
        question: 'Does Atoms support my native language?',
        answer:
          'Multiple languages are supported for building and browsing, with English as the primary product surface.',
      },
    ],
  },
  cta: {
    title: 'Turn ideas into products that sell',
    description: 'Describe the product you want and let the AI team produce a working first version.',
    primaryCta: 'Start Building',
  },
}
