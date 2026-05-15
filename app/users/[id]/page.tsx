import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchUser } from '@/lib/api';
import BackButton from '@/components/ui/BackButton';
import PostsSection from './PostsSection';
import TodosSection from './TodosSection';

interface PageProps {
  params: Promise<{ id: string }>;
}

function SectionSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="mt-6 animate-pulse">
      <div className="h-4 w-20 bg-gray-200 rounded mb-3" />
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-14 bg-gray-100 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-gray-100 last:border-0">
      <dt className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wide text-gray-400">{label}</dt>
      <dd className="mt-0.5 sm:mt-0 text-gray-800 text-sm break-all">{value}</dd>
    </div>
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const user = await fetchUser(id);
    if (!user) return { title: 'User not found' };
    return {
      title: `${user.name} — Users`,
      description: `${user.name} works at ${user.company.name}. ${user.company.catchPhrase}`,
      openGraph: { title: user.name, description: user.company.catchPhrase },
    };
  } catch {
    return { title: 'User not found' };
  }
}

export default async function UserDetailPage({ params }: PageProps) {
  const { id } = await params;
  const numId = Number(id);
  if (!Number.isFinite(numId) || numId < 1) notFound();

  const user = await fetchUser(id);
  if (!user) notFound();

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <BackButton />

      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xl select-none shrink-0">
          {user.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 truncate">{user.name}</h1>
          <p className="text-sm text-gray-500">@{user.username}</p>
        </div>
      </div>

      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Contact</h2>
        <dl>
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Phone" value={user.phone} />
          <InfoRow label="Website" value={user.website} />
        </dl>
        <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer"
          className="mt-3 inline-block text-xs text-blue-600 hover:underline">
          Visit {user.website} ↗
        </a>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Company</h2>
        <dl>
          <InfoRow label="Name" value={user.company.name} />
          <InfoRow label="Catchphrase" value={user.company.catchPhrase} />
          <InfoRow label="Business" value={user.company.bs} />
        </dl>
      </section>

      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Address</h2>
        <dl>
          <InfoRow label="Street" value={`${user.address.street}, ${user.address.suite}`} />
          <InfoRow label="City" value={user.address.city} />
          <InfoRow label="Zipcode" value={user.address.zipcode} />
        </dl>
      </section>

      <Suspense fallback={<SectionSkeleton rows={5} />}>
        <PostsSection userId={id} />
      </Suspense>

      <Suspense fallback={<SectionSkeleton rows={4} />}>
        <TodosSection userId={id} />
      </Suspense>
    </main>
  );
}