import React from 'react';
import { SERVICES } from '../data';
import ServiceCard from '../components/ServiceCard';

export default function Services() {
  return (
    <div className="page">
      <section className="section" style={{ paddingTop: '5rem' }}>
        <div className="container">
          <div className="section-header center">
            <div className="section-label">What We Offer</div>
            <h2 className="section-title">Our Dental Services</h2>
            <p className="section-desc">
              Comprehensive, modern dental treatments for every member of your family.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <ServiceCard key={i} {...s} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
