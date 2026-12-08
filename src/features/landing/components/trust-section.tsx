import { ArrowRight, BookOpen, Github } from 'lucide-react'
import Button from '../../../components/ui/button'
import Container from '../../../components/ui/container'
import Reveal from '../../../components/ui/reveal'
import type { LandingContent } from '../../../types/content'

type TrustSectionProps = {
  content: LandingContent['trust']
}

// 信任区：按官网非对称拼贴组织全球覆盖、社区、研究和开源背书。
function TrustSection({ content }: TrustSectionProps) {
  return (
    <section className="border-y border-white/10 bg-[#202020] py-16 md:py-24">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-medium leading-tight text-text-primary md:text-5xl">
              {content.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-text-muted md:text-base">
              {content.description}
            </p>
          </div>
          <Button to="/builder" size="md">
            Explore Atoms
          </Button>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:grid-rows-[300px_300px_300px]">
          <Reveal className="lg:row-span-2">
            <article className="relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-[18px] bg-[linear-gradient(145deg,#eef6ff_0%,#dceaff_55%,#b6d1ff_100%)] p-7 text-slate-950">
              <div
                className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.9),transparent_35%),linear-gradient(135deg,transparent_40%,rgba(111,151,214,0.16)_40%,rgba(111,151,214,0.16)_42%,transparent_42%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="font-mono text-sm text-blue-700">{content.globalReach.label}</p>
                <p className="mt-4 text-6xl font-semibold tracking-[-0.05em] text-blue-600">
                  {content.globalReach.value}
                </p>
                <p className="mt-4 max-w-xs text-base font-medium leading-6">
                  {content.globalReach.description}
                </p>
                <Button
                  to="/builder"
                  variant="secondary"
                  size="sm"
                  className="mt-6 !bg-white !text-slate-950"
                >
                  Explore Atoms
                </Button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.04}>
            <article className="flex h-full min-h-[260px] flex-col justify-end rounded-[18px] border border-white/5 bg-[#0d0d0d] p-7">
              <p className="text-xs font-medium text-white/45">{content.story.source}</p>
              <h3 className="mt-3 max-w-sm text-xl font-medium leading-7 text-white">
                {content.story.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-white/45">{content.story.description}</p>
              <Button to="/builder" variant="ghost" size="sm" className="mt-5 w-fit px-0 text-white/70">
                See details
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Button>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full min-h-[260px] flex-col justify-between rounded-[18px] border border-white/5 bg-[#303030] p-7">
              <div>
                <p className="text-4xl font-semibold italic tracking-[-0.05em] text-white">
                  {content.community.value}
                </p>
                <h3 className="mt-4 text-lg font-medium text-white">{content.community.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-white/50">
                  {content.community.description}
                </p>
              </div>
              <div className="mt-6 flex -space-x-2" aria-hidden="true">
                {['MK', 'AT', 'SL', 'JR', '...'].map((member, index) => (
                  <span
                    key={member}
                    className={`flex size-9 items-center justify-center rounded-full border-2 border-[#303030] text-[10px] font-semibold text-white ${
                      index === 4 ? 'bg-black text-white/70' : 'bg-gradient-to-br from-slate-400 to-slate-700'
                    }`}
                  >
                    {member}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <article className="h-full min-h-[300px] rounded-[18px] bg-[#eef4ff] p-6 text-slate-950">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-blue-700">{content.papers.title}</p>
                  <h3 className="mt-2 text-2xl font-medium">{content.papers.value}</h3>
                </div>
                <BookOpen className="size-7 text-blue-600" aria-hidden="true" />
              </div>
              <ul className="mt-6 space-y-2">
                {content.papers.items.map((paper, index) => (
                  <li
                    key={paper.id}
                    className="flex items-center gap-3 rounded-full bg-white px-4 py-3 text-sm shadow-sm"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-semibold text-blue-600">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{paper.title}</span>
                    <span className="hidden text-xs text-slate-500 sm:block">{paper.conference}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-2">
            <article className="flex h-full min-h-[240px] flex-col justify-between rounded-[18px] border border-white/5 bg-[#303030] p-7">
              <div className="flex items-center gap-3 text-white">
                <Github className="size-6" aria-hidden="true" />
                <span className="text-xl font-medium">{content.github.label}</span>
              </div>
              <div>
                <p className="text-5xl font-semibold italic tracking-[-0.05em] text-white">
                  {content.github.value}
                </p>
                <p className="mt-3 text-lg font-medium text-white">GitHub stars</p>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/45">{content.github.description}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.14}>
            <article className="flex h-full min-h-[240px] flex-col justify-between rounded-[18px] bg-white p-7 text-slate-950">
              <div>
                <span className="flex size-10 items-center justify-center rounded-full bg-red-500 text-lg font-semibold text-white">
                  P
                </span>
                <p className="mt-6 text-sm font-medium text-slate-500">{content.recognition.label}</p>
              </div>
              <div>
                <p className="text-4xl font-semibold">{content.recognition.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{content.recognition.description}</p>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-12 text-center">
          <p className="text-base text-white/55">Trusted by builders at</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-14 gap-y-5 text-xl font-semibold text-white/28">
            {content.trustedCompanies.map((company) => (
              <span key={company}>{company}</span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default TrustSection
