/*
  SearchBar.js
  ------------
  Search input used in the history page to filter summaries.
*/

import React from 'react';

const SearchBar = ({ value, onChange, placeholder = 'Search summaries...' }) => {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
