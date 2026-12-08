import { ArrowUpRight } from 'lucide-react'
import Button from '../../../components/ui/button'
import Container from '../../../components/ui/container'
import Reveal from '../../../components/ui/reveal'
import SectionHeading from '../../../components/ui/section-heading'
import type { LandingContent } from '../../../types/content'

type PlatformSectionProps = {
  content: LandingContent['platform']
}

// 平台能力区：展示 build / launch / grow / operate 四个阶段。
function PlatformSection({ content }: PlatformSectionProps) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading title={content.title} description={content.description} />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {content.areas.map((area, index) => (
            <Reveal key={area.id} delay={index * 0.06}>
              <article className="h-full rounded-card border border-white/10 bg-white/[0.03] p-6 transition-colors hover:bg-white/[0.06]">
                <h3 className="text-lg font-medium text-text-primary">{area.title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-muted">{area.description}</p>
                <ul className="mt-5 space-y-2">
                  {area.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-sm text-white/70">
                      <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.12} className="mt-10">
          <Button to="/builder" size="md">
            Try Now
            <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}

export default PlatformSection
