import Link from 'next/link';

export default function UserNotFound() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/users" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 mb-8">
        ← Back to list
      </Link>
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
        <p className="text-5xl mb-4">404</p>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">User not found</h2>
        <p className="text-gray-400 text-sm">No user exists with that ID.</p>
      </div>
    </main>
  );
}