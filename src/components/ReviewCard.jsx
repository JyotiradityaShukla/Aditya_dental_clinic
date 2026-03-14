import React from 'react';

export default function ReviewCard({ name, tag, stars, text, color }) {
  const starStr = '★'.repeat(stars) + '☆'.repeat(5 - stars);

  return (
    <div className="review-card">
      <div className="review-quote">"</div>
      <div className="review-stars">{starStr}</div>
      <p className="review-text">"{text}"</p>
      <div className="reviewer">
        <div className="reviewer-avatar" style={{ background: color }}>
          {name[0]}
        </div>
        <div>
          <div className="reviewer-name">{name}</div>
          <div className="reviewer-tag">📍 {tag}</div>
        </div>
      </div>
    </div>
  );
}
