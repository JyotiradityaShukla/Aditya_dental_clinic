import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',     path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Doctor',   path: '/doctor' },
  { label: 'Reviews',  path: '/reviews' },
  { label: 'Location', path: '/location' },
  { label: 'Contact',  path: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link className="nav-brand" to="/" onClick={() => setOpen(false)}>
        <div className="nav-logo-icon">🦷</div>
        <div className="nav-brand-text">
          <span className="clinic-name">Aditya Dental Clinic</span>
          <span className="clinic-sub">Kannauj, U.P.</span>
        </div>
      </Link>

      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {NAV_LINKS.map(({ label, path }) => (
          <li key={path}>
            <Link
              to={path}
              className={pathname === path ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          </li>
        ))}
        <li>
          <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>
            Book Appointment
          </Link>
        </li>
      </ul>

      <button
        className="hamburger"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
