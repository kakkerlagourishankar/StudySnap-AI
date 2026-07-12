/*
  Privacy.js
  ----------
  Static Privacy Policy page.
*/

import React from 'react';

const Privacy = () => {
  return (
    <div className="page static-page">
      <div className="static-card">
        <h1>Privacy Policy</h1>
        <p>
          At StudySnap, we respect your privacy. Your uploaded PDFs are used only to generate summaries and are not shared with third parties.
        </p>
        <h3>What we collect</h3>
        <ul>
          <li>Account information: name, email, and hashed password</li>
          <li>PDF metadata and extracted text (for generating summaries)</li>
          <li>Generated summaries stored in your history</li>
        </ul>
        <h3>How we use your data</h3>
        <ul>
          <li>To provide AI-generated study materials</li>
          <li>To save your history and favorites</li>
          <li>To improve user experience</li>
        </ul>
        <p>
          We do not sell your data. You can delete your history at any time from your dashboard.
        </p>
      </div>
    </div>
  );
};

export default Privacy;
