import { Suspense } from 'react';
import { fetchUsers, fetchAllPosts, fetchAllTodos, computeUserStats } from '@/lib/api';
import UsersTable from '@/components/users/UsersTable';
import UsersTableSkeleton from '@/components/users/UsersTableSkeleton';

export const metadata = {
  title: 'Users',
  description: 'Browse all users with activity stats.',
};

function FetchError() {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
      <p className="text-red-600 font-medium">Failed to load users.</p>
      <p className="text-red-400 text-sm mt-1">Could not reach jsonplaceholder.typicode.com.</p>
    </div>
  );
}

export default async function UsersPage() {
  try {
    const [users, posts, todos] = await Promise.all([
      fetchUsers(),
      fetchAllPosts(),
      fetchAllTodos(),
    ]);
    const enriched = computeUserStats(users, posts, todos);

    return (
      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="text-sm text-gray-500 mt-1">
            {users.length} users · activity from posts &amp; todos
          </p>
        </div>
        <Suspense fallback={<UsersTableSkeleton />}>
          <UsersTable users={enriched} />
        </Suspense>
      </main>
    );
  } catch {
    return (
      <main className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Users</h1>
        <FetchError />
      </main>
    );
  }
}