"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PlaylistCard({ playlist }: { playlist: any }) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-32 flex items-center justify-center">
        <div className="text-white text-5xl">🎵</div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">
          {playlist.title}
        </h3>
        {playlist.media && (
          <p className="text-gray-600 text-sm mb-4 truncate">
            {playlist.media}
          </p>
        )}
        <div className="flex gap-2 mt-4">
          <Link
            href={`/playlists/${playlist.id}` as any}
            className="flex-1 text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
          >
            View
          </Link>
          <button
            onClick={() => router.push(`/playlists/${playlist.id}/edit`)}
            className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition text-sm"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
