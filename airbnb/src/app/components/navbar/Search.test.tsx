import { render, screen } from '@testing-library/react'
import Search from './Search'

describe('Search', () => {
    it('renders the search component', () => {
        render(<Search />)
        expect(screen.getByText('Anywhere')).toBeInTheDocument()
        expect(screen.getByText('Any week')).toBeInTheDocument()
        expect(screen.getByText('Add Guests')).toBeInTheDocument()
    })
})
