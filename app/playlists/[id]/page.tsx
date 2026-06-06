import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function PlaylistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const playlistId = parseInt(id);

  if (isNaN(playlistId)) {
    notFound();
  }

  const playlist = await prisma.playlist.findUnique({
    where: { id: playlistId },
  });

  if (!playlist) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link href={"/playlists" as any} className="text-blue-600 hover:underline mb-8 inline-block">
        &larr; Back to Playlists
      </Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-64 flex flex-col items-center justify-center text-white relative">
          <div className="text-7xl mb-4">🎵</div>
          <h1 className="text-4xl font-bold px-6 text-center">{playlist.title}</h1>
        </div>
        
        <div className="p-8">
          <div className="flex justify-between items-center mb-8 pb-8 border-b border-gray-100">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold mb-1">Media Info</p>
              <p className="text-xl text-gray-900">{playlist.media || "No media specified"}</p>
            </div>
            <div className="flex gap-4">
              <Link
                href={`/playlists/${playlist.id}/edit` as any}
                className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition font-medium"
              >
                Edit Details
              </Link>
            </div>
          </div>

          <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <p className="text-lg">No items in this playlist yet.</p>
            <button className="mt-4 text-blue-600 font-medium hover:underline">
              + Add Item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
