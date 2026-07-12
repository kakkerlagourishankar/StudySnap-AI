/*
  FlashcardList.js
  ----------------
  Displays flashcards as flip cards. Click to reveal the back.
  Also supports exporting flashcards.
*/

import React, { useState } from 'react';
import { exportFlashcards } from '../utils/exportUtils';

const FlashcardList = ({ summary }) => {
  const [open, setOpen] = useState(true);
  const [flippedIndex, setFlippedIndex] = useState(null);

  const flashcards = summary?.flashcards || [];
  if (flashcards.length === 0) return null;

  const handleFlip = (index) => {
    setFlippedIndex(flippedIndex === index ? null : index);
  };

  return (
    <div className="result-card">
      <button className="collapsible-header" onClick={() => setOpen(!open)}>
        <h2>🎴 Flashcards ({flashcards.length})</h2>
        <span className="collapsible-icon">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="result-card-body">
          <div className="flashcard-toolbar">
            <button className="action-btn" onClick={() => exportFlashcards(summary)}>
              Export Flashcards
            </button>
            <button className="action-btn" onClick={() => setFlippedIndex(null)}>
              Reset All
            </button>
          </div>

          <div className="flashcards-grid">
            {flashcards.map((card, index) => (
              <div
                key={index}
                className={`flashcard ${flippedIndex === index ? 'flipped' : ''}`}
                onClick={() => handleFlip(index)}
              >
                <div className="flashcard-inner">
                  <div className="flashcard-front">
                    <span className="flashcard-number">{index + 1}</span>
                    <p>{card.front}</p>
                    <small>Click to flip</small>
                  </div>
                  <div className="flashcard-back">
                    <span className="flashcard-number">{index + 1}</span>
                    <p>{card.back}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FlashcardList;
