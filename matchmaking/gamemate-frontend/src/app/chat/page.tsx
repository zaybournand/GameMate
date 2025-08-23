// src/app/chat/page.tsx

"use client";

import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';

interface Message {
  id: number;
  content: string;
  sender: {
    id: number;
    username: string;
  };
  timestamp: string;
}

export default function ChatPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const matchId = searchParams.get('matchId');

  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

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
    async function fetchMessages() {
      if (!currentUserId || !matchId) return;

      try {
        const token = localStorage.getItem('jwt_token');
        const response = await axios.get(`http://localhost:8080/api/v1/messages/${matchId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setMessages(response.data);
      } catch (err) {
        setError('Failed to fetch messages. Check your token and match ID.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMessages();
  }, [currentUserId, matchId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUserId || !matchId || !newMessage.trim()) return;

    try {
      const token = localStorage.getItem('jwt_token');
      if (!token) return;
      
      const response = await axios.post(`http://localhost:8080/api/v1/messages`, {
        match: { id: parseInt(matchId) },
        sender: { id: currentUserId },
        content: newMessage,
        timestamp: new Date().toISOString(),
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      setMessages([...messages, response.data]);
      setNewMessage('');
    } catch (err) {
      console.error('Failed to send message:', err);
      setError('Failed to send message.');
    }
  };

  if (loading) {
    return <div className="text-white text-center mt-8">Loading chat...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center mt-8">Error: {error}</div>;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white p-4 pt-20">
      <h1 className="text-3xl font-bold mb-6 text-center">Chat for Match {matchId}</h1>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <div key={message.id} className={`flex ${message.sender.id === currentUserId ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-lg max-w-xs ${message.sender.id === currentUserId ? 'bg-blue-600' : 'bg-gray-700'}`}>
              <p>{message.content}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gray-900 border-t border-gray-700">
        <form onSubmit={handleSendMessage} className="flex space-x-2 w-full max-w-2xl mx-auto">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none overflow-hidden"
            rows={1}
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors duration-300"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}