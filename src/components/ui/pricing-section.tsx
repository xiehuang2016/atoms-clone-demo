import { useState } from 'react'
import { Check } from 'lucide-react'
import Button from './button'
import Container from './container'
import Reveal from './reveal'
import SectionHeading from './section-heading'
import type { PricingPlan } from '../../types/content'

type PricingSectionProps = {
  title: string
  description?: string
  plans: PricingPlan[]
  className?: string
}

// Pricing 区块：支持 Yearly/Monthly 切换，四列桌面布局。
function PricingSection({ title, description, plans, className = '' }: PricingSectionProps) {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly')

  return (
    <section id="pricing" className={`scroll-mt-20 py-16 md:py-24 ${className}`}>
      <Container>
        <Reveal>
          <SectionHeading title={title} description={description} align="center" />
        </Reveal>

        <Reveal delay={0.08} className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1">
            <button
              type="button"
              className={`h-9 rounded-full px-4 text-sm font-medium transition-colors ${billingPeriod === 'yearly' ? 'bg-brand-500 text-white' : 'text-white/70 hover:text-white'}`}
              onClick={() => setBillingPeriod('yearly')}
              aria-pressed={billingPeriod === 'yearly'}
            >
              Yearly
            </button>
            <button
              type="button"
              className={`h-9 rounded-full px-4 text-sm font-medium transition-colors ${billingPeriod === 'monthly' ? 'bg-brand-500 text-white' : 'text-white/70 hover:text-white'}`}
              onClick={() => setBillingPeriod('monthly')}
              aria-pressed={billingPeriod === 'monthly'}
            >
              Monthly
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, index) => {
            const price = billingPeriod === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice

            return (
              <Reveal key={plan.id} delay={index * 0.06} className="h-full">
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-[18px] border transition-colors ${
                    plan.highlighted
                      ? 'border-brand-500/70 bg-[linear-gradient(165deg,rgba(66,103,255,0.22),rgba(24,24,26,0.96)_42%)]'
                      : 'border-white/10 bg-[#272727] hover:border-white/20'
                  }`}
                >
                  {plan.badge ? (
                    <div className="absolute right-4 top-4 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-semibold text-white">
                      {plan.badge}
                    </div>
                  ) : null}

                  <div className="border-b border-white/10 p-6">
                    <h3 className="text-xl font-medium text-text-primary">{plan.name}</h3>
                    <p className="mt-2 min-h-10 text-sm leading-6 text-text-muted">{plan.description}</p>
                    <div className="mt-6 flex items-baseline gap-1">
                      <span className="text-4xl font-semibold tracking-[-0.04em] text-text-primary">
                        {price === null ? 'Custom' : `$${price}`}
                      </span>
                      {price !== null ? <span className="text-sm text-text-muted">/ month</span> : null}
                    </div>
                    <p className="mt-1 text-xs text-white/35">
                      {price === null ? 'Talk to the team about capacity' : `Billed ${billingPeriod}`}
                    </p>
                    <p className="mt-5 text-sm font-medium text-white/75">{plan.credits}</p>
                    <Button
                      className="mt-5 w-full"
                      variant={plan.highlighted ? 'primary' : 'secondary'}
                      to="/builder"
                    >
                      {plan.cta}
                    </Button>
                  </div>

                  <ul className="space-y-0 px-6 py-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 border-b border-white/8 py-3 text-sm leading-5 text-text-muted last:border-b-0"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-white/35">
          This Demo uses mock limits. No payment is collected and no real credits are consumed.
        </p>
      </Container>
    </section>
  )
}

export default PricingSection
