import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FaqItem } from '../../types/content'

type FaqAccordionProps = {
  items: FaqItem[]
  className?: string
}

// FAQ 手风琴：同一时间只展开一项，键盘可操作。
function FaqAccordion({ items, className = '' }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <div
      className={`divide-y divide-white/10 overflow-hidden rounded-card border border-white/10 bg-white/[0.03] ${className}`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id
        const panelId = `${item.id}-panel`
        const buttonId = `${item.id}-button`

        return (
          <div key={item.id}>
            <button
              type="button"
              id={buttonId}
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors hover:bg-white/5 md:px-8 md:py-6"
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span className="text-base font-medium text-text-primary md:text-lg">{item.question}</span>
              <ChevronDown
                className={`size-5 shrink-0 text-white/70 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-200 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-sm leading-7 text-text-muted md:px-8 md:text-base md:leading-8">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FaqAccordion
