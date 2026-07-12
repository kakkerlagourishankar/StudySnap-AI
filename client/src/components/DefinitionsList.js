/*
  DefinitionsList.js
  ------------------
  Displays extracted definitions as a card list.
*/

import React, { useState } from 'react';

const DefinitionsList = ({ definitions = [], formulas = [] }) => {
  const [open, setOpen] = useState(true);

  const hasContent = definitions.length > 0 || formulas.length > 0;
  if (!hasContent) return null;

  return (
    <div className="result-card">
      <button className="collapsible-header" onClick={() => setOpen(!open)}>
        <h2>📝 Definitions & Formulas</h2>
        <span className="collapsible-icon">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="result-card-body">
          {definitions.length > 0 && (
            <div className="definitions-section">
              <h3>Definitions</h3>
              <div className="definitions-grid">
                {definitions.map((def, index) => (
                  <div key={index} className="definition-card">
                    <h4>{def.term}</h4>
                    <p>{def.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {formulas.length > 0 && (
            <div className="formulas-section">
              <h3>Important Formulas</h3>
              <div className="formulas-list">
                {formulas.map((formula, index) => (
                  <div key={index} className="formula-badge">
                    {formula}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DefinitionsList;
