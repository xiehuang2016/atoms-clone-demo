import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router'
import App from '../../src/app/App'

// 验证 Phase 3 应用壳与首页核心内容。
describe('App', () => {
  it('renders the landing page headline and navigation', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    expect(
      screen.getAllByRole('heading', { name: 'Turn ideas into products that sell' }).length,
    ).toBeGreaterThan(0)
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(screen.getAllByText('What can Atoms build?').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Pricing').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Skip to content' })).toBeInTheDocument()
  })
})
