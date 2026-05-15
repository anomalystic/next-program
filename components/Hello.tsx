'use client';

interface HelloProps {
  name?: string;
}

export default function Hello({ name = 'World' }: HelloProps) {
  return (
    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
      <h1 className="text-2xl font-bold text-blue-900">Hello, {name}!</h1>
      <p className="mt-1 text-blue-700">Your Next.js + TypeScript + Tailwind app is running.</p>
    </div>
  );
}