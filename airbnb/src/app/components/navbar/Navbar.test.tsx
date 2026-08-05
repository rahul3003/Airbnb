import { render, screen } from '@testing-library/react';
import Navbar from './Navbar';

// Mock useRouter from next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
    };
  },
}));

// Mock next/image since it might cause issues in jsdom environment
jest.mock('next/image', () => {
    return function DummyImage(props: any) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img {...props} alt={props.alt} />;
    };
});


describe('Navbar Component', () => {
    it('renders the Navbar with Logo, Search, and UserMenu components', () => {
        render(<Navbar />);

        // Verify Logo is rendered
        const logo = screen.getByAltText('Logo');
        expect(logo).toBeInTheDocument();

        // Verify Search component is rendered (by checking its text content)
        const anywhereText = screen.getByText('Anywhere');
        const anyWeekText = screen.getByText('Any week');
        const addGuestsText = screen.getByText('Add Guests');
        expect(anywhereText).toBeInTheDocument();
        expect(anyWeekText).toBeInTheDocument();
        expect(addGuestsText).toBeInTheDocument();

        // Verify UserMenu component is rendered (by checking its text content)
        const userMenuText = screen.getByText('Airbnb your home');
        expect(userMenuText).toBeInTheDocument();
    });
});