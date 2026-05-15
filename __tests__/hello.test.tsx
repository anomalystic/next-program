import { render, screen } from '@testing-library/react';
import Hello from '@/components/Hello';

describe('Hello component', () => {
  it('renders with default name', () => {
    render(<Hello />);
    expect(screen.getByText('Hello, World!')).toBeInTheDocument();
  });

  it('renders with a custom name', () => {
    render(<Hello name="Next.js" />);
    expect(screen.getByText('Hello, Next.js!')).toBeInTheDocument();
  });

  it('renders the subtitle text', () => {
    render(<Hello />);
    expect(
      screen.getByText('Your Next.js + TypeScript + Tailwind app is running.')
    ).toBeInTheDocument();
  });
});