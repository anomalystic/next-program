'use client';

import { useMemo, useTransition } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { UserWithStats } from '@/types/user';

type SortField = 'name' | 'email' | 'website' | 'posts' | 'completed' | 'pending';
type SortDir = 'asc' | 'desc';
type FilterPreset = 'all' | 'has-pending' | 'no-completed' | 'most-active';

const FILTERS: { value: FilterPreset; label: string }[] = [
  { value: 'all', label: 'All users' },
  { value: 'has-pending', label: 'Has pending' },
  { value: 'no-completed', label: 'None completed' },
  { value: 'most-active', label: '5+ posts' },
];

const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
  { value: 'posts', label: 'Most posts' },
  { value: 'pending', label: 'Most pending' },
  { value: 'completed', label: 'Most completed' },
];

export default function UsersTable({ users }: { users: UserWithStats[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const q = searchParams.get('q') ?? '';
  const sortField = (searchParams.get('sort') ?? 'name') as SortField;
  const sortDir = (searchParams.get('dir') ?? 'asc') as SortDir;
  const filter = (searchParams.get('filter') ?? 'all') as FilterPreset;

  function updateParams(updates: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(updates)) {
      v ? params.set(k, v) : params.delete(k);
    }
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }

  function handleSort(field: SortField) {
    updateParams({
      sort: field,
      dir: field === sortField && sortDir === 'asc' ? 'desc' : 'asc',
    });
  }

  const filtered = useMemo(() => {
    const lq = q.toLowerCase();
    return [...users]
      .filter((u) => {
        const matchSearch =
          !lq ||
          u.name.toLowerCase().includes(lq) ||
          u.email.toLowerCase().includes(lq);
        const matchFilter =
          filter === 'all' ? true :
          filter === 'has-pending' ? u.pendingTodos > 0 :
          filter === 'no-completed' ? u.completedTodos === 0 :
          filter === 'most-active' ? u.totalPosts >= 5 : true;
        return matchSearch && matchFilter;
      })
      .sort((a, b) => {
        const nums = (f: SortField) =>
          f === 'posts' ? [a.totalPosts, b.totalPosts] :
          f === 'completed' ? [a.completedTodos, b.completedTodos] :
          f === 'pending' ? [a.pendingTodos, b.pendingTodos] : null;

        const n = nums(sortField);
        if (n) return sortDir === 'asc' ? n[0] - n[1] : n[1] - n[0];

        const av = (a[sortField as 'name' | 'email' | 'website'] ?? '').toLowerCase();
        const bv = (b[sortField as 'name' | 'email' | 'website'] ?? '').toLowerCase();
        if (av < bv) return sortDir === 'asc' ? -1 : 1;
        if (av > bv) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
  }, [users, q, sortField, sortDir, filter]);

  function SortTh({ field, children }: { field: SortField; children: React.ReactNode }) {
    const active = sortField === field;
    return (
      <th
        scope="col"
        onClick={() => handleSort(field)}
        className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none transition-colors whitespace-nowrap"
      >
        {children}
        <span className={`ml-1 ${active ? 'text-blue-500' : 'text-gray-300'}`}>
          {active ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
        </span>
      </th>
    );
  }

  return (
    <div>
      {/* Search */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by name or email…"
          value={q}
          onChange={(e) => updateParams({ q: e.target.value })}
          className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
        />
      </div>

      {/* Filters + mobile sort */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => updateParams({ filter: f.value })}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === f.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
        <div className="sm:hidden ml-auto flex items-center gap-1">
          <label className="text-xs text-gray-500">Sort:</label>
          <select
            value={`${sortField}-${sortDir}`}
            onChange={(e) => {
              const [f, d] = e.target.value.split('-');
              updateParams({ sort: f, dir: d });
            }}
            className="text-xs border border-gray-200 rounded px-2 py-1"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={`${o.value}-asc`} value={`${o.value}-asc`}>{o.label} ↑</option>
            ))}
            {SORT_OPTIONS.map((o) => (
              <option key={`${o.value}-desc`} value={`${o.value}-desc`}>{o.label} ↓</option>
            ))}
          </select>
        </div>
      </div>

      {(q || filter !== 'all') && (
        <p className="text-xs text-gray-400 mb-2">
          {filtered.length} of {users.length} users
          {q && <> matching &quot;{q}&quot;</>}
        </p>
      )}

      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <SortTh field="name">Name</SortTh>
              <SortTh field="email">Email</SortTh>
              <SortTh field="website">Website</SortTh>
              <SortTh field="posts">Posts</SortTh>
              <SortTh field="completed">✓ Done</SortTh>
              <SortTh field="pending">⏳ Pending</SortTh>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                  No users match —{' '}
                  <button onClick={() => updateParams({ q: '', filter: 'all' })} className="text-blue-500 hover:underline">
                    clear filters
                  </button>
                </td>
              </tr>
            ) : (
              filtered.map((user) => (
                <tr key={user.id} className="hover:bg-blue-50 transition-colors cursor-pointer group">
                  <td className="px-4 py-3 font-medium text-gray-900 max-w-[160px]">
                    <Link href={`/users/${user.id}`} className="block truncate group-hover:text-blue-700">{user.name}</Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600 max-w-[180px]">
                    <Link href={`/users/${user.id}`} className="block truncate">{user.email}</Link>
                  </td>
                  <td className="px-4 py-3 text-blue-600 max-w-[130px]">
                    <Link href={`/users/${user.id}`} className="block truncate">{user.website}</Link>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Link href={`/users/${user.id}`} className="block">
                      <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">{user.totalPosts}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Link href={`/users/${user.id}`} className="block">
                      <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">{user.completedTodos}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Link href={`/users/${user.id}`} className="block">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                        user.pendingTodos > 5 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>{user.pendingTodos}</span>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            <p>No users match.</p>
            <button onClick={() => updateParams({ q: '', filter: 'all' })} className="mt-2 text-sm text-blue-500 hover:underline">
              Clear filters
            </button>
          </div>
        ) : (
          filtered.map((user) => (
            <Link
              key={user.id}
              href={`/users/${user.id}`}
              className="block bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
            >
              <p className="font-semibold text-gray-900 truncate">{user.name}</p>
              <p className="text-sm text-gray-500 truncate mt-0.5">{user.email}</p>
              <p className="text-sm text-blue-500 truncate">{user.website}</p>
              <div className="mt-3 pt-3 border-t border-gray-100 flex gap-3 text-xs">
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">📝 {user.totalPosts} posts</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">✓ {user.completedTodos}</span>
                <span className={`px-2 py-1 rounded-full ${user.pendingTodos > 5 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  ⏳ {user.pendingTodos}
                </span>
              </div>
            </Link>
          ))
        )}
      </div>

      <p className="mt-3 text-xs text-gray-400 text-right">
        {filtered.length} of {users.length} users · click a row for details
      </p>
    </div>
  );
}