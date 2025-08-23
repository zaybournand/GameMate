// src/app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-6xl font-bold mb-4">GameMate</h1>
      <p className="text-xl text-center mb-8 max-w-lg">
        Find a friend to play games with. Connect with gamers who share your interests and playstyle.
      </p>
      <Link href="/matches">
        <button className="px-8 py-4 text-xl font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors duration-300">
          Start Searching
        </button>
      </Link>
    </div>
  );
}