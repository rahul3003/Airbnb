import { render, screen } from '@testing-library/react';
import Avatar from './Avatar';

describe('Avatar Component', () => {
  it('renders an image with the correct alt text', () => {
    render(<Avatar />);
    const imageElement = screen.getByAltText('Avatar');
    expect(imageElement).toBeInTheDocument();
  });

  it('applies the rounded-full class', () => {
    render(<Avatar />);
    const imageElement = screen.getByAltText('Avatar');
    expect(imageElement).toHaveClass('rounded-full');
  });

  it('has the correct src attribute', () => {
    render(<Avatar />);
    const imageElement = screen.getByAltText('Avatar');
    // In Next.js 14, static image imports or string src attributes
    // get transformed. Since we passed a string src, we can check
    // if the src includes the original path or we can check the
    // underlying static structure if mocked.
    // We'll check if the src contains the placeholder string.
    expect(imageElement.getAttribute('src')).toContain('placeholder.jpg');
  });
});