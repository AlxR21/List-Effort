import Link from "next/link";


export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-8">
        <div className="text-[120px] leading-none font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          404
        </div>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h2>
      <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
        Oops! The page you're looking for seems to have wandered off or doesn't exist.
      </p>
      <Link 
        href={"/" as any}
        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-md hover:shadow-lg inline-flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Return to Home
      </Link>
    </div>
  );
}
