import React from 'react';

export default function ServiceCard({ icon, name, desc }) {
  return (
    <div className="service-card">
      <div className="service-icon">{icon}</div>
      <div className="service-name">{name}</div>
      <div className="service-desc">{desc}</div>
    </div>
  );
}
