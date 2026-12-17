import type { ReactElement } from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { COWRITES } from '../data/cowrites'
import { CREDITS } from '../data/credits'
import Credits from '../pages/Credits'

const renderWithRouter = (ui: ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('Credits page', () => {
  it('renders the Released Co-Writes section heading', () => {
    renderWithRouter(<Credits />)
    expect(screen.getByText('Released Co-Writes')).toBeInTheDocument()
  })

  it('renders the Production Credits section heading', () => {
    renderWithRouter(<Credits />)
    expect(screen.getByText('Production Credits')).toBeInTheDocument()
  })

  it('renders a known co-write entry', () => {
    renderWithRouter(<Credits />)
    expect(screen.getByText(COWRITES[0].artist)).toBeInTheDocument()
    expect(screen.getByText(COWRITES[0].song)).toBeInTheDocument()
  })

  it('renders a known production credit entry', () => {
    renderWithRouter(<Credits />)
    const spotifyCredit = CREDITS.find((entry) => entry.spotify) ?? CREDITS[0]
    expect(screen.getByText(spotifyCredit.artist)).toBeInTheDocument()
    expect(screen.getByText(spotifyCredit.project)).toBeInTheDocument()
  })

  it('renders the role legend', () => {
    renderWithRouter(<Credits />)
    expect(screen.getByText(/P = Producer/i)).toBeInTheDocument()
  })

  it('renders column headers for co-writes table', () => {
    renderWithRouter(<Credits />)
    const artistHeaders = screen.getAllByText('Artist')
    expect(artistHeaders.length).toBeGreaterThanOrEqual(1)
    const songHeaders = screen.getAllByText('Song')
    expect(songHeaders.length).toBeGreaterThanOrEqual(1)
  })

  it('renders Year and Role columns for both tables', () => {
    renderWithRouter(<Credits />)
    expect(screen.getAllByRole('columnheader', { name: 'Year' })).toHaveLength(2)
    expect(screen.getAllByRole('columnheader', { name: 'Role' })).toHaveLength(2)
  })

  it('shows the year next to a dated credit', () => {
    renderWithRouter(<Credits />)
    const dated = CREDITS.find((entry) => entry.year)!
    const row = screen.getByText(dated.project).closest('tr')!
    expect(row).toHaveTextContent(String(dated.year))
    expect(row).toHaveTextContent(dated.role)
  })
})
