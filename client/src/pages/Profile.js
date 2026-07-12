/*
  Profile.js
  ----------
  User profile page showing account details and statistics.
*/

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { summaryApi } from '../services/summary';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Profile = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await summaryApi.getStats();
        setStats(response.data.stats);
      } catch (err) {
        setError('Failed to load profile stats.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <Loading fullScreen message="Loading profile..." />;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">
          <span>👤</span>
        </div>
        <h1>{user?.name || 'User'}</h1>
        <p className="profile-email">{user?.email || 'No email'}</p>
        <p className="profile-member">
          Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
        </p>

        <button className="btn btn-secondary" onClick={logout}>
          Logout
        </button>
      </div>

      <ErrorMessage message={error} />

      {stats && (
        <div className="profile-stats">
          <h2>Your Study Stats</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-card-value">{stats.totalSummaries}</span>
              <span className="stat-card-label">Summaries</span>
            </div>
            <div className="stat-card">
              <span className="stat-card-value">{stats.favoriteSummaries}</span>
              <span className="stat-card-label">Favorites</span>
            </div>
            <div className="stat-card">
              <span className="stat-card-value">{stats.totalFlashcards}</span>
              <span className="stat-card-label">Flashcards</span>
            </div>
            <div className="stat-card">
              <span className="stat-card-value">{stats.totalMcqs}</span>
              <span className="stat-card-label">MCQs</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
