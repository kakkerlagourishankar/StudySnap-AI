/*
  About.js
  --------
  Static About page explaining what StudySnap does.
*/

import React from 'react';

const About = () => {
  return (
    <div className="page static-page">
      <div className="static-card">
        <h1>About StudySnap</h1>
        <p>
          StudySnap is an AI-powered study assistant built for students who need to prepare for exams quickly.
        </p>
        <p>
          Upload any PDF (up to 20MB) and our backend extracts the text, sends it to Google Gemini, and returns:
        </p>
        <ul>
          <li>A one-page exam summary</li>
          <li>Important key points</li>
          <li>Key definitions and formulas</li>
          <li>10 multiple-choice questions with answers</li>
          <li>20 interactive flashcards</li>
        </ul>
        <p>
          All summaries are saved securely to your history so you can revisit them anytime.
        </p>
      </div>
    </div>
  );
};

export default About;
