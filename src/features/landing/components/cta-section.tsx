import { ArrowRight } from 'lucide-react'
import Button from '../../../components/ui/button'
import Container from '../../../components/ui/container'
import Reveal from '../../../components/ui/reveal'
import type { LandingContent } from '../../../types/content'

type CtaSectionProps = {
  content: LandingContent['cta']
}

// 首页底部转化区：引导进入 Builder 工作台。
function CtaSection({ content }: CtaSectionProps) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-card border border-white/10 bg-gradient-to-br from-blue-500/25 via-fuchsia-500/10 to-transparent p-8 md:p-12">
            <h2 className="text-3xl font-medium leading-tight text-text-primary md:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-text-muted md:text-lg md:leading-8">
              {content.description}
            </p>
            <Button to="/builder" size="lg" className="mt-8">
              {content.primaryCta}
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default CtaSection
