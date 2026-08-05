import { render, screen } from '@testing-library/react'
import Logo from './Logo'
import { useRouter } from 'next/navigation'

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

describe('Logo', () => {
  it('renders the logo image', () => {
    (useRouter as jest.Mock).mockReturnValue({ push: jest.fn() })
    render(<Logo />)

    const image = screen.getByAltText('Logo')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src') // Next.js Image component handles src transformation
  })
})
