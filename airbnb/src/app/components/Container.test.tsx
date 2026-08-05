import { render, screen } from '@testing-library/react';
import Container from './Container';

describe('Container Component', () => {
  it('renders children correctly', () => {
    render(
      <Container>
        <div data-testid="child-element">Test Child</div>
      </Container>
    );

    const child = screen.getByTestId('child-element');
    expect(child).toBeInTheDocument();
    expect(child).toHaveTextContent('Test Child');
  });

  it('applies the correct styling classes', () => {
    render(
      <Container>
        <div>Content</div>
      </Container>
    );

    // We can query the parent of the child which is the wrapper component
    const containerElement = screen.getByText('Content').parentElement;

    expect(containerElement).toHaveClass('max-w-[2520px]');
    expect(containerElement).toHaveClass('mx-auto');
    expect(containerElement).toHaveClass('xl:px-20');
    expect(containerElement).toHaveClass('md:px-10');
    expect(containerElement).toHaveClass('sm:px-2');
    expect(containerElement).toHaveClass('px-4');
  });
});
