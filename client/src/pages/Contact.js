/*
  Contact.js
  ----------
  Static Contact page with a simple form (non-functional demo).
*/

import React, { useState } from 'react';

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page static-page">
      <div className="static-card">
        <h1>Contact Us</h1>
        <p>
          Have questions, feedback, or feature suggestions? We'd love to hear from you.
        </p>

        {sent ? (
          <div className="success-message">
            ✅ Thank you! Your message has been received.
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" type="text" required placeholder="Your name" />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" type="email" required placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" rows="5" required placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
