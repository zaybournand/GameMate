// src/app/register/page.tsx

"use client";

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const API_URL = 'http://localhost:8080/api/v1/auth/register';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    region: 'North America', // Default value
    playstyle: 'casual',     // Default value
    availability: 'evenings',  // Default value
    language: 'English',     // Default value
  });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(API_URL, formData);
      setMessage(`Registration successful! User ID: ${response.data.id}`);
      router.push('/login'); // Redirect to login after successful registration
    } catch (err) {
      setMessage('Registration failed. Please try again.');
      console.error('Registration error:', err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
      <h1 className="text-3xl font-bold mb-6 text-white">Register for GameMate</h1>
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md space-y-4">
        {['username', 'email', 'password'].map((field) => (
          <div key={field}>
            <label className="block text-gray-400 mb-1 capitalize">{field}</label>
            <input
              type={field === 'password' ? 'password' : 'text'}
              name={field}
              value={formData[field as keyof typeof formData]}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}
        {['region', 'playstyle', 'availability', 'language'].map((field) => (
          <div key={field}>
            <label className="block text-gray-400 mb-1 capitalize">{field}</label>
            <select
              name={field}
              value={formData[field as keyof typeof formData]}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {/* You can populate these options dynamically from your backend later */}
              <option value="">Select a {field}</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="competitive">Competitive</option>
              <option value="casual">Casual</option>
              <option value="evenings">Evenings</option>
              <option value="English">English</option>
            </select>
          </div>
        ))}
        <button
          type="submit"
          className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
        >
          Register
        </button>
        {message && <p className="mt-4 text-center text-sm">{message}</p>}
      </form>
    </div>
  );
}