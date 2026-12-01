import Link from "next/link";

export default function NotFound() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-5xl font-bold">404</h1>

      <h2 className="text-xl font-semibold mt-4">Note not found</h2>

      <p className="text-gray-400 mt-2">
        This note may have been deleted or does not exist.
      </p>

      <Link
        href="/notes"
        className="inline-block mt-6 rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Back to Notes
      </Link>
    </div>
  );
}
