"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold text-red-500">Something went wrong</h2>

      <p className="text-gray-400 mt-2">Unable to load your notes.</p>

      <button
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Try Again
      </button>
    </div>
  );
}
