import Container from '../../components/ui/container'
import FaqAccordion from '../../components/ui/faq-accordion'
import PricingSection from '../../components/ui/pricing-section'
import Reveal from '../../components/ui/reveal'
import SectionHeading from '../../components/ui/section-heading'
import { contentService } from '../../services/content-service'
import AgentTeamSection from './components/agent-team-section'
import CapabilitySection from './components/capability-section'
import CtaSection from './components/cta-section'
import HeroSection from './components/hero-section'
import PlatformSection from './components/platform-section'
import ShowcaseSection from './components/showcase-section'
import SuccessStoriesSection from './components/success-stories-section'
import TrustSection from './components/trust-section'

// 首页：只组装 section，业务内容来自 Content Service。
function LandingPage() {
  const content = contentService.getLandingContent()

  return (
    <>
      <HeroSection content={content.hero} />
      <ShowcaseSection content={content.showcase} />
      <TrustSection content={content.trust} />
      <AgentTeamSection content={content.agentTeam} />
      <CapabilitySection content={content.capabilities} />
      <PlatformSection content={content.platform} />
      <SuccessStoriesSection content={content.successStories} />
      <PricingSection
        title={content.pricing.title}
        description={content.pricing.description}
        plans={content.pricing.plans}
      />
      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title={content.faq.title} description={content.faq.description} align="center" />
          </Reveal>
          <Reveal delay={0.08} className="mx-auto mt-10 max-w-4xl">
            <FaqAccordion items={content.faq.items} />
          </Reveal>
        </Container>
      </section>
      <CtaSection content={content.cta} />
    </>
  )
}

export default LandingPage
