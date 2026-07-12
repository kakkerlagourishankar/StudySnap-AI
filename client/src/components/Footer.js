/*
  Footer.js
  ---------
  Simple footer with links to About, Privacy, GitHub, and Contact pages.
*/

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-brand">
          <span>📚</span> StudySnap
        </p>
        <p className="footer-tagline">Turn any PDF into exam notes in 8 seconds.</p>
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy</Link>
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          <Link to="/contact">Contact</Link>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} StudySnap. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
