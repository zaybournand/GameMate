// ChatComponent.tsx

"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';

interface Message {
  id: number;
  content: string;
  sender: {
    id: number;
    username: string;
  };
  timestamp: string;
}

const API_BASE_URL = 'http://localhost:8080/api/v1';

export default function ChatComponent({ matchId, token }: { matchId: number; token: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchMessages() {
      try {
        const response = await axios.get(`${API_BASE_URL}/messages/${matchId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setMessages(response.data);
      } catch (err) {
        setError('Failed to fetch messages. Check your token and match ID.');
        console.error(err);
      }
    }
    
    if (token) {
        fetchMessages();
    }
  }, [matchId, token]);

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Chat for Match {matchId}</h1>
      <ul>
        {messages.map(message => (
          <li key={message.id}>
            <strong>{message.sender.username}:</strong> {message.content}
          </li>
        ))}
      </ul>
    </div>
  );
}