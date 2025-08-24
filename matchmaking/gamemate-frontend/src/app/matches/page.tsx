// src/app/matches/page.tsx

"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';

interface User {
  id: number;
  username: string;
  playstyle: string;
  region: string;
  language: string;
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [languageFilter, setLanguageFilter] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [playstyleFilter, setPlaystyleFilter] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('jwt_token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const decodedToken = jwtDecode(token) as { sub: string };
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
      if (!currentUserId) return;

      try {
        const token = localStorage.getItem('jwt_token');
        const response = await axios.get(`http://localhost:8080/api/v1/matchmaking/find-matches/${currentUserId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          },
          params: {
            language: languageFilter || null, // <-- Changed 'game' to 'language'
            region: regionFilter || null,
            playstyle: playstyleFilter || null,
          }
        });
        setMatches(response.data);
      } catch (err) {
        setError('Failed to fetch matches.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMatches();
  }, [currentUserId, languageFilter, regionFilter, playstyleFilter]);

  const handleSwipe = async (targetId: number, decision: 'like' | 'dislike') => {
    if (!currentUserId) return;
    try {
      const token = localStorage.getItem('jwt_token');
      if (!token) return;

      const response = await axios.post('http://localhost:8080/api/v1/swipe', {
        swiperId: currentUserId,
        targetId,
        decision,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data && typeof response.data === 'object' && 'id' in response.data) {
        alert(`It's a match with ${matches.find(m => m.id === targetId)?.username}!`);
        router.push(`/chat?matchId=${response.data.id}`);
      } else {
        alert('Swipe recorded. No match found.');
      }
      
      setMatches(matches.filter(match => match.id !== targetId));
    } catch (err) {
      console.error('Swipe error:', err);
      alert('Swipe failed. Please try again.');
    }
  };

  if (loading) {
    return <div className="text-white text-center mt-8">Searching for matches...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center mt-8">Error: {error}</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-4xl font-bold mb-6">Potential Matches</h1>
      <div className="flex w-full max-w-2xl mb-4 space-x-2">
      <select
          value={languageFilter}
          onChange={(e) => setLanguageFilter(e.target.value)}
          className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Filter by Language</option>
          <option value="English">English</option>
          <option value="French">French</option>
          <option value="Spanish">Spanish</option>
        </select>
        <select
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
          className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Filter by Region</option>
          <option value="North America">North America</option>
          <option value="Europe">Europe</option>
          <option value="Asia">Asia</option>
        </select>
        <select
          value={playstyleFilter}
          onChange={(e) => setPlaystyleFilter(e.target.value)}
          className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Filter by Playstyle</option>
          <option value="competitive">Competitive</option>
          <option value="casual">Casual</option>
          <option value="cooperative">Cooperative</option>
        </select>
      </div>
      {matches.length === 0 ? (
        <p className="text-lg">No matches found at this time.</p>
      ) : (
        <div className="w-full max-w-2xl space-y-4">
          {matches.map(match => (
            <div key={match.id} className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-semibold">{match.username}</h2>
              <p className="text-gray-400 mt-2">Playstyle: <span className="font-medium text-white">{match.playstyle}</span></p>
              <p className="text-gray-400">Region: <span className="font-medium text-white">{match.region}</span></p>
              <p className="text-gray-400">Language: <span className="font-medium text-white">{match.language}</span></p>
              <div className="mt-4 flex justify-end space-x-2">
                <button
                  onClick={() => handleSwipe(match.id, 'dislike')}
                  className="px-4 py-2 text-white bg-red-600 rounded-full hover:bg-red-700 transition-colors duration-300"
                >
                  No
                </button>
                <button
                  onClick={() => handleSwipe(match.id, 'like')}
                  className="px-4 py-2 text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors duration-300"
                >
                  Yes
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}