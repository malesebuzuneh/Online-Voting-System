'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { resultAPI } from '@/lib/api';

export default function ResultsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const params = useParams();
  const electionId = Number(params.id);

  const [election, setElection] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [totalVotes, setTotalVotes] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchResults();
  }, [user, router, electionId]);

  const fetchResults = async () => {
    try {
      const response = await resultAPI.get(electionId);
      setElection(response.data.election);
      setResults(response.data.results);
      setTotalVotes(response.data.totalVotes);
    } catch (error) {
      console.error('Failed to fetch results:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-4 text-blue-600 hover:underline"
        >
          ← Back
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{election?.title}</h1>
          <p className="text-gray-600 mb-4">{election?.description}</p>
          
          <div className="flex items-center gap-4 text-sm text-gray-700">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-semibold">
              Total Votes: {totalVotes}
            </span>
            <span className={`px-3 py-1 rounded-full font-semibold ${
              election?.status === 'active' ? 'bg-green-100 text-green-800' :
              election?.status === 'upcoming' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {election?.status}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {results.map((result, index) => (
            <div key={result.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                    <div>
                      <h3 className="text-xl font-bold">{result.name}</h3>
                      {result.party && (
                        <p className="text-gray-600">{result.party}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">{result.percentage}%</p>
                  <p className="text-gray-600">{result.vote_count} votes</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${result.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-gray-600 text-lg">No votes cast yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
