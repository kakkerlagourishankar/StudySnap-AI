/*
  ProgressBar.js
  --------------
  Visual progress bar for file upload and processing states.
*/

import React from 'react';

const ProgressBar = ({ progress = 0, label = 'Uploading...' }) => {
  return (
    <div className="progress-bar-wrapper">
      <div className="progress-label">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
