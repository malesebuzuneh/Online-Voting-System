'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { electionAPI } from '@/lib/api';
import Link from 'next/link';

export default function VoterDashboard() {
  const { user, isVoter } = useAuth();
  const router = useRouter();
  const [elections, setElections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isVoter) {
      router.push('/');
      return;
    }
    fetchElections();
  }, [isVoter, router]);

  const fetchElections = async () => {
    try {
      const response = await electionAPI.getAll();
      setElections(response.data.elections);
    } catch (error) {
      console.error('Failed to fetch elections:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Available Elections</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {elections.map((election) => (
          <div key={election.id} className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-2">{election.title}</h3>
            <p className="text-gray-600 mb-4">{election.description}</p>
            
            <div className="space-y-2 text-sm text-gray-700 mb-4">
              <p>
                <span className="font-semibold">Start:</span>{' '}
                {new Date(election.start_date).toLocaleDateString()}
              </p>
              <p>
                <span className="font-semibold">End:</span>{' '}
                {new Date(election.end_date).toLocaleDateString()}
              </p>
              <p>
                <span className="font-semibold">Status:</span>{' '}
                <span className={`px-2 py-1 rounded text-xs ${
                  election.status === 'active' ? 'bg-green-100 text-green-800' :
                  election.status === 'upcoming' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {election.status}
                </span>
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                href={`/voter/vote/${election.id}`}
                className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition"
              >
                Vote
              </Link>
              <Link
                href={`/results/${election.id}`}
                className="flex-1 bg-green-600 text-white text-center py-2 rounded hover:bg-green-700 transition"
              >
                Results
              </Link>
            </div>
          </div>
        ))}
      </div>

      {elections.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No elections available at the moment.</p>
        </div>
      )}
    </div>
  );
}
