import { Suspense } from 'react';
// import { User } from '@/types/user';
import UsersTable from '@/components/users/UsersTable';
import UsersTableSkeleton from '@/components/users/UsersTableSkeleton';

// async function fetchUsers(): Promise<User[]> {
//   const res = await fetch('https://jsonplaceholder.typicode.com/users', {
//     next: { revalidate: 60 }, // ISR: revalidate every 60s
//   });

//   if (!res.ok) {
//     throw new Error(`Failed to fetch users: ${res.status} ${res.statusText}`);
//   }

//   return res.json();
// }

// async function UsersContent() {
//   const users = await fetchUsers();
//   return <UsersTable users={users} />;
// }

// function UsersError() {
//   return (
//     <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
//       <p className="text-red-600 font-medium">Failed to load users.</p>
//       <p className="text-red-400 text-sm mt-1">
//         Could not reach jsonplaceholder.typicode.com. Please try again later.
//       </p>
//     </div>
//   );
// }

// export default async function UsersPage() {
//   let users: User[];

//   try {
//     users = await fetchUsers();
//   } catch {
//     return (
//       <main className="max-w-4xl mx-auto px-4 py-10">
//         <h1 className="text-2xl font-bold text-gray-900 mb-6">Users</h1>
//         <UsersError />
//       </main>
//     );
//   }

//   return (
//     <main className="max-w-4xl mx-auto px-4 py-10">
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold text-gray-900">Users</h1>
//         <p className="text-sm text-gray-500 mt-1">
//           Fetched from{' '}
//           <code className="bg-gray-100 px-1 rounded text-xs">
//             jsonplaceholder.typicode.com
//           </code>
//         </p>
//       </div>

//       <Suspense fallback={<UsersTableSkeleton />}>
//         <UsersTable users={users} />
//       </Suspense>
//     </main>
//   );
// }

import { User, UserWithStats } from '@/types/user';

async function fetchUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error('Failed to fetch users');
  }

  return res.json();
}

async function getUsersWithStats(): Promise<UserWithStats[]> {
  const users = await fetchUsers();

  return users.map((user) => ({
    ...user,
    totalPosts: 0,
    completedTodos: 0,
    pendingTodos: 0,
  }));
}

export default async function UsersPage() {
  let users: UserWithStats[];

  try {
    users = await getUsersWithStats();
  } catch {
    return <div>Error</div>;
  }

  return <UsersTable users={users} />;
}