import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { deleteNote } from "@/actions/note.action";
import Link from "next/link";

interface NotePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;

  const note = await prisma.note.findUnique({
    where: {
      id,
    },
  });

  if (!note) {
    notFound();
  }

  const deleteNoteWithId = deleteNote.bind(null, id);

  return (
    <div className="p-6">
      <Link href="/notes" className="text-sm text-gray-400 hover:text-blue-500">
        &larr; Back to Notes
      </Link>

      <div className="flex items-center justify-between mt-6">
        <h1 className="text-3xl font-bold">{note.title}</h1>

        <div className="flex items-center gap-3">
          <Link
            href={`/notes/${id}/edit`}
            className="rounded-lg border px-4 py-2
                       hover:border-blue-500"
          >
            Edit
          </Link>

          <form action={deleteNoteWithId}>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-4 py-2
                         text-white hover:bg-red-700"
            >
              Delete
            </button>
          </form>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-2">
        Created: {note.createdAt.toLocaleDateString()}
      </p>

      <div className="mt-6 whitespace-pre-wrap">{note.content}</div>
    </div>
  );
}
