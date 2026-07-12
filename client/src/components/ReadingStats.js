/*
  ReadingStats.js
  ---------------
  Shows summary metadata: pages, word count, reading time.
*/

import React from 'react';
import { formatFileSize } from '../utils/helpers';

const ReadingStats = ({ pageCount, wordCount, readingTime, fileSize }) => {
  return (
    <div className="reading-stats">
      <div className="stat-item">
        <span className="stat-value">{pageCount || 0}</span>
        <span className="stat-label">Pages</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{(wordCount || 0).toLocaleString()}</span>
        <span className="stat-label">Words</span>
      </div>
      <div className="stat-item">
        <span className="stat-value">{readingTime || 0}m</span>
        <span className="stat-label">Read Time</span>
      </div>
      {fileSize !== undefined && (
        <div className="stat-item">
          <span className="stat-value">{formatFileSize(fileSize)}</span>
          <span className="stat-label">Size</span>
        </div>
      )}
    </div>
  );
};

export default ReadingStats;
