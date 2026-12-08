import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import Button from '../../../components/ui/button'
import Container from '../../../components/ui/container'
import Reveal from '../../../components/ui/reveal'
import type { LandingContent } from '../../../types/content'

type SuccessStoriesSectionProps = {
  content: LandingContent['successStories']
}

// 成功案例区：一次聚焦一个案例，通过明确的上一条/下一条控制切换。
function SuccessStoriesSection({ content }: SuccessStoriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const story = content.items[activeIndex] ?? content.items[0]

  if (!story) return null

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + content.items.length) % content.items.length)
  }

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % content.items.length)
  }

  return (
    <section className="border-y border-white/10 bg-[#272727] py-16 md:py-24">
      <Container>
        <Reveal>
          <h2 className="text-center text-3xl font-medium leading-tight text-text-primary md:text-5xl">
            {content.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-text-muted md:text-base">
            {content.description}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="relative mx-auto mt-10 max-w-3xl">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous success story"
            className="absolute left-2 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-xl transition-colors hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:-left-16"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Show next success story"
            className="absolute right-2 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-xl transition-colors hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 md:-right-16"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>

          <article
            key={story.id}
            className="overflow-hidden rounded-[22px] border border-white/15 bg-[#303033] p-5 shadow-2xl shadow-black/20 md:p-6"
            aria-live="polite"
          >
            <div
              className={`relative flex min-h-64 items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-br ${story.gradient}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_48%)]" />
              <div className="relative flex size-32 flex-col items-center justify-center rounded-[28px] border border-white/20 bg-black/25 text-center backdrop-blur">
                <span className="text-sm font-medium text-white/60">{story.category}</span>
                <span className="mt-2 max-w-24 text-2xl font-medium leading-7 text-white">{story.title}</span>
              </div>
              <div className="absolute -bottom-5 left-1/2 min-w-40 -translate-x-1/2 rounded-full bg-black px-6 py-3 text-center">
                <p className="text-sm font-medium text-white">{story.author}</p>
                <p className="text-xs text-white/50">{story.location}</p>
              </div>
            </div>

            <div className="px-1 pb-1 pt-10">
              <blockquote className="text-sm leading-6 text-white/80 md:text-base md:leading-7">
                “{story.quote}”
              </blockquote>
              <div className="mt-6">
                <Button to="/builder" className="w-full">
                  {content.cta}
                  <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-7 flex justify-center gap-2" aria-label="Success story position">
          {content.items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${item.title} success story`}
              aria-pressed={index === activeIndex}
              className={`h-1.5 rounded-full transition-all ${
                index === activeIndex ? 'w-8 bg-brand-500' : 'w-3 bg-white/20 hover:bg-white/35'
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default SuccessStoriesSection
