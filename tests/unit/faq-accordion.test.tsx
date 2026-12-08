import { render, screen } from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import FaqAccordion from '../../src/components/ui/faq-accordion'

const items = [
  { id: 'one', question: 'What is Atoms?', answer: 'An AI product-building platform.' },
  { id: 'two', question: 'Can I build without code?', answer: 'Yes, start from a brief and refine it.' },
]

// FAQ 手风琴交互：展开与收起状态必须可访问。
describe('FaqAccordion', () => {
  it('expands and collapses a question', async () => {
    render(<FaqAccordion items={items} />)

    const firstQuestion = screen.getByRole('button', { name: 'What is Atoms?' })
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'Can I build without code?' }))
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('button', { name: 'Can I build without code?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(screen.getByText('Yes, start from a brief and refine it.')).toBeInTheDocument()
  })
})
