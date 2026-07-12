/*
  MCQList.js
  ----------
  Displays multiple-choice questions with answer reveal toggle.
  Also supports exporting MCQs.
*/

import React, { useState } from 'react';
import { exportMcqs } from '../utils/exportUtils';

const MCQList = ({ summary }) => {
  const [open, setOpen] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);

  const mcqs = summary?.mcqs || [];
  if (mcqs.length === 0) return null;

  return (
    <div className="result-card">
      <button className="collapsible-header" onClick={() => setOpen(!open)}>
        <h2>❓ MCQs ({mcqs.length})</h2>
        <span className="collapsible-icon">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="result-card-body">
          <div className="mcq-toolbar">
            <button
              className="toggle-btn"
              onClick={() => setShowAnswers(!showAnswers)}
            >
              {showAnswers ? 'Hide Answers' : 'Show Answers'}
            </button>
            <button className="action-btn" onClick={() => exportMcqs(summary)}>
              Export MCQs
            </button>
          </div>

          <div className="mcq-list">
            {mcqs.map((mcq, index) => (
              <div key={index} className="mcq-card">
                <p className="mcq-question">
                  <span className="mcq-number">{index + 1}.</span> {mcq.question}
                </p>
                <div className="mcq-options">
                  {mcq.options.map((option, optIndex) => {
                    const isCorrect = option === mcq.correctAnswer;
                    const optionClass =
                      showAnswers && isCorrect ? 'option-correct' : '';

                    return (
                      <div
                        key={optIndex}
                        className={`mcq-option ${optionClass}`}
                      >
                        <span className="option-label">
                          {String.fromCharCode(65 + optIndex)}.
                        </span>
                        <span>{option}</span>
                      </div>
                    );
                  })}
                </div>
                {showAnswers && (
                  <div className="mcq-explanation">
                    <strong>Answer:</strong> {mcq.correctAnswer}
                    <p>{mcq.explanation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MCQList;
