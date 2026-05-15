import { render, screen, within } from '@testing-library/react';
import UsersTable from '@/components/users/UsersTable';
import { UserWithStats } from '@/types/user';

let mockSearchParams = new URLSearchParams();

jest.mock('next/navigation', () => ({
  useSearchParams: () => mockSearchParams,
  useRouter: () => ({ replace: jest.fn() }),
  usePathname: () => '/users',
}));

beforeEach(() => {
  mockSearchParams = new URLSearchParams();
});

const mockUsers: UserWithStats[] = [
  {
    id: 1, name: 'Alice Smith', username: 'alice', email: 'alice@example.com',
    website: 'alice.dev', phone: '123',
    address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } },
    company: { name: '', catchPhrase: '', bs: '' },
    totalPosts: 10, completedTodos: 8, pendingTodos: 2,
  },
  {
    id: 2, name: 'Bob Jones', username: 'bob', email: 'bob@example.com',
    website: 'bob.dev', phone: '456',
    address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } },
    company: { name: '', catchPhrase: '', bs: '' },
    totalPosts: 3, completedTodos: 0, pendingTodos: 10,
  },
  {
    id: 3, name: 'Carol White', username: 'carol', email: 'carol@test.org',
    website: 'carol.io', phone: '789',
    address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } },
    company: { name: '', catchPhrase: '', bs: '' },
    totalPosts: 7, completedTodos: 5, pendingTodos: 6,
  },
];

function getTable() { return screen.getByRole('table'); }

describe('UsersTable', () => {
  it('renders all users by default', () => {
    render(<UsersTable users={mockUsers} />);
    expect(within(getTable()).getAllByRole('row')).toHaveLength(mockUsers.length + 1);
  });

  it('renders activity columns', () => {
    render(<UsersTable users={mockUsers} />);
    expect(screen.getByRole('columnheader', { name: /posts/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /done/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /pending/i })).toBeInTheDocument();
  });

  it('filters users by name via URL param', () => {
    mockSearchParams = new URLSearchParams('q=alice');
    render(<UsersTable users={mockUsers} />);
    expect(within(getTable()).getByText('Alice Smith')).toBeInTheDocument();
    expect(within(getTable()).queryByText('Bob Jones')).not.toBeInTheDocument();
  });

  it('filters users by email via URL param', () => {
    mockSearchParams = new URLSearchParams('q=test.org');
    render(<UsersTable users={mockUsers} />);
    expect(within(getTable()).getByText('Carol White')).toBeInTheDocument();
    expect(within(getTable()).queryByText('Alice Smith')).not.toBeInTheDocument();
  });

  it('shows empty state and clear button when no results', () => {
    mockSearchParams = new URLSearchParams('q=zzznomatch');
    render(<UsersTable users={mockUsers} />);
    expect(screen.getAllByText(/no users match/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/clear filter/i).length).toBeGreaterThanOrEqual(1);
  });

  it('sorts by name descending via URL param', () => {
    mockSearchParams = new URLSearchParams('sort=name&dir=desc');
    render(<UsersTable users={mockUsers} />);
    const rows = within(getTable()).getAllByRole('row').slice(1);
    expect(rows[0]).toHaveTextContent('Carol White');
    expect(rows[2]).toHaveTextContent('Alice Smith');
  });

  it('filters no-completed preset to show only users with 0 completed', () => {
    mockSearchParams = new URLSearchParams('filter=no-completed');
    render(<UsersTable users={mockUsers} />);
    expect(within(getTable()).getByText('Bob Jones')).toBeInTheDocument();
    expect(within(getTable()).queryByText('Alice Smith')).not.toBeInTheDocument();
  });

  it('renders filter preset buttons', () => {
    render(<UsersTable users={mockUsers} />);
    expect(screen.getByRole('button', { name: /has pending/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /none completed/i })).toBeInTheDocument();
  });
});