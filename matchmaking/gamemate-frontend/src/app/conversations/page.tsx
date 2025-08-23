// src/app/conversations/page.tsx

"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import Link from 'next/link';

interface Match {
  id: number;
  user1: { id: number; username: string; };
  user2: { id: number; username: string; };
  createdAt: string;
}

export default function ConversationsPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('jwt_token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const decodedToken = jwtDecode(token) as { sub: string };
      // This is a placeholder and should be replaced with a real API call to get the user ID
      const username = decodedToken.sub;
      if (username === 'gamer1') {
        setCurrentUserId(2);
      } else {
        setCurrentUserId(1);
      }
    } catch (err) {
      setError('Invalid token. Please log in again.');
      router.push('/login');
      return;
    }
  }, [router]);

  useEffect(() => {
    async function fetchMatches() {
      if (!currentUserId) return; // Wait for currentUserId to be set

      try {
        const token = localStorage.getItem('jwt_token');
        const response = await axios.get(`http://localhost:8080/api/v1/matches/user/${currentUserId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setMatches(response.data);
      } catch (err) {
        setError('Failed to fetch conversations.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMatches();
  }, [currentUserId]); // Re-fetch when currentUserId changes

  if (loading) {
    return <div className="text-white text-center mt-8">Loading conversations...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center mt-8">Error: {error}</div>;
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white p-4 pt-20">
      <h1 className="text-4xl font-bold mb-8">Ongoing Conversations</h1>
      {matches.length === 0 ? (
        <p className="text-lg">You don't have any active conversations yet. Start swiping!</p>
      ) : (
        <div className="w-full max-w-2xl space-y-4">
          {matches.map(match => {
            const otherUser = match.user1.id === currentUserId ? match.user2 : match.user1;
            return (
              <div key={match.id} className="bg-gray-800 p-6 rounded-lg shadow-lg flex justify-between items-center">
                <h2 className="text-2xl font-semibold">Chat with {otherUser.username}</h2>
                <Link href={`/chat?matchId=${match.id}`}>
                  <button className="px-4 py-2 text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors duration-300">
                    Go to Chat
                  </button>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}