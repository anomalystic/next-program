'use client';

import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 mb-8 group cursor-pointer"
    >
      <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
      Back to list
    </button>
  );
}