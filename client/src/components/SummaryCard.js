/*
  SummaryCard.js
  --------------
  Displays the one-page AI-generated summary with copy/download actions.
*/

import React, { useState } from 'react';
import { copyToClipboard } from '../utils/helpers';
import { exportSummary } from '../utils/exportUtils';

const SummaryCard = ({ summary }) => {
  const [copied, setCopied] = useState(false);

  if (!summary) return null;

  const handleCopy = async () => {
    const success = await copyToClipboard(summary.summary || '');
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="result-card summary-card">
      <div className="result-card-header">
        <h2>📖 One-Page Summary</h2>
        <div className="card-actions">
          <button className="action-btn" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button className="action-btn" onClick={() => exportSummary(summary)}>
            Download
          </button>
        </div>
      </div>
      <div className="result-card-body">
        <p className="summary-text">{summary.summary || 'No summary available.'}</p>
      </div>
    </div>
  );
};

export default SummaryCard;
