// src/components/Header.tsx

"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    router.push('/login');
  };

  const isLoggedIn = typeof window !== 'undefined' && localStorage.getItem('jwt_token');

  return (
    <header className="bg-gray-800 text-white p-4 fixed w-full top-0 z-10">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          GameMate
        </Link>
        <div className="space-x-4">
          {isLoggedIn ? (
            // Show these when logged in
            <>
              <Link href="/matches" className="text-gray-300 hover:text-white">
                Matches
              </Link>
              <Link href="/conversations" className="text-gray-300 hover:text-white">
                Conversations
              </Link>
              <Link href="/edit-profile" className="text-gray-300 hover:text-white">
                Profile
              </Link>
              <button onClick={handleLogout} className="text-gray-300 hover:text-white">
                Logout
              </button>
            </>
          ) : (
            // Show these when logged out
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