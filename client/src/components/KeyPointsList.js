/*
  KeyPointsList.js
  ----------------
  Displays a list of important key points extracted from the PDF.
*/

import React, { useState } from 'react';

const KeyPointsList = ({ keyPoints = [] }) => {
  const [open, setOpen] = useState(true);

  if (!keyPoints || keyPoints.length === 0) return null;

  return (
    <div className="result-card">
      <button className="collapsible-header" onClick={() => setOpen(!open)}>
        <h2>✨ Important Key Points</h2>
        <span className="collapsible-icon">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="result-card-body">
          <ul className="key-points-list">
            {keyPoints.map((point, index) => (
              <li key={index} className="key-point-item">
                <span className="point-number">{index + 1}</span>
                <span className="point-text">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default KeyPointsList;
