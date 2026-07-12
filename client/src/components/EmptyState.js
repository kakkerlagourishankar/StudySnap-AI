/*
  EmptyState.js
  -------------
  Reusable empty state illustration/message for lists with no items.
*/

import React from 'react';

const EmptyState = ({ icon = '📭', title = 'Nothing here', message = 'Start by creating your first summary.' }) => {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
};

export default EmptyState;
