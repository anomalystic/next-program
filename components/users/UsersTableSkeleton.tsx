export default function UsersTableSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="mb-4 h-10 w-72 bg-gray-200 rounded-lg" />
      <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-6 py-3 flex gap-16">
          <div className="h-4 w-16 bg-gray-300 rounded" />
          <div className="h-4 w-16 bg-gray-300 rounded" />
          <div className="h-4 w-16 bg-gray-300 rounded" />
        </div>
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="bg-white border-t border-gray-100 px-6 py-4 flex gap-8 items-center">
            <div className="h-4 bg-gray-200 rounded w-32" />
            <div className="h-4 bg-gray-200 rounded w-44" />
            <div className="h-4 bg-gray-200 rounded w-28" />
          </div>
        ))}
      </div>
    </div>
  );
}