/*
  Results.js
  ----------
  Displays the generated AI summary result.
  Shows summary, key points, definitions, formulas, MCQs, flashcards.
*/

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { summaryApi } from '../services/summary';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import SummaryCard from '../components/SummaryCard';
import KeyPointsList from '../components/KeyPointsList';
import DefinitionsList from '../components/DefinitionsList';
import MCQList from '../components/MCQList';
import FlashcardList from '../components/FlashcardList';
import ReadingStats from '../components/ReadingStats';
import FavoriteButton from '../components/FavoriteButton';
import { printPage } from '../utils/exportUtils';
import { formatDate } from '../utils/helpers';

const Results = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await summaryApi.getSummary(id);
        if (response.data.success) {
          setSummary(response.data.summary);
        } else {
          setError('Summary not found.');
        }
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load summary. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this summary?')) return;

    try {
      await summaryApi.deleteSummary(id);
      navigate('/history');
    } catch (err) {
      setError('Failed to delete summary.');
    }
  };

  if (loading) return <Loading fullScreen message="Loading your notes..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!summary) return <ErrorMessage message="Summary not found." />;

  return (
    <div className="results-page">
      <div className="results-header">
        <div>
          <h1>{summary.title || 'Untitled Summary'}</h1>
          <p className="results-meta">
            Created on {formatDate(summary.createdAt)}
          </p>
        </div>
        <div className="results-actions">
          <FavoriteButton
            summaryId={summary._id}
            initialFavorite={summary.isFavorite}
            onToggle={(newFav) => setSummary({ ...summary, isFavorite: newFav })}
          />
          <button className="btn btn-secondary" onClick={printPage}>
            Print
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
          <Link className="btn btn-primary" to="/upload">
            New Upload
          </Link>
        </div>
      </div>

      <ReadingStats
        pageCount={summary.pageCount}
        wordCount={summary.wordCount}
        readingTime={summary.readingTime}
        fileSize={summary.fileSize}
      />

      <div className="results-content">
        <SummaryCard summary={summary} />
        <KeyPointsList keyPoints={summary.keyPoints} />
        <DefinitionsList
          definitions={summary.definitions}
          formulas={summary.formulas}
        />
        <MCQList summary={summary} />
        <FlashcardList summary={summary} />
      </div>
    </div>
  );
};

export default Results;
