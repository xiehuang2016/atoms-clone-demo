import { AtSign, ExternalLink, Github, Linkedin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'

type FooterLink = { label: string; to?: string; href?: string }

type FooterGroup = { title: string; links: FooterLink[] }

const footerGroups: FooterGroup[] = [
  {
    title: 'Product',
    links: [
      { label: 'AI Agents', to: '/ai-agents' },
      { label: 'Use Cases', to: '/usecases' },
      { label: 'AI App Builder', to: '/usecases/ai-app-builder' },
      { label: 'AI Website Builder', to: '/usecases/ai-website-builder' },
      { label: 'Pricing', to: '/#pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Center', href: 'https://help.atoms.dev/en' },
      { label: 'Publishing guide', href: 'https://help.atoms.dev/en/articles/12129577-publish-your-project' },
      {
        label: 'Integrations guide',
        href: 'https://help.atoms.dev/en/articles/15112407-connect-and-use-integrations',
      },
      { label: 'Project history', to: '/builder/history' },
      { label: 'Start building', to: '/builder' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Privacy Policy', href: 'https://atoms.dev/privacy-policy' },
      { label: 'Terms of Service', href: 'https://atoms.dev/terms-of-service' },
      { label: 'Open source', href: 'https://github.com/FoundationAgents' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Explorer Program', href: 'https://atoms.dev/explorer' },
      { label: 'X / Twitter', href: 'https://x.com/atoms_dev' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/showcase/atoms-dev' },
      { label: 'Discord', href: 'https://discord.gg/NMrp44aahe' },
    ],
  },
]

const socialLinks = [
  { label: 'Atoms on X', href: 'https://x.com/atoms_dev', icon: AtSign },
  { label: 'Atoms on LinkedIn', href: 'https://www.linkedin.com/showcase/atoms-dev', icon: Linkedin },
  { label: 'Atoms community on Discord', href: 'https://discord.gg/NMrp44aahe', icon: MessageCircle },
  { label: 'Foundation Agents on GitHub', href: 'https://github.com/FoundationAgents', icon: Github },
]

// 全站 Footer：四组有效链接、社区入口、低对比品牌大字和 Demo 声明。
function AppFooter() {
  return (
    <footer className="border-t border-white/8 bg-[#292929] pb-10 pt-12">
      <div className="mx-auto w-full max-w-[1306px] px-4 md:px-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {footerGroups.map((group) => (
            <div key={group.title} className="border-t border-white/10 pt-4">
              <h3 className="text-sm text-white/45">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => {
                  const isExternal = typeof link.href === 'string'
                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a
                          href={link.href as string}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-white"
                        >
                          {link.label}
                          <ExternalLink
                            className="size-3 text-white/30 transition-colors group-hover:text-white/60"
                            aria-hidden="true"
                          />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link
                          to={link.to as string}
                          className="text-sm text-white/80 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative mt-12 min-h-56 overflow-hidden border-t border-white/8 pt-8">
          <p
            aria-hidden="true"
            className="pointer-events-none select-none text-7xl font-medium leading-none tracking-[-0.06em] text-white/[0.045] md:text-[190px]"
          >
            Atoms
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <div className="text-xs leading-6 text-white/35">
              <p>© {new Date().getFullYear()} Atoms Clone. A non-production replication demo.</p>
              <p>Visual reference: atoms.dev. This project does not provide real AI services.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex size-9 items-center justify-center rounded-full text-white/55 transition-colors hover:bg-white/8 hover:text-white"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                )
              })}
              <span className="ml-2 text-xs text-white/40">Turn ideas into products that sell</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default AppFooter
