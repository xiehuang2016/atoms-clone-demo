import Button from '../../components/ui/button'
import Container from '../../components/ui/container'
import FaqAccordion from '../../components/ui/faq-accordion'
import FeatureIcon from '../../components/ui/icon'
import Reveal from '../../components/ui/reveal'
import SectionHeading from '../../components/ui/section-heading'
import SurfaceCard from '../../components/ui/surface-card'
import { agentsService } from '../../services/agents-service'

// AI Agents 页面：以已验证官网结构为基础做简化复刻。
function AgentsPage() {
  const content = agentsService.getAgentPageContent()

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
            <SectionHeading title="A coordinated team of specialists" />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.roles.map((role, index) => (
              <Reveal key={role.id} delay={index * 0.06}>
                <article
                  className={`h-full rounded-card border border-white/10 bg-gradient-to-br ${role.accent} p-6`}
                >
                  <h2 className="text-lg font-medium text-text-primary">{role.name}</h2>
                  <p className="mt-1 text-sm font-medium text-white/70">{role.role}</p>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{role.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title={content.capabilities.title}
              description={content.capabilities.description}
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.capabilities.items.map((item, index) => (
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

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title={content.faq.title} align="center" />
          </Reveal>
          <Reveal delay={0.08} className="mx-auto mt-10 max-w-4xl">
            <FaqAccordion items={content.faq.items} />
          </Reveal>
          <Reveal delay={0.12} className="mt-10 text-center">
            <Button to="/builder" size="md">
              Start for free
            </Button>
          </Reveal>
        </Container>
      </section>
    </div>
  )
}

export default AgentsPage
