export default function UserDetailLoading() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-4 w-24 bg-gray-200 rounded mb-8" />
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-full bg-gray-200 shrink-0" />
        <div className="space-y-2">
          <div className="h-6 w-44 bg-gray-200 rounded" />
          <div className="h-4 w-24 bg-gray-200 rounded" />
        </div>
      </div>
      {[3, 3, 3].map((rows, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
          <div className="h-3 w-20 bg-gray-200 rounded mb-4" />
          {Array.from({ length: rows }).map((_, j) => (
            <div key={j} className="flex gap-4 py-3 border-b border-gray-100 last:border-0">
              <div className="h-4 w-20 bg-gray-200 rounded shrink-0" />
              <div className="h-4 bg-gray-200 rounded flex-1" />
            </div>
          ))}
        </div>
      ))}
    </main>
  );
}