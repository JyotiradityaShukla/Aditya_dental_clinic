import React from 'react';
import { CLINIC_COORDS } from '../data';
import './Location.css';

const { lat, lng } = CLINIC_COORDS;

export default function Location() {
  return (
    <div className="page">
      <section className="section" style={{ paddingTop: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">Find Us</div>
            <h2 className="section-title">Our Location</h2>
            <p className="section-desc">
              Conveniently located in the heart of Kannauj, easily accessible from all major localities.
            </p>
          </div>

          <div className="map-grid">
            {/* Map */}
            <div className="map-embed">
              <iframe
                title="Aditya Dental Clinic Location"
                src={`https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* Info Cards */}
            <div className="location-cards">
              <div className="location-card">
                <div className="loc-icon">📍</div>
                <div>
                  <div className="loc-label">Address</div>
                  <div className="loc-value">
                    Near Civil Lines, Main Market Road,<br />
                    Kannauj, Uttar Pradesh – 209726
                  </div>
                </div>
              </div>

              <div className="location-card">
                <div className="loc-icon">📞</div>
                <div>
                  <div className="loc-label">Phone / WhatsApp</div>
                  <div className="loc-value">
                    +91 98765 43210<br />+91 97654 32109
                  </div>
                </div>
              </div>

              <div className="location-card">
                <div className="loc-icon">📧</div>
                <div>
                  <div className="loc-label">Email</div>
                  <div className="loc-value">info@adityadentalkannauj.com</div>
                </div>
              </div>

              <div className="location-card location-card--col">
                <div className="loc-hours-header">
                  <div className="loc-icon">🕐</div>
                  <div className="loc-label" style={{ marginBottom: 0 }}>Clinic Hours</div>
                </div>
                <table className="hours-table">
                  <tbody>
                    <tr>
                      <td>Mon – Sat</td>
                      <td>9:00 AM – 2:00 PM <span className="open-tag">OPEN</span></td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>4:30 PM – 8:30 PM <span className="open-tag">OPEN</span></td>
                    </tr>
                    <tr>
                      <td>Sunday</td>
                      <td>10:00 AM – 1:00 PM</td>
                    </tr>
                    <tr>
                      <td>Public Holidays</td>
                      <td>By Appointment Only</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="location-card">
                <div className="loc-icon">🚌</div>
                <div>
                  <div className="loc-label">How to Reach</div>
                  <div className="loc-value">
                    5 min from Kannauj Bus Stand · Opposite District Hospital ·
                    Auto & E-rickshaw available
                  </div>
                </div>
              </div>

              <a
                href={`https://maps.google.com/?q=${lat},${lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary directions-btn"
              >
                🗺️ Get Directions on Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
