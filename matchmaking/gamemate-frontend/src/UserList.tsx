// Inside src/UserList.tsx
"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  id: number;
  username: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchUsers() {
      try {
        const token = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJnYW1lcjIiLCJpYXQiOjE3NTU4MzI0ODYsImV4cCI6MTc1NTg2ODQ4Nn0.ndvmstASs6B0CAUm3XNLRBFVZqRpyAWFi2gUno3gfz4'; // <-- Paste your token here
        const response = await axios.get('http://localhost:8080/users', {
          headers: {
            Authorization: `Bearer ${token}` // <-- Add this header
          }
        });
        setUsers(response.data);
      } catch (err) {
        setError('Failed to fetch users.');
        console.error(err);
      }
    }
    fetchUsers();
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Users</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.username}</li>
        ))}
      </ul>
    </div>
  );
}