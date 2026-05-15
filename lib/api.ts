import { User, UserWithStats } from '@/types/user';
import { Post } from '@/types/post';
import { Todo } from '@/types/todo';

const BASE = 'https://jsonplaceholder.typicode.com';
const REVALIDATE = 60;

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { next: { revalidate: REVALIDATE } });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

export async function fetchUsers(): Promise<User[]> {
  return get<User[]>('/users');
}

export async function fetchAllPosts(): Promise<Post[]> {
  return get<Post[]>('/posts');
}

export async function fetchAllTodos(): Promise<Todo[]> {
  return get<Todo[]>('/todos');
}

export async function fetchUser(id: string): Promise<User | null> {
  const res = await fetch(`${BASE}/users/${id}`, { next: { revalidate: REVALIDATE } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GET /users/${id} failed: ${res.status}`);
  return res.json();
}

export async function fetchUserPosts(userId: string): Promise<Post[]> {
  return get<Post[]>(`/posts?userId=${userId}`);
}

export async function fetchUserTodos(userId: string): Promise<Todo[]> {
  return get<Todo[]>(`/todos?userId=${userId}`);
}

export function computeUserStats(
  users: User[],
  posts: Post[],
  todos: Todo[]
): UserWithStats[] {
  return users.map((user) => {
    const userTodos = todos.filter((t) => t.userId === user.id);
    return {
      ...user,
      totalPosts: posts.filter((p) => p.userId === user.id).length,
      completedTodos: userTodos.filter((t) => t.completed).length,
      pendingTodos: userTodos.filter((t) => !t.completed).length,
    };
  });
}