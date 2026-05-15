import Link from 'next/link';
import { User } from '@/types/user';

export default function UserDetailCard({ user }: { user: User }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 p-6">
        <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
        <p className="text-gray-500 text-lg">@{user.username}</p>
      </div>

      <div className="p-6 space-y-8">
        <section>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Contact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div><p className="text-gray-500">Email</p><p className="font-medium">{user.email}</p></div>
            <div><p className="text-gray-500">Phone</p><p className="font-medium">{user.phone}</p></div>
            <div className="sm:col-span-2">
              <p className="text-gray-500">Website</p>
              <a href={`https://${user.website}`} target="_blank" className="text-blue-600 hover:underline">{user.website}</a>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-gray-100 pt-6">
          <section>
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Company</h2>
            <p className="font-bold">{user.company.name}</p>
          </section>
          <section>
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Address</h2>
            <address className="not-italic text-sm text-gray-700">
              {user.address.street}, {user.address.suite}<br />
              {user.address.city}, {user.address.zipcode}
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}