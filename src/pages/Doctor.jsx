import React from 'react';
import './Doctor.css';

const QUALIFICATIONS = [
  { icon: '🎓', text: 'BDS – King George\'s Medical University, Lucknow' },
  { icon: '🎓', text: 'MDS (Oral & Maxillofacial Surgery) – IMS BHU, Varanasi' },
  { icon: '🏆', text: 'Member – Indian Dental Association (IDA)' },
  { icon: '🌐', text: 'International Workshop – Dental Implantology, Singapore (2018)' },
  { icon: '📜', text: 'Certified in Laser Dentistry – IALD India' },
  { icon: '⭐', text: 'Best Young Dentist Award – UP Dental Congress, 2020' },
];

export default function Doctor() {
  return (
    <div className="page">
      <section className="section" style={{ paddingTop: '5rem' }}>
        <div className="container">
          <div className="doctor-grid">
            {/* Photo Card */}
            <div className="doctor-photo-wrap">
              <div className="doctor-photo-bg" />
              <div className="doctor-photo">
                <div className="doctor-avatar">👨‍⚕️</div>
                <div className="doctor-photo-name">Dr. Rahul Shukla</div>
                <div className="doctor-photo-deg">BDS • MDS (Oral Surgery)</div>
                <div className="badge-row">
                  <span className="badge">12+ Years</span>
                  <span className="badge">IDA Member</span>
                  <span className="badge">5000+ Cases</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="doctor-info">
              <div className="section-label">About the Doctor</div>
              <h2 className="section-title">Meet Dr. Rahul Shukla</h2>
              <p className="doctor-bio">
                Dr. Rahul Shukla is a distinguished dental surgeon with over 12 years of experience
                in comprehensive dental care. After completing his BDS from King George's Medical
                University, Lucknow, he pursued his MDS in Oral & Maxillofacial Surgery, specialising
                in complex dental implants and reconstructive procedures.
              </p>
              <p className="doctor-bio">
                Having trained at some of India's premier dental institutions and attended international
                workshops in Singapore and Dubai, Dr. Rahul brings a global standard of care to the
                people of Kannauj. He is known for his patient-first approach, meticulous attention
                to detail, and ability to make even anxious patients feel at ease.
              </p>
              <ul className="qual-list">
                {QUALIFICATIONS.map((q, i) => (
                  <li key={i}>
                    <span className="icon">{q.icon}</span>
                    {q.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
