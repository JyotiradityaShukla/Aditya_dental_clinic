import React from 'react';
import { REVIEWS } from '../data';
import ReviewCard from '../components/ReviewCard';
import './Reviews.css';

const SUMMARY = [
  { num: '4.9', label: '⭐ Average Rating' },
  { num: '500+', label: 'Verified Reviews' },
  { num: '98%', label: 'Would Recommend' },
];

export default function Reviews() {
  return (
    <div className="page">
      <section className="section" style={{ paddingTop: '5rem' }}>
        <div className="container">
          <div className="section-header center">
            <div className="section-label">Patient Stories</div>
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-desc">
              Real reviews from real patients across Kannauj and surrounding areas.
            </p>
          </div>

          <div className="review-summary">
            {SUMMARY.map((s, i) => (
              <div className="summary-card" key={i}>
                <span className="summary-num">{s.num}</span>
                <span className="summary-label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((r, i) => (
              <ReviewCard key={i} {...r} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
