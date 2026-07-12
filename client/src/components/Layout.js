/*
  Layout.js
  ---------
  Wrapper component that includes the Navbar, main content area, and Footer.
  It also adds a page-container class for consistent spacing.
*/

import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
