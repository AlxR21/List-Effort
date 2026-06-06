"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewPlaylistPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [media, setMedia] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/playlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, media }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create playlist");
      }

      router.push("/playlists");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="mb-8">
        <Link href={"/playlists" as any} className="text-blue-600 hover:underline mb-4 inline-block">
          &larr; Back to Playlists
        </Link>
        <h1 className="text-4xl font-bold text-white-400">Create New Playlist</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-black rounded-lg shadow-md p-6">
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
            placeholder="My Awesome Playlist"
            required
          />
        </div>

        <div className="mb-8">
          <label htmlFor="media" className="block text-sm font-medium text-white-700 mb-2">
            Media (Optional)
          </label>
          <input
            type="text"
            id="media"
            value={media}
            onChange={(e) => setMedia(e.target.value)}
            className="w-full px-4 py-2 text-white-500 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="Type of media (e.g., Music, Videos)"
          />
        </div>

        <div className="flex justify-end gap-4">
          <Link
            href={"/playlists" as any}
            className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Creating..." : "Create Playlist"}
          </button>
        </div>
      </form>
    </div>
  );
}
