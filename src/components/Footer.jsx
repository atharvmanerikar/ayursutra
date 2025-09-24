import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>AyurSutra</h3>
          <p style={{ color: 'var(--surface-elevated)' }}>
            Holistic Ayurveda platform for appointments, care, and wellness.
          </p>
        </div>
        <div className="footer-section">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/privacy">Privacy Policy</a>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <a href="mailto:support@ayursutra.app">support@ayursutra.app</a>
          <a href="tel:+910000000000">+91 00000 00000</a>
        </div>
      </div>
      <div style={{ textAlign: 'center', color: 'var(--surface-elevated)' }}>
        © {new Date().getFullYear()} AyurSutra. All rights reserved.
      </div>
    </footer>
  );
}
