// src/components/Header.tsx

import Link from 'next/link';

export default function Header() {
  const isLoggedIn = true; // Placeholder for now - you'll implement real auth state later

  return (
    <header className="bg-gray-800 text-white p-4 fixed w-full top-0 z-10">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          GameMate
        </Link>
        <div className="space-x-4">
          {isLoggedIn ? (
            <>
              <Link href="/matches" className="text-gray-300 hover:text-white">
                Matches
              </Link>
              <Link href="/conversations" className="text-gray-300 hover:text-white"> {/* New link */}
                Conversations
              </Link>
              <Link href="/edit-profile" className="text-gray-300 hover:text-white">
                Profile
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-300 hover:text-white">
                Login
              </Link>
              <Link href="/register" className="text-gray-300 hover:text-white">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}