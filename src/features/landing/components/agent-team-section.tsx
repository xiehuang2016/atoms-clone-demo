import Container from '../../../components/ui/container'
import Reveal from '../../../components/ui/reveal'
import SectionHeading from '../../../components/ui/section-heading'
import type { LandingContent } from '../../../types/content'

type AgentTeamSectionProps = {
  content: LandingContent['agentTeam']
}

// Agent 团队区：横向滚动卡片，移动端可滑动。
function AgentTeamSection({ content }: AgentTeamSectionProps) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading title={content.title} description={content.description} />
        </Reveal>
        <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-6 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
          {content.roles.map((role, index) => (
            <Reveal key={role.id} delay={index * 0.05} className="min-w-[280px] snap-start md:min-w-0">
              <article
                className={`h-full rounded-card border border-white/10 bg-gradient-to-br ${role.accent} p-6 transition-colors hover:border-white/20`}
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-white/10 text-lg font-semibold text-white">
                  {role.name.charAt(0)}
                </div>
                <h3 className="mt-5 text-lg font-medium text-text-primary">{role.name}</h3>
                <p className="mt-1 text-sm font-medium text-white/70">{role.role}</p>
                <p className="mt-3 text-sm leading-7 text-text-muted">{role.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default AgentTeamSection
