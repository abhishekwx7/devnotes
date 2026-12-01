export default function Loading() {
  return (
    <div className="p-6 animate-pulse">
      <div className="h-8 w-40 rounded bg-zinc-800 mb-6" />

      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="border border-zinc-800 rounded-lg p-4">
            <div className="h-6 w-1/2 bg-zinc-800 rounded mb-4" />
            <div className="h-4 w-full bg-zinc-800 rounded mb-2" />
            <div className="h-4 w-2/3 bg-zinc-800 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
