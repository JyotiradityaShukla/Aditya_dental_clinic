import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data';
import ServiceCard from '../components/ServiceCard';
import './Home.css';

export default function Home() {
  return (
    <div className="page">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-pattern" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-tag animate-in">⭐ Trusted by 5000+ Patients</div>
            <h1 className="hero-title animate-in delay-1">
              Your <em>Perfect Smile</em> Starts in Kannauj
            </h1>
            <p className="hero-desc animate-in delay-2">
              Advanced dental care with a gentle touch. From routine check-ups to complete smile
              transformations — Aditya Dental Clinic brings world-class dentistry to the heart of Kannauj.
            </p>
            <div className="hero-actions animate-in delay-3">
              <Link to="/contact" className="btn btn-primary">📅 Book Appointment</Link>
              <Link to="/doctor"  className="btn btn-outline">Meet the Doctor →</Link>
            </div>
            <div className="hero-stats animate-in delay-4">
              <div className="stat-item">
                <span className="stat-num">12+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">5K+</span>
                <span className="stat-label">Happy Patients</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">4.9★</span>
                <span className="stat-label">Google Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            {[
              { icon: '🦷', title: 'Pain-Free Dentistry',    sub: 'Modern anaesthesia & gentle techniques' },
              { icon: '✨', title: 'Smile Transformations',  sub: 'Whitening, veneers & cosmetic care' },
              { icon: '👨‍⚕️', title: 'Expert Specialist',     sub: 'BDS, MDS qualified doctor' },
            ].map((c, i) => (
              <div className={`hero-card ${i === 1 ? 'hero-card--offset' : ''}`} key={i}>
                <div className="hero-card-icon">{c.icon}</div>
                <div className="hero-card-title">{c.title}</div>
                <div className="hero-card-sub">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Our Services</div>
            <h2 className="section-title">Comprehensive Dental Care</h2>
            <p className="section-desc">
              From preventive dentistry to cosmetic transformations, we offer a full spectrum of
              dental services under one roof.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.slice(0, 6).map((s, i) => (
              <ServiceCard key={i} {...s} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/services" className="btn btn-primary">View All Services →</Link>
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header center">
            <div className="section-label">Why Choose Us</div>
            <h2 className="section-title">The Aditya Difference</h2>
          </div>
          <div className="why-grid">
            {[
              { icon: '🔬', title: 'Digital X-Rays',       desc: 'Low-radiation digital radiography for precise diagnosis.' },
              { icon: '🧼', title: 'Sterilised Equipment',  desc: 'Strict sterilisation protocols for your complete safety.' },
              { icon: '💊', title: 'Painless Procedures',   desc: 'Advanced anaesthesia for a completely comfortable experience.' },
              { icon: '🕐', title: 'Flexible Timings',      desc: 'Morning & evening slots to fit your busy schedule.' },
            ].map((w, i) => (
              <div className="why-card" key={i}>
                <div className="why-icon">{w.icon}</div>
                <div className="why-title">{w.title}</div>
                <div className="why-desc">{w.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <h2>Ready for a Healthier Smile?</h2>
          <p>Book your appointment today. Walk-ins welcome, but prior booking ensures priority service.</p>
          <div className="cta-actions">
            <a href="tel:+919876543210" className="btn btn-primary">📞 Call Now</a>
            <Link to="/contact" className="btn btn-outline">Book Online</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
