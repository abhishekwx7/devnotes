import { prisma } from "../../../../lib/prisma";
import { notFound } from "next/navigation";
import { updateNote } from "@/actions/note.action";
import Link from "next/link";

interface EditNotePage {
  params: Promise<{ id: string }>;
}

export default async function EditNotePage({ params }: EditNotePage) {
  const { id } = await params;

  const note = await prisma.note.findUnique({
    where: {
      id,
    },
  });

  if (!note) {
    notFound();
  }

  const updateNoteWithId = updateNote.bind(null, id);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Edit Note</h1>

      <form action={updateNoteWithId} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            defaultValue={note.title}
            required
            className="w-full rounded-lg border border-zinc-700 bg-transparent p-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-2">
            Content
          </label>

          <textarea
            name="content"
            id="content"
            defaultValue={note.content}
            rows={8}
            required
            className="w-full rounded-lg border border-zinc-700 bg-transparent p-3 outline-none focus:border-blue-500"
          ></textarea>
        </div>

        <div className="flex justify-end gap-3">
          <Link href={`/notes/${id}`} className="rounded-lg border px-4 py-2">
            Cancel
          </Link>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
