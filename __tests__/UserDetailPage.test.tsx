import { render, screen } from '@testing-library/react';
import UserDetailError from '@/app/users/[id]/error';
import UserDetailLoading from '@/app/users/[id]/loading';
import UserNotFound from '@/app/users/[id]/not-found';

jest.mock('next/link', () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

describe('UserDetailError', () => {
  it('renders error message and retry button', () => {
    const reset = jest.fn();
    render(<UserDetailError error={new Error('fetch failed')} reset={reset} />);
    expect(screen.getByText(/failed to load user/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to list/i })).toHaveAttribute('href', '/users');
  });

  it('calls reset when retry button is clicked', () => {
    const reset = jest.fn();
    render(<UserDetailError error={new Error('fetch failed')} reset={reset} />);
    screen.getByRole('button', { name: /try again/i }).click();
    expect(reset).toHaveBeenCalledTimes(1);
  });
});

describe('UserDetailLoading', () => {
  it('renders skeleton without crashing', () => {
    const { container } = render(<UserDetailLoading />);
    expect(container.firstChild).toBeInTheDocument();
  });
});

describe('UserNotFound', () => {
  it('renders 404 and back link', () => {
    render(<UserNotFound />);
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText(/user not found/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to list/i })).toHaveAttribute('href', '/users');
  });
});