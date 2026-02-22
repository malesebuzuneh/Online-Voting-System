'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { electionAPI } from '@/lib/api';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const [elections, setElections] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'elections' | 'users' | 'stats'>('elections');

  useEffect(() => {
    if (!isAdmin) {
      router.push('/');
      return;
    }
    fetchData();
  }, [isAdmin, router]);

  const fetchData = async () => {
    try {
      const [electionsRes, usersRes] = await Promise.all([
        electionAPI.getAll(),
        fetch('http://localhost:8000/api/users', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }).then(res => res.json())
      ]);

      setElections(electionsRes.data.elections);
      setUsers(usersRes.users);
      setStats(usersRes.stats);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <Link
          href="/admin/create-election"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Create Election
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Elections</p>
              <p className="text-3xl font-bold mt-2">{elections.length}</p>
            </div>
            <div className="text-4xl opacity-50">🗳️</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Total Users</p>
              <p className="text-3xl font-bold mt-2">{stats?.total || 0}</p>
            </div>
            <div className="text-4xl opacity-50">👥</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Voters</p>
              <p className="text-3xl font-bold mt-2">{stats?.voters || 0}</p>
            </div>
            <div className="text-4xl opacity-50">🗳️</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Admins</p>
              <p className="text-3xl font-bold mt-2">{stats?.admins || 0}</p>
            </div>
            <div className="text-4xl opacity-50">👑</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-lg mb-6">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('elections')}
            className={`flex-1 px-6 py-4 font-semibold transition ${
              activeTab === 'elections'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Elections ({elections.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 px-6 py-4 font-semibold transition ${
              activeTab === 'users'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 px-6 py-4 font-semibold transition ${
              activeTab === 'stats'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Statistics
          </button>
        </div>
      </div>

      {/* Elections Tab */}
      {activeTab === 'elections' && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {elections.map((election) => (
            <div key={election.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-bold mb-2">{election.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{election.description}</p>
              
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
                  <span className="font-semibold">Candidates:</span> {election.candidate_count}
                </p>
                <p>
                  <span className="font-semibold">Votes:</span> {election.vote_count}
                </p>
                <p>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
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
                  href={`/admin/election/${election.id}`}
                  className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition text-sm"
                >
                  Manage
                </Link>
                <Link
                  href={`/results/${election.id}`}
                  className="flex-1 bg-green-600 text-white text-center py-2 rounded hover:bg-green-700 transition text-sm"
                >
                  Results
                </Link>
              </div>
            </div>
          ))}

          {elections.length === 0 && (
            <div className="col-span-full text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-600 text-lg mb-4">No elections yet</p>
              <Link
                href="/admin/create-election"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Create Your First Election
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Joined
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{user.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-600">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.role === 'admin'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Statistics Tab */}
      {activeTab === 'stats' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Election Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Elections:</span>
                <span className="font-bold text-lg">{elections.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Elections:</span>
                <span className="font-bold text-lg text-green-600">
                  {elections.filter(e => e.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Upcoming Elections:</span>
                <span className="font-bold text-lg text-yellow-600">
                  {elections.filter(e => e.status === 'upcoming').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Completed Elections:</span>
                <span className="font-bold text-lg text-gray-600">
                  {elections.filter(e => e.status === 'completed').length}
                </span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t">
                <span className="text-gray-600">Total Votes Cast:</span>
                <span className="font-bold text-lg text-blue-600">
                  {elections.reduce((sum, e) => sum + (e.vote_count || 0), 0)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">User Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Users:</span>
                <span className="font-bold text-lg">{stats?.total || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Administrators:</span>
                <span className="font-bold text-lg text-purple-600">{stats?.admins || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Voters:</span>
                <span className="font-bold text-lg text-blue-600">{stats?.voters || 0}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t">
                <span className="text-gray-600">Admin/Voter Ratio:</span>
                <span className="font-bold text-lg">
                  {stats?.voters > 0 ? `1:${Math.round(stats.voters / stats.admins)}` : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
