/*
  History.js
  ----------
  Page showing all past summaries for the logged-in user.
  Supports search, favorite, view, and delete.
*/

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { summaryApi } from '../services/summary';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import FavoriteButton from '../components/FavoriteButton';
import { formatDate, truncateText } from '../utils/helpers';

const History = () => {
  const navigate = useNavigate();
  const [summaries, setSummaries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await summaryApi.getHistory();
        if (response.data.success) {
          setSummaries(response.data.summaries);
          setFiltered(response.data.summaries);
        }
      } catch (err) {
        setError('Failed to load history. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  // Filter summaries locally when search changes
  useEffect(() => {
    if (!search.trim()) {
      setFiltered(summaries);
      return;
    }

    const lower = search.toLowerCase();
    const results = summaries.filter(
      (item) =>
        item.title?.toLowerCase().includes(lower) ||
        item.summary?.toLowerCase().includes(lower)
    );
    setFiltered(results);
  }, [search, summaries]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this summary?')) return;

    setDeletingId(id);
    try {
      await summaryApi.deleteSummary(id);
      setSummaries((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError('Failed to delete summary.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleFavoriteToggle = (id, newFavorite) => {
    setSummaries((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, isFavorite: newFavorite } : item
      )
    );
  };

  if (loading) return <Loading fullScreen message="Loading history..." />;

  return (
    <div className="history-page">
      <div className="history-header">
        <h1>Your History 📚</h1>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <ErrorMessage message={error} />

      {filtered.length === 0 ? (
        <EmptyState
          icon="📭"
          title={search ? 'No matches found' : 'No summaries yet'}
          message={
            search
              ? 'Try a different search term.'
              : 'Upload your first PDF to see summaries here.'
          }
        />
      ) : (
        <div className="history-list">
          {filtered.map((item) => (
            <div
              key={item._id}
              className="history-card"
              onClick={() => navigate(`/results/${item._id}`)}
            >
              <div className="history-card-info">
                <h3>{truncateText(item.title, 50)}</h3>
                <p className="history-card-meta">
                  {item.pageCount} pages • {item.wordCount?.toLocaleString()} words • {item.readingTime}m read
                </p>
                <p className="history-card-date">{formatDate(item.createdAt)}</p>
              </div>
              <div className="history-card-actions">
                <FavoriteButton
                  summaryId={item._id}
                  initialFavorite={item.isFavorite}
                  onToggle={(newFav) => handleFavoriteToggle(item._id, newFav)}
                />
                <button
                  className="btn btn-danger btn-small"
                  onClick={(e) => handleDelete(e, item._id)}
                  disabled={deletingId === item._id}
                >
                  {deletingId === item._id ? '...' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
