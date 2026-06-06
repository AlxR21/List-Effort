import prisma from "@/lib/prisma";
import Link from "next/link";
import PlaylistCard from "./components/PlaylistCard";

export default async function Home() {
  const playlists = await prisma.playlist.findMany({
    orderBy: { id: "desc" },
  });

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Create & Share Playlists</h1>
          <p className="text-xl opacity-90 mb-8">
            Organize your favorite content into beautiful, shareable playlists
          </p>
          <Link href={"/playlists" as any} className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Get Started
          </Link>
        </div>
      </section>

      {/* Playlists Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900">
              Recent Playlists
            </h2>
            <p className="text-gray-600">
              {playlists.length} playlist{playlists.length !== 1 ? "s" : ""} created
            </p>
          </div>
          <Link href={"/playlists" as any} className="text-blue-600 font-medium hover:underline">
            View All →
          </Link>
        </div>

        {playlists.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">No playlists yet</p>
            <Link href={"/playlists/new" as any} className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Create Your First Playlist
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playlists.slice(0, 3).map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
