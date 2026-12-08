import Button from '../../components/ui/button'
import Container from '../../components/ui/container'
import FaqAccordion from '../../components/ui/faq-accordion'
import PricingSection from '../../components/ui/pricing-section'
import Reveal from '../../components/ui/reveal'
import SectionHeading from '../../components/ui/section-heading'
import { agentsService } from '../../services/agents-service'

type UsecaseDetailPageProps = {
  usecaseId: 'ai-app-builder' | 'ai-website-builder'
}

function getExampleRemixHref(name: string, summary: string, projectType: 'web' | 'app'): string {
  const search = new URLSearchParams({
    name,
    prompt: `Create a new version of ${name}. ${summary} Focus on a clear primary action and a responsive first release.`,
    type: projectType,
    mode: 'prototype',
    agents: 'research-agent,architect-agent,engineer-agent',
  })
  return `/builder?${search.toString()}`
}

// Use Case 详情页：两个已验证的核心页面共用同一结构。
function UsecaseDetailPage({ usecaseId }: UsecaseDetailPageProps) {
  const content = agentsService.getUsecaseDetail(usecaseId)

  if (!content) return null

  return (
    <div>
      <section className="border-b border-white/10 py-16 md:py-24">
        <Container>
          <Reveal className="max-w-4xl">
            <h1 className="text-4xl font-medium leading-tight text-text-primary md:text-5xl">
              {content.heroTitle}
            </h1>
            <p className="mt-6 text-base leading-7 text-text-muted md:text-lg md:leading-8">
              {content.heroDescription}
            </p>
            <Button to="/builder" size="lg" className="mt-8">
              Start building
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title="Examples you can make your own" />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {content.examples.map((example, index) => (
              <Reveal key={example.id} delay={index * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-white/10 bg-white/[0.03]">
                  <div className={`h-28 bg-gradient-to-br ${example.gradient}`} aria-hidden="true" />
                  <div className="flex-1 p-5">
                    <h2 className="text-base font-medium text-text-primary">{example.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-text-muted">{example.summary}</p>
                  </div>
                  <div className="p-4 pt-0">
                    <Button
                      to={getExampleRemixHref(
                        example.name,
                        example.summary,
                        usecaseId === 'ai-app-builder' ? 'app' : 'web',
                      )}
                      size="sm"
                      className="w-full"
                    >
                      Remix this example
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PricingSection
        title={content.pricing.title}
        description={content.pricing.description}
        plans={content.pricing.plans}
      />

      <section className="border-y border-white/10 bg-white/[0.02] py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title="What makes it useful" />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {content.capabilities.map((capability, index) => (
              <Reveal key={capability.id} delay={index * 0.06}>
                <article className="h-full rounded-card border border-white/10 bg-white/[0.03] p-6">
                  <h2 className="text-lg font-medium text-text-primary">{capability.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{capability.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title="Build flow" />
          </Reveal>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {content.flow.map((step, index) => (
              <Reveal key={step.id} delay={index * 0.06}>
                <li className="h-full rounded-card border border-white/10 bg-white/[0.03] p-6">
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-500/15 text-sm font-semibold text-brand-500">
                    {index + 1}
                  </span>
                  <h2 className="mt-5 text-lg font-medium text-text-primary">{step.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title="Frequently asked questions" align="center" />
          </Reveal>
          <Reveal delay={0.08} className="mx-auto mt-10 max-w-4xl">
            <FaqAccordion items={content.faq} />
          </Reveal>
          <Reveal delay={0.12} className="mt-10 text-center">
            <Button to="/builder" size="md">
              Start building
            </Button>
          </Reveal>
        </Container>
      </section>
    </div>
  )
}

export default UsecaseDetailPage
