import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import DashboardPage from '@/pages/DashboardPage'
import { BrowserRouter } from 'react-router-dom'

const renderWithRouter = (ui: React.ReactElement) =>
  render(<BrowserRouter>{ui}</BrowserRouter>)

describe('DashboardPage', () => {
  it('renders main heading', () => {
    renderWithRouter(<DashboardPage />)
    expect(
      screen.getByText('What would you like to build today?')
    ).toBeInTheDocument()
  })

  it('renders Collection section title', () => {
    renderWithRouter(<DashboardPage />)
    expect(screen.getByText('Collection')).toBeInTheDocument()
  })

  it('renders all collection cards', () => {
    renderWithRouter(<DashboardPage />)

    const cards = [
      'Online Shop',
      'Group Gifts',
      'Forms',
      'Recurring Payments',
      'Event Tickets',
      'Custom All-in-One',
    ]

    cards.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument()
    })
  })

  it('renders Fundraiser section and its cards', () => {
    renderWithRouter(<DashboardPage />)

    expect(screen.getByText('Fundraiser')).toBeInTheDocument()
    expect(screen.getByText('Flat Donations')).toBeInTheDocument()
    expect(screen.getByText('Product Sales')).toBeInTheDocument()
    expect(screen.getByText('Activity-based Athon')).toBeInTheDocument()
  })

  it('renders two Pro plan badges', () => {
    renderWithRouter(<DashboardPage />)
    const badges = screen.getAllByText('Pro plan')
    expect(badges.length).toBe(2)
  })

  it('renders all collection cards', () => {
    renderWithRouter(<DashboardPage />)

    const cards = [
      'Online Shop',
      'Group Gifts',
      'Forms',
      'Recurring Payments',
      'Event Tickets',
      'Custom All-in-One',
    ]

    cards.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument()
    })
  })

    it('Group Gifts card should be clickable, others disabled', () => {
    renderWithRouter(<DashboardPage />)

    const groupGift = screen.getByText('Group Gifts')
    const onlineShop = screen.getByText('Online Shop')

    // only Group Gifts should have cursor-pointer
    expect(groupGift.closest('div')?.className).toContain('cursor-pointer')
    expect(onlineShop.closest('div')?.className).toContain('cursor-not-allowed')
  })

  it('clicking Group Gifts triggers window.location change', () => {
    renderWithRouter(<DashboardPage />)

    const groupGift = screen.getByText('Group Gifts')

    // mock location
    const mockLocation = vi.spyOn(window, 'location', 'get')
    mockLocation.mockReturnValue({
      href: '',
      set href(value) {
        this._href = value
      },
    } as any)

    fireEvent.click(groupGift.parentElement!.parentElement!)

    expect((window.location as any)._href).toContain('group-gifts')
  })
})
