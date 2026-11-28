import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <p className="text-7xl font-bold text-cyan-400 mb-4">404</p>
      <h1 className="text-2xl font-semibold mb-3">Page not found</h1>
      <p className="text-white/70 mb-8">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 transition-colors duration-500"
      >
        Back to Home
      </Link>
    </main>
  );
}