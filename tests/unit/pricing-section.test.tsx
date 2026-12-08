import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { fireEvent } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PricingSection from '../../src/components/ui/pricing-section'

const plans = [
  {
    id: 'free',
    name: 'Free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Core workflow',
    features: ['Core builder features'],
    cta: 'Get Started',
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 20,
    yearlyPrice: 10,
    description: 'Founders',
    features: ['More projects'],
    cta: 'Get Started',
    highlighted: true,
  },
]

// Pricing 切换：价格必须随计费周期变化。
describe('PricingSection', () => {
  it('switches between yearly and monthly pricing', async () => {
    render(
      <MemoryRouter>
        <PricingSection title="Pricing" plans={plans} />
      </MemoryRouter>,
    )

    expect(screen.getByText('$10')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Monthly' }))
    expect(screen.getByText('$20')).toBeInTheDocument()
  })
})
