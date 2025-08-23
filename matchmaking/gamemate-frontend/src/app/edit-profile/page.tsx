// src/app/edit-profile/page.tsx

"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const API_URL = 'http://localhost:8080/users';

export default function EditProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState({
    id: 0,
    username: '',
    email: '',
    region: '',
    playstyle: '',
    availability: '',
    language: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    // In a real app, you would get the user ID from your auth state
    const userId = 1; 

    async function fetchUser() {
      try {
        const token = localStorage.getItem('jwt_token');
        if (!token) {
          setMessage('No token found. Please log in.');
          return;
        }
        const response = await axios.get(`${API_URL}/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data);
      } catch (err) {
        setMessage('Failed to fetch user data.');
        console.error(err);
      }
    }
    fetchUser();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('jwt_token');
      if (!token) return;

      const response = await axios.put(`${API_URL}/${user.id}`, user, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Profile updated successfully!');
      console.log('Updated user:', response.data);
    } catch (err) {
      setMessage('Failed to update profile.');
      console.error('Update error:', err);
    }
  };

  if (user.id === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
      <h1 className="text-3xl font-bold mb-6 text-white">Edit Your Profile</h1>
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md space-y-4">
        {['username', 'email', 'region', 'playstyle', 'availability', 'language'].map((field) => (
          <div key={field}>
            <label className="block text-gray-400 mb-1 capitalize">{field}</label>
            <input
              type="text"
              name={field}
              value={user[field as keyof typeof user]}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}
        <button
          type="submit"
          className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
        >
          Save Changes
        </button>
        {message && <p className="mt-4 text-center text-sm">{message}</p>}
      </form>
    </div>
  );
}