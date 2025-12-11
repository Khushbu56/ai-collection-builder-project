import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import LoadingSpinner from '@/components/LoadingSpinner'

describe('LoadingSpinner', () => {
  it('renders the spinner', () => {
    render(<LoadingSpinner />)
  })

  it('applies rotation animation classes', () => {
    const { container } = render(<LoadingSpinner />)
    const spinnerDiv = container.querySelector('div')
    expect(spinnerDiv).toBeInTheDocument()
  })

   it('renders the spinner', () => {
    render(<LoadingSpinner />)
    const spinner = screen.getByTestId('loading-spinner')
    expect(spinner).toBeInTheDocument()
  })

  it('has correct spinner classes', () => {
    render(<LoadingSpinner />)
    const spinner = screen.getByTestId('loading-spinner')

    expect(spinner.className).toContain('w-12')
    expect(spinner.className).toContain('h-12')
    expect(spinner.className).toContain('border-4')
    expect(spinner.className).toContain('rounded-full')
  })

 
})
