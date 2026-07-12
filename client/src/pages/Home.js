/*
  Home.js
  -------
  Landing page for StudySnap.
  Shows hero section, tagline, features, and call-to-action buttons.
*/

import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🚀 AI-Powered Exam Notes</span>
          <h1 className="hero-title">
            Turn any PDF into exam notes in <span className="highlight">8 seconds</span>.
          </h1>
          <p className="hero-subtitle">
            Upload your study PDF and get a one-page summary, key points, definitions, MCQs, and flashcards instantly with AI.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary btn-large" to="/register">
              Get Started Free
            </Link>
            <Link className="btn btn-secondary btn-large" to="/about">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">📄 PDF</div>
          <div className="floating-card card-2">✨ Summary</div>
          <div className="floating-card card-3">❓ MCQs</div>
          <div className="floating-card card-4">🎴 Flashcards</div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">What you get</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>One-Page Summary</h3>
            <p>Condense long PDFs into a concise, exam-ready summary.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Key Points</h3>
            <p>Extract the most important concepts and facts instantly.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❓</div>
            <h3>10 MCQs</h3>
            <p>Practice with multiple-choice questions and detailed explanations.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎴</div>
            <h3>20 Flashcards</h3>
            <p>Revise quickly with interactive flip cards.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search History</h3>
            <p>Find any past summary, favorite important ones, and export them.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌙</div>
            <h3>Dark Mode</h3>
            <p>Study comfortably with light and dark themes.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to study smarter?</h2>
        <p>Join thousands of students using StudySnap to ace their exams.</p>
        <Link className="btn btn-primary btn-large" to="/register">
          Create Free Account
        </Link>
      </section>
    </div>
  );
};

export default Home;
