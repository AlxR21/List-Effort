import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href={"/" as any} className="flex items-center gap-2 text-2xl font-bold text-blue-600">
          
          <span>PlaylistHub</span>
        </Link>
        <div className="flex gap-4">
          <Link href={"/playlists" as any} className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2 flex items-center transition">
            Browse
          </Link>
          <Link href={"/docs/api/guide" as any} className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2 flex items-center transition">
            Docs
          </Link>
          <Link href={"/playlists/new" as any} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Create Playlist
          </Link>
        </div>
      </div>
    </nav>
  );
}
