'use client';

import Link from 'next/link';
import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function UserDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/users" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 mb-8">
        ← Back to list
      </Link>
      <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
        <p className="text-4xl mb-4">⚠️</p>
        <h2 className="text-lg font-semibold text-red-700 mb-2">Failed to load user</h2>
        <p className="text-red-500 text-sm mb-6">
          Could not fetch user details. The server may be unavailable.
        </p>
        <button
          onClick={reset}
          className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
        >
          Try again
        </button>
      </div>
    </main>
  );
}