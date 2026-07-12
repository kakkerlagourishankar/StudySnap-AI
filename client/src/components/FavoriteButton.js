/*
  FavoriteButton.js
  -----------------
  Heart button to toggle favorite status of a summary.
*/

import React, { useState } from 'react';
import { summaryApi } from '../services/summary';

const FavoriteButton = ({ summaryId, initialFavorite = false, onToggle }) => {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  const [loading, setLoading] = useState(false);

  const handleClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;

    setLoading(true);
    try {
      const response = await summaryApi.toggleFavorite(summaryId);
      if (response.data.success) {
        const newFavorite = response.data.summary.isFavorite;
        setIsFavorite(newFavorite);
        if (onToggle) onToggle(newFavorite);
      }
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className={`favorite-btn ${isFavorite ? 'active' : ''}`}
      onClick={handleClick}
      disabled={loading}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isFavorite ? '❤️' : '🤍'}
    </button>
  );
};

export default FavoriteButton;
