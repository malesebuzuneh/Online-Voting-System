'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { electionAPI } from '@/lib/api';

export default function ManageElectionPage() {
  const { isAdmin } = useAuth();
  const router = useRouter();
  const params = useParams();
  const electionId = Number(params.id);

  const [election, setElection] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Candidate form
  const [candidateName, setCandidateName] = useState('');
  const [candidateParty, setCandidateParty] = useState('');
  const [candidateDesc, setCandidateDesc] = useState('');
  const [addingCandidate, setAddingCandidate] = useState(false);

  // Assign voters
  const [allVoters, setAllVoters] = useState<any[]>([]);
  const [selectedVoters, setSelectedVoters] = useState<number[]>([]);
  const [assigningVoters, setAssigningVoters] = useState(false);
  const [showVoterModal, setShowVoterModal] = useState(false);

  useEffect(() => {
    if (!isAdmin) {
      router.push('/');
      return;
    }
    fetchElectionData();
  }, [isAdmin, router, electionId]);

  const fetchElectionData = async () => {
    try {
      const response = await electionAPI.getById(electionId);
      setElection(response.data.election);
      setCandidates(response.data.candidates);
      await fetchAllVoters();
    } catch (error) {
      console.error('Failed to fetch election:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllVoters = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/users/voters', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setAllVoters(data.voters || []);
      }
    } catch (error) {
      console.error('Failed to fetch voters:', error);
    }
  };

  const handleAddCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingCandidate(true);

    try {
      await electionAPI.addCandidate(electionId, {
        name: candidateName,
        party: candidateParty,
        description: candidateDesc,
      });

      alert('Candidate added successfully!');
      setCandidateName('');
      setCandidateParty('');
      setCandidateDesc('');
      fetchElectionData();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to add candidate');
    } finally {
      setAddingCandidate(false);
    }
  };

  const handleAssignVoters = async () => {
    if (selectedVoters.length === 0) {
      alert('Please select at least one voter');
      return;
    }

    setAssigningVoters(true);
    try {
      await electionAPI.assignVoters(electionId, selectedVoters);
      alert(`Successfully assigned ${selectedVoters.length} voter(s)!`);
      setSelectedVoters([]);
      setShowVoterModal(false);
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to assign voters');
    } finally {
      setAssigningVoters(false);
    }
  };

  const toggleVoterSelection = (voterId: number) => {
    setSelectedVoters(prev =>
      prev.includes(voterId)
        ? prev.filter(id => id !== voterId)
        : [...prev, voterId]
    );
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.push('/admin/dashboard')}
          className="mb-4 text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">{election?.title}</h1>
        <p className="text-gray-600 mb-8">{election?.description}</p>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setShowVoterModal(true)}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Assign Voters
          </button>
        </div>

        {/* Assign Voters Modal */}
        {showVoterModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Assign Voters to Election</h2>
                <button
                  onClick={() => setShowVoterModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {allVoters.length === 0 ? (
                  <p className="text-gray-600 text-center py-8">No voters available</p>
                ) : (
                  allVoters.map((voter) => (
                    <div
                      key={voter.id}
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => toggleVoterSelection(voter.id)}
                    >
                      <input
                        type="checkbox"
                        checked={selectedVoters.includes(voter.id)}
                        onChange={() => toggleVoterSelection(voter.id)}
                        className="w-5 h-5 text-blue-600 mr-4"
                      />
                      <div>
                        <p className="font-semibold">{voter.name}</p>
                        <p className="text-sm text-gray-600">{voter.email}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setShowVoterModal(false)}
                  className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssignVoters}
                  disabled={assigningVoters || selectedVoters.length === 0}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300"
                >
                  {assigningVoters ? 'Assigning...' : `Assign ${selectedVoters.length} Voter(s)`}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Candidate Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Add Candidate</h2>
          <form onSubmit={handleAddCandidate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Candidate Name
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Party (Optional)
              </label>
              <input
                type="text"
                value={candidateParty}
                onChange={(e) => setCandidateParty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={candidateDesc}
                onChange={(e) => setCandidateDesc(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={addingCandidate}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-300"
            >
              {addingCandidate ? 'Adding...' : 'Add Candidate'}
            </button>
          </form>
        </div>

        {/* Candidates List */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Candidates ({candidates.length})</h2>
          <div className="space-y-4">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-bold">{candidate.name}</h3>
                {candidate.party && (
                  <p className="text-gray-600">{candidate.party}</p>
                )}
                {candidate.description && (
                  <p className="text-gray-700 mt-2">{candidate.description}</p>
                )}
              </div>
            ))}
          </div>

          {candidates.length === 0 && (
            <p className="text-center text-gray-600 py-8">
              No candidates yet. Add your first candidate above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
