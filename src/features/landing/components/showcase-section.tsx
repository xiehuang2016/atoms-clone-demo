import Container from '../../../components/ui/container'
import Reveal from '../../../components/ui/reveal'
import SectionHeading from '../../../components/ui/section-heading'
import type { LandingContent } from '../../../types/content'
import ShowcasePreview from './showcase-preview'

type ShowcaseSectionProps = {
  content: LandingContent['showcase']
}

// What can Atoms build? 六卡片展示区。
function ShowcaseSection({ content }: ShowcaseSectionProps) {
  return (
    <section id="showcase" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading title={content.title} description={content.description} />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className="group h-full">
                <div className="aspect-[16/10] overflow-hidden rounded-[14px] border border-white/10 shadow-xl shadow-black/15 transition-transform duration-300 group-hover:-translate-y-1">
                  <ShowcasePreview id={item.id} />
                </div>
                <div className="px-1 pb-2 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-medium text-text-primary">{item.title}</h3>
                    <span className="rounded-full bg-white/8 px-2.5 py-1 text-[10px] font-medium text-white/45">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-text-muted">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ShowcaseSection
