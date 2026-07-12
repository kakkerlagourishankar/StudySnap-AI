/*
  Loading.js
  ----------
  Animated loading spinner component used during API calls and auth checks.
*/

import React from 'react';

const Loading = ({ fullScreen = false, message = 'Loading...' }) => {
  const content = (
    <div className="loading">
      <div className="spinner"></div>
      {message && <p className="loading-text">{message}</p>}
    </div>
  );

  // If fullScreen is true, center it in a full-screen overlay
  if (fullScreen) {
    return (
      <div className="loading-overlay">
        {content}
      </div>
    );
  }

  return content;
};

export default Loading;
