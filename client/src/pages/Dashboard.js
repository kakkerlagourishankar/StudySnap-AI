/*
  Dashboard.js
  ------------
  Main user dashboard after login.
  Shows user stats, upload CTA, and recent summaries.
*/

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { summaryApi } from '../services/summary';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import FavoriteButton from '../components/FavoriteButton';
import { formatDate, truncateText } from '../utils/helpers';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [statsRes, historyRes] = await Promise.all([
          summaryApi.getStats(),
          summaryApi.getHistory()
        ]);

        setStats(statsRes.data.stats);
        setRecent(historyRes.data.summaries.slice(0, 4)); // Show latest 4
      } catch (err) {
        setError('Failed to load dashboard. Please refresh.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleFavoriteToggle = (id, newFavorite) => {
    setRecent((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, isFavorite: newFavorite } : item
      )
    );
  };

  if (loading) return <Loading fullScreen message="Loading dashboard..." />;

  return (
    <div className="dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <h1>Welcome back, {user?.name || 'Student'}! 🎓</h1>
          <p>Ready to turn your next PDF into exam-ready notes?</p>
        </div>
        <Link className="btn btn-primary btn-large" to="/upload">
          + Upload PDF
        </Link>
      </section>

      <ErrorMessage message={error} onRetry={() => window.location.reload()} />

      {stats && (
        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-card-value">{stats.totalSummaries}</span>
            <span className="stat-card-label">Total Summaries</span>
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
        </section>
      )}

      <section className="recent-section">
        <div className="section-header">
          <h2>Recent Summaries</h2>
          <Link className="link" to="/history">
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <EmptyState
            icon="📄"
            title="No summaries yet"
            message="Upload your first PDF to generate notes, MCQs, and flashcards."
          />
        ) : (
          <div className="summary-cards-grid">
            {recent.map((item) => (
              <div
                key={item._id}
                className="summary-card"
                onClick={() => navigate(`/results/${item._id}`)}
              >
                <div className="summary-card-header">
                  <h3>{truncateText(item.title, 40)}</h3>
                  <FavoriteButton
                    summaryId={item._id}
                    initialFavorite={item.isFavorite}
                    onToggle={(newFav) => handleFavoriteToggle(item._id, newFav)}
                  />
                </div>
                <p className="summary-card-meta">
                  {item.pageCount} pages • {item.wordCount?.toLocaleString()} words • {item.readingTime}m read
                </p>
                <p className="summary-card-date">{formatDate(item.createdAt)}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
