"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditPlaylistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);
  
  const [title, setTitle] = useState("");
  const [media, setMedia] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        const res = await fetch(`/api/playlists/${id}`);
        if (!res.ok) {
          if (res.status === 404) router.push("/404");
          throw new Error("Failed to load playlist");
        }
        const data = await res.json();
        setTitle(data.title);
        setMedia(data.media || "");
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsFetching(false);
      }
    };
    fetchPlaylist();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch(`/api/playlists/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, media }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update playlist");
      }

      router.push(`/playlists/${id}`);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this playlist? This action cannot be undone.")) return;
    
    setIsLoading(true);
    try {
      const res = await fetch(`/api/playlists/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete playlist");

      router.push("/playlists");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return <div className="max-w-2xl mx-auto px-4 py-16 text-center">Loading playlist...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="mb-8">
          <Link href={`/playlists/${id}` as any} className="text-blue-600 hover:underline mb-4 inline-block">
          &larr; Back to Playlist
        </Link>
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-white-900">Edit Playlist</h1>
          <button
            onClick={handleDelete}
            disabled={isLoading}
            className="text-red-600 hover:text-red-800 font-medium transition disabled:opacity-50"
          >
            Delete Playlist
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="mb-6">
          <label htmlFor="title" className="block text-sm font-medium text-white-700 mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 text-white-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            required
          />
        </div>

        <div className="mb-8">
          <label htmlFor="media" className="block text-sm font-medium text-gray-700 mb-2">
            Media (Optional)
          </label>
          <input
            type="text"
            id="media"
            value={media}
            onChange={(e) => setMedia(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          />
        </div>

        <div className="flex justify-end gap-4">
          <Link
            href={`/playlists/${id}` as any}
            className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
