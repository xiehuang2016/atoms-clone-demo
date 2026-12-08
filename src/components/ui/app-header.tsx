import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Link } from 'react-router'
import Button from './button'

type NavigationLink = {
  label: string
  to?: string
  href?: string
}

type NavigationItem = NavigationLink & {
  id: string
  items?: NavigationLink[]
}

const navigation: NavigationItem[] = [
  { id: 'templates', label: 'Templates', to: '/#showcase' },
  {
    id: 'product',
    label: 'Product',
    items: [
      { label: 'AI Agents', to: '/ai-agents' },
      { label: 'Use Cases', to: '/usecases' },
      { label: 'Project history', to: '/builder/history' },
      { label: 'AI App Builder', to: '/usecases/ai-app-builder' },
      { label: 'AI Website Builder', to: '/usecases/ai-website-builder' },
    ],
  },
  {
    id: 'solution',
    label: 'Solution',
    items: [
      { label: 'Websites', to: '/usecases/ai-website-builder' },
      { label: 'Web apps', to: '/usecases/ai-app-builder' },
      { label: 'Explore use cases', to: '/usecases' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    items: [
      { label: 'Use case library', to: '/usecases' },
      { label: 'Help center', href: 'https://help.atoms.dev/en' },
      {
        label: 'Publishing guide',
        href: 'https://help.atoms.dev/en/articles/12129577-publish-your-project',
      },
      {
        label: 'Integrations guide',
        href: 'https://help.atoms.dev/en/articles/15112407-connect-and-use-integrations',
      },
    ],
  },
  { id: 'pricing', label: 'Pricing', to: '/#pricing' },
]

function NavLink({
  item,
  className,
  onNavigate,
}: {
  item: NavigationLink
  className: string
  onNavigate: () => void
}) {
  if (item.href) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noreferrer" onClick={onNavigate}>
        {item.label}
      </a>
    )
  }

  return (
    <Link to={item.to ?? '/'} className={className} onClick={onNavigate}>
      {item.label}
    </Link>
  )
}

// 全站导航：桌面多级菜单，移动端折叠菜单。
function AppHeader() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  // 导航完成后收起浮层，避免移动端菜单停留在新页面顶部。
  const closeNavigation = () => {
    setIsMobileOpen(false)
    setOpenDropdown(null)
  }

  useEffect(() => {
    if (!openDropdown && !isMobileOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setIsMobileOpen(false)
        setOpenDropdown(null)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return

      if (openDropdown) {
        const trigger = triggerRefs.current[openDropdown]
        setOpenDropdown(null)
        trigger?.focus()
      }

      if (isMobileOpen) {
        setIsMobileOpen(false)
        mobileButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileOpen, openDropdown])

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-white/10 bg-base/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1306px] items-center justify-between px-4 md:px-16">
        <Link
          to="/"
          className="flex items-center gap-2"
          aria-label="Atoms Clone home"
          onClick={closeNavigation}
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-brand-500 text-sm font-semibold text-white">
            A
          </span>
          <span className="text-base font-semibold text-text-primary">Atoms Clone</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigation.map((item) =>
            item.items ? (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="flex h-10 items-center gap-1 rounded-full px-4 text-sm font-medium text-white/80 transition-colors hover:text-white"
                  onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                  ref={(node) => {
                    triggerRefs.current[item.id] = node
                  }}
                  aria-expanded={openDropdown === item.id}
                  aria-haspopup="true"
                  aria-controls={`${item.id}-menu`}
                >
                  {item.label}
                  <ChevronDown className="size-4" aria-hidden="true" />
                </button>
                {openDropdown === item.id ? (
                  <div id={`${item.id}-menu`} className="absolute left-0 top-full w-64 pt-2">
                    <div className="overflow-hidden rounded-card border border-white/10 bg-base/95 p-2 shadow-xl backdrop-blur">
                      {item.items.map((child) => (
                        <NavLink
                          key={child.label}
                          item={child}
                          className="block rounded-input px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                          onNavigate={closeNavigation}
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <NavLink
                key={item.id}
                item={item}
                className="h-10 rounded-full px-4 text-sm font-medium leading-10 text-white/80 transition-colors hover:text-white"
                onNavigate={closeNavigation}
              />
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="h-10 cursor-not-allowed rounded-full bg-white/8 px-4 text-sm font-medium text-white/45"
            disabled
            aria-disabled="true"
            title="Authentication is not implemented in this demo"
          >
            Log in
          </button>
          <button
            type="button"
            className="h-10 cursor-not-allowed rounded-full bg-brand-500/50 px-4 text-sm font-medium text-white/65"
            disabled
            aria-disabled="true"
            title="Authentication is not implemented in this demo"
          >
            Sign up
          </button>
        </div>

        <button
          ref={mobileButtonRef}
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
          onClick={() => setIsMobileOpen((open) => !open)}
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMobileOpen ? (
        <div id="mobile-navigation" className="border-t border-white/10 bg-base/95 px-4 pb-6 pt-4 lg:hidden">
          <div className="space-y-2">
            {navigation.map((item) =>
              item.items ? (
                <div key={item.id}>
                  <p className="px-2 text-xs font-semibold uppercase tracking-wide text-white/50">
                    {item.label}
                  </p>
                  <div className="mt-2 space-y-1">
                    {item.items.map((child) => (
                      <NavLink
                        key={child.label}
                        item={child}
                        className="block rounded-input px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                        onNavigate={closeNavigation}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.id}
                  item={item}
                  className="block rounded-input px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                  onNavigate={closeNavigation}
                />
              ),
            )}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <button
              type="button"
              className="h-11 rounded-full border border-white/10 text-sm font-medium text-white/70"
              disabled
              aria-disabled="true"
              title="Authentication is not implemented in this demo"
            >
              Log in
            </button>
            <button
              type="button"
              className="h-11 rounded-full border border-white/10 text-sm font-medium text-white/70"
              disabled
              aria-disabled="true"
              title="Authentication is not implemented in this demo"
            >
              Sign up
            </button>
            <Button to="/builder" className="w-full" size="md" onClick={closeNavigation}>
              Start building
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default AppHeader
