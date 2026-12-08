import Button from '../../components/ui/button'
import Container from '../../components/ui/container'
import Reveal from '../../components/ui/reveal'
import SectionHeading from '../../components/ui/section-heading'
import { agentsService } from '../../services/agents-service'
import type { UsecaseCard } from '../../types/content'

function getRemixHref(card: UsecaseCard): string {
  const projectType = card.badge === 'App' || card.badge === 'Game' ? 'app' : 'web'
  const search = new URLSearchParams({
    name: card.title,
    prompt: `Create a ${card.title.toLowerCase()} based on this starting point: ${card.description}`,
    type: projectType,
    mode: 'prototype',
    agents: 'research-agent,architect-agent,engineer-agent',
  })
  return `/builder?${search.toString()}`
}

// Use Cases 列表页：仅展示已调研的核心入口。
function UsecasesPage() {
  const content = agentsService.getUsecasePageContent()

  return (
    <div>
      <section className="border-b border-white/10 py-16 md:py-24">
        <Container>
          <Reveal className="max-w-4xl">
            <h1 className="text-4xl font-medium leading-tight text-text-primary md:text-5xl">
              {content.hero.title}
            </h1>
            <p className="mt-6 text-base leading-7 text-text-muted md:text-lg md:leading-8">
              {content.hero.description}
            </p>
            <Button to="/builder" size="lg" className="mt-8">
              {content.hero.primaryCta}
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title="Choose a starting point" />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.cards.map((card, index) => (
              <Reveal key={card.id} delay={index * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-white/10 bg-white/[0.03] transition-colors hover:border-white/20 hover:bg-white/[0.06]">
                  <div className={`h-32 bg-gradient-to-br ${card.gradient}`} aria-hidden="true" />
                  <div className="flex-1 p-6">
                    <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
                      {card.badge}
                    </span>
                    <h2 className="mt-4 text-lg font-medium text-text-primary">{card.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-text-muted">{card.description}</p>
                  </div>
                  <div className="flex gap-2 border-t border-white/8 p-4">
                    <Button to={card.href} variant="secondary" size="sm" className="flex-1">
                      Preview
                    </Button>
                    <Button to={getRemixHref(card)} size="sm" className="flex-1">
                      Remix
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}

export default UsecasesPage
