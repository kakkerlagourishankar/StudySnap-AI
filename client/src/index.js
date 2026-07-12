/*
  index.js
  --------
  This is the entry point of the React app.
  It renders the App component inside the root DOM element.
*/

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Find the root div in index.html and render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
