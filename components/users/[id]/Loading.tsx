export default function Loading() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-4 w-24 bg-gray-200 rounded mb-6"></div>
      <div className="bg-white border border-gray-200 rounded-xl h-96">
        <div className="h-24 bg-gray-50 rounded-t-xl"></div>
        <div className="p-6 space-y-6">
          <div className="h-4 w-1/3 bg-gray-100 rounded"></div>
          <div className="h-20 bg-gray-50 rounded"></div>
        </div>
      </div>
    </div>
  );
}