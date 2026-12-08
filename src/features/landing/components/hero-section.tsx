import { ArrowRight, Plus } from 'lucide-react'
import Button from '../../../components/ui/button'
import Container from '../../../components/ui/container'
import Reveal from '../../../components/ui/reveal'
import type { LandingContent } from '../../../types/content'

type HeroSectionProps = {
  content: LandingContent['hero']
}

const agentColors = [
  'from-orange-300 to-orange-500',
  'from-amber-200 to-yellow-400',
  'from-slate-300 to-slate-500',
  'from-rose-300 to-rose-500',
  'from-cyan-200 to-sky-500',
  'from-emerald-200 to-emerald-500',
  'from-violet-300 to-purple-500',
  'from-blue-300 to-indigo-500',
]

// 首页 Hero：突出产品价值并引导进入 Builder。
function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 py-20 md:py-24">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(66,103,255,0.2),transparent_58%)]"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center -space-x-2" aria-hidden="true">
            {agentColors.map((color, index) => (
              <span
                key={color}
                className={`flex size-9 items-center justify-center rounded-full border border-black/10 bg-gradient-to-b ${color} text-[10px] font-semibold text-black/60 shadow-lg`}
              >
                {content.highlights[index % content.highlights.length].charAt(0)}
              </span>
            ))}
          </div>
          <h1 className="mx-auto mt-8 max-w-3xl text-[40px] font-medium leading-[1.08] tracking-[-0.025em] text-text-primary md:text-5xl md:leading-[1.05]">
            {content.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-text-muted md:text-lg md:leading-8">
            {content.description}
          </p>

          <div className="mx-auto mt-8 max-w-[720px] overflow-hidden rounded-[18px] border border-white/18 bg-surface-dark text-left shadow-2xl shadow-black/20">
            <div className="min-h-[172px] p-5 md:min-h-[184px] md:p-6">
              <p className="text-sm leading-6 text-white/38">Tell the Atoms team what you want to do</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
              <span className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/50">
                <Plus className="size-4" aria-hidden="true" />
              </span>
              <Button to="/builder" size="sm">
                {content.primaryCta}
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default HeroSection
