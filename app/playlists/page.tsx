import prisma from "@/lib/prisma";
import Link from "next/link";
import PlaylistCard from "../components/PlaylistCard";

export default async function PlaylistsPage() {
  const playlists = await prisma.playlist.findMany({
    orderBy: { id: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gray-900">All Playlists</h1>
          <p className="text-gray-600">
            {playlists.length} total playlist{playlists.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link
          href={"/playlists/new" as any}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Create New
        </Link>
      </div>

      {playlists.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-500 text-lg mb-4">No playlists found</p>
          <Link
            href={"/playlists/new" as any}
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Create Your First Playlist
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </div>
  );
}
