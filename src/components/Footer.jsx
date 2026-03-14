import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const NAV_LINKS = ['Home', 'Services', 'Doctor', 'Reviews', 'Location', 'Contact'];
const PATHS     = ['/', '/services', '/doctor', '/reviews', '/location', '/contact'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <div className="footer-brand">
            <span className="footer-logo">🦷</span>
            <span className="footer-clinic-name">Aditya Dental Clinic</span>
          </div>
          <p className="footer-about">
            Your trusted partner for comprehensive dental care in Kannauj.
            Committed to delivering healthy, beautiful smiles with compassion and expertise.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <div className="footer-heading">Quick Links</div>
          <ul className="footer-links">
            {NAV_LINKS.map((label, i) => (
              <li key={label}>
                <Link to={PATHS[i]}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-heading">Contact</div>
          <ul className="footer-links">
            <li><a href="tel:+919876543210">📞 +91 98765 43210</a></li>
            <li><a href="mailto:info@adityadentalkannauj.com">📧 info@adityadentalkannauj.com</a></li>
            <li><span>📍 Civil Lines, Kannauj – 209726</span></li>
            <li><span>Mon–Sat: 9AM–8:30PM</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2025 Aditya Dental Clinic, Kannauj. All rights reserved.</span>
        <span>Made with ❤️ for better smiles in Kannauj</span>
      </div>
    </footer>
  );
}
