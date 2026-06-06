import Link from "next/link";

export default async function DocsPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Documentation</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold mb-4">Catch-All Route Demo</h2>
        <p className="text-gray-600 mb-6">
          This page demonstrates Next.js catch-all routing <code>[...slug]</code>.
        </p>

        <div className="bg-gray-100 p-6 rounded-md font-mono text-sm">
          <p className="mb-2 text-gray-500">Current URL Path Segments:</p>
          <div className="flex flex-wrap gap-2">
            {slug.map((segment, index) => (
              <span 
                key={index} 
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full border border-blue-200"
              >
                {segment}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-medium mb-3">Try these links:</h3>
          <ul className="space-y-2 text-blue-600 list-disc list-inside">
            <li><Link href={"/docs/api/v1/endpoints" as any} className="hover:underline">/docs/api/v1/endpoints</Link></li>
            <li><Link href={"/docs/getting-started/installation" as any} className="hover:underline">/docs/getting-started/installation</Link></li>
            <li><Link href={"/docs/features/playlists/sharing" as any} className="hover:underline">/docs/features/playlists/sharing</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
