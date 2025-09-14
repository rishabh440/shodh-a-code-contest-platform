'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [contestId, setContestId] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleJoinContest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!contestId || !username) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    
    try {
      // Demo mode - skip backend validation and allow any contest ID
      if (contestId === '1' || contestId === 'demo') {
        // Store user data in localStorage
        localStorage.setItem('username', username);
        localStorage.setItem('contestId', contestId);

        // Redirect to contest page
        router.push(`/contest/${contestId}`);
      } else {
        // Try to validate contest exists (will fail if backend not running)
        const response = await fetch(`http://localhost:8080/api/contests/${contestId}`);
        if (!response.ok) {
          throw new Error('Contest not found. Try contest ID "1" or "demo" for demo mode.');
        }

        // Store user data in localStorage
        localStorage.setItem('username', username);
        localStorage.setItem('contestId', contestId);

        // Redirect to contest page
        router.push(`/contest/${contestId}`);
      }
    } catch (err) {
      if (err instanceof TypeError && err.message.includes('fetch')) {
        setError('Backend not running. Use contest ID "1" or "demo" for demo mode.');
      } else {
        setError(err instanceof Error ? err.message : 'Failed to join contest');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shodh-a-Code</h1>
          <p className="text-gray-600">Contest Platform</p>
        </div>
        
        <form onSubmit={handleJoinContest} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          <div>
            <label htmlFor="contestId" className="block text-sm font-medium text-gray-700 mb-2">
              Contest ID
            </label>
            <input
              type="text"
              id="contestId"
              value={contestId}
              onChange={(e) => setContestId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter contest ID"
            />
          </div>
          
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your username"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Joining...' : 'Join Contest'}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
Enter a contest ID and username to get started
          </p>
        </div>
      </div>
    </div>
  );
}
