'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { electionAPI, voteAPI } from '@/lib/api';

export default function VotePage() {
  const { isVoter } = useAuth();
  const router = useRouter();
  const params = useParams();
  const electionId = Number(params.id);

  const [election, setElection] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isVoter) {
      router.push('/');
      return;
    }
    fetchElectionData();
  }, [isVoter, router, electionId]);

  const fetchElectionData = async () => {
    try {
      const [electionRes, statusRes] = await Promise.all([
        electionAPI.getById(electionId),
        voteAPI.checkStatus(electionId),
      ]);

      setElection(electionRes.data.election);
      setCandidates(electionRes.data.candidates);
      setHasVoted(statusRes.data.hasVoted);
    } catch (error) {
      console.error('Failed to fetch election data:', error);
      setError('Failed to load election data');
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async () => {
    if (!selectedCandidate) {
      alert('Please select a candidate');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await voteAPI.cast({
        election_id: electionId,
        candidate_id: selectedCandidate,
      });
      alert('Vote cast successfully!');
      router.push('/voter/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to cast vote');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (hasVoted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-yellow-100 border border-yellow-400 text-yellow-800 px-6 py-4 rounded-lg">
          <h2 className="text-xl font-bold mb-2">Already Voted</h2>
          <p>You have already cast your vote in this election.</p>
          <button
            onClick={() => router.push('/voter/dashboard')}
            className="mt-4 bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{election?.title}</h1>
        <p className="text-gray-600 mb-8">{election?.description}</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4 mb-8">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              onClick={() => setSelectedCandidate(candidate.id)}
              className={`bg-white p-6 rounded-lg shadow cursor-pointer transition ${
                selectedCandidate === candidate.id
                  ? 'ring-4 ring-blue-500 border-blue-500'
                  : 'hover:shadow-lg'
              }`}
            >
              <div className="flex items-center">
                <input
                  type="radio"
                  checked={selectedCandidate === candidate.id}
                  onChange={() => setSelectedCandidate(candidate.id)}
                  className="w-5 h-5 text-blue-600"
                />
                <div className="ml-4">
                  <h3 className="text-xl font-bold">{candidate.name}</h3>
                  {candidate.party && (
                    <p className="text-gray-600">{candidate.party}</p>
                  )}
                  {candidate.description && (
                    <p className="text-gray-700 mt-2">{candidate.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {candidates.length === 0 && (
          <p className="text-center text-gray-600">No candidates available for this election.</p>
        )}

        <div className="flex gap-4">
          <button
            onClick={() => router.push('/voter/dashboard')}
            className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleVote}
            disabled={!selectedCandidate || submitting}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300"
          >
            {submitting ? 'Submitting...' : 'Cast Vote'}
          </button>
        </div>
      </div>
    </div>
  );
}
