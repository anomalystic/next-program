import { computeUserStats } from '@/lib/api';
import { User } from '@/types/user';
import { Post } from '@/types/post';
import { Todo } from '@/types/todo';

const baseUser: User = {
  id: 1, name: 'Alice', username: 'alice', email: 'alice@test.com',
  website: 'alice.dev', phone: '123',
  address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } },
  company: { name: '', catchPhrase: '', bs: '' },
};

const posts: Post[] = [
  { userId: 1, id: 1, title: 'Post 1', body: '' },
  { userId: 1, id: 2, title: 'Post 2', body: '' },
  { userId: 2, id: 3, title: 'Post 3', body: '' },
];

const todos: Todo[] = [
  { userId: 1, id: 1, title: 'Todo 1', completed: true },
  { userId: 1, id: 2, title: 'Todo 2', completed: false },
  { userId: 1, id: 3, title: 'Todo 3', completed: false },
];

describe('computeUserStats', () => {
  it('counts posts per user correctly', () => {
    const [result] = computeUserStats([baseUser], posts, todos);
    expect(result.totalPosts).toBe(2);
  });

  it('counts completed todos correctly', () => {
    const [result] = computeUserStats([baseUser], posts, todos);
    expect(result.completedTodos).toBe(1);
  });

  it('counts pending todos correctly', () => {
    const [result] = computeUserStats([baseUser], posts, todos);
    expect(result.pendingTodos).toBe(2);
  });

  it('returns zero stats for a user with no activity', () => {
    const newUser: User = { ...baseUser, id: 99 };
    const [result] = computeUserStats([newUser], posts, todos);
    expect(result.totalPosts).toBe(0);
    expect(result.completedTodos).toBe(0);
    expect(result.pendingTodos).toBe(0);
  });
});