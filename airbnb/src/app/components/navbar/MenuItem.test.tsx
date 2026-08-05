import { render, screen, fireEvent } from '@testing-library/react';
import MenuItem from './MenuItem';

describe('MenuItem Component', () => {
    it('should render the label correctly', () => {
        const mockOnClick = jest.fn();
        render(<MenuItem onClick={mockOnClick} label="Test Label" />);

        expect(screen.getByText('Test Label')).toBeInTheDocument();
    });

    it('should call onClick when clicked', () => {
        const mockOnClick = jest.fn();
        render(<MenuItem onClick={mockOnClick} label="Test Label" />);

        const menuItem = screen.getByText('Test Label');
        fireEvent.click(menuItem);

        expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('should have the correct CSS classes applied', () => {
        const mockOnClick = jest.fn();
        render(<MenuItem onClick={mockOnClick} label="Test Label" />);

        const menuItem = screen.getByText('Test Label');
        expect(menuItem).toHaveClass('px-4 py-3 hover:bg-neutral-100 transition font-semibold');
    });
});
