import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { configureApiRuntime } from '../../src/services/api'

describe('API mode indicator', () => {
  afterEach(() => {
    cleanup()
    configureApiRuntime('mock')
  })

  it('shows an explicit configuration error for Real mode without a base URL', async () => {
    configureApiRuntime('real', '')
    const { default: ApiModeIndicator } = await import('../../src/components/ui/api-mode-indicator')

    render(<ApiModeIndicator />)

    expect(screen.getByText('API unavailable')).toBeInTheDocument()
    expect(screen.getByText('VITE_API_BASE_URL is required when API mode is "real".')).toBeInTheDocument()
    expect(screen.queryByText('Mock API · Local demo data')).not.toBeInTheDocument()
  })
})
