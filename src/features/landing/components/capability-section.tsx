import Container from '../../../components/ui/container'
import FeatureIcon from '../../../components/ui/icon'
import Reveal from '../../../components/ui/reveal'
import SectionHeading from '../../../components/ui/section-heading'
import SurfaceCard from '../../../components/ui/surface-card'
import type { LandingContent } from '../../../types/content'

type CapabilitySectionProps = {
  content: LandingContent['capabilities']
}

// 能力聚合区：突出从调研到增长的完整链路。
function CapabilitySection({ content }: CapabilitySectionProps) {
  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading title={content.title} description={content.description} />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <SurfaceCard className="h-full">
                <div className="flex size-11 items-center justify-center rounded-full bg-brand-500/15 text-brand-500">
                  <FeatureIcon icon={item.icon} />
                </div>
                <h3 className="mt-5 text-lg font-medium text-text-primary">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-muted">{item.description}</p>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default CapabilitySection
