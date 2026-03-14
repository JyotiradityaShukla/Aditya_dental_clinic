import React, { useState } from 'react';
import { SERVICES } from '../data';
import './Contact.css';

const CONTACT_ITEMS = [
  { icon: '📞', label: 'Phone & WhatsApp',  value: '+91 98765 43210\n+91 97654 32109' },
  { icon: '📧', label: 'Email',             value: 'info@adityadentalkannauj.com' },
  { icon: '📍', label: 'Address',           value: 'Near Civil Lines, Main Market Road,\nKannauj – 209726' },
  { icon: '⏰', label: 'Timings',           value: 'Mon–Sat: 9AM–2PM & 4:30PM–8:30PM\nSunday: 10AM–1PM' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <div className="page">
      <section className="section" style={{ paddingTop: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">Get in Touch</div>
            <h2 className="section-title">Book an Appointment</h2>
            <p className="section-desc">
              Fill in the form and we'll confirm your appointment within 2 hours.
              Walk-ins are also welcome.
            </p>
          </div>

          <div className="contact-grid">
            {/* Left — info */}
            <div className="contact-info">
              {CONTACT_ITEMS.map((c, i) => (
                <div className="contact-card" key={i}>
                  <div className="loc-icon">{c.icon}</div>
                  <div>
                    <div className="loc-label">{c.label}</div>
                    <div className="loc-value" style={{ whiteSpace: 'pre-line' }}>{c.value}</div>
                  </div>
                </div>
              ))}

              <div className="emergency-card">
                <div className="emergency-title">🚨 Emergency Contact</div>
                <p className="emergency-desc">
                  For dental emergencies outside clinic hours, call our emergency line:
                </p>
                <a href="tel:+919988776655" className="emergency-num">
                  📞 +91 99887 76655
                </a>
              </div>
            </div>

            {/* Right — form */}
            <div className="contact-form">
              <h3>Send Us a Message</h3>

              {sent && (
                <div className="success-msg">
                  ✅ Appointment request sent! We'll call you within 2 hours.
                </div>
              )}

              <form onSubmit={submit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handle}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handle}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handle}
                    placeholder="your@email.com"
                  />
                </div>

                <div className="form-group">
                  <label>Service Required *</label>
                  <select name="service" value={form.service} onChange={handle} required>
                    <option value="">Select a service…</option>
                    {SERVICES.map(s => (
                      <option key={s.name}>{s.name}</option>
                    ))}
                    <option>Other / General Enquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Message / Preferred Slot</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    placeholder="Any additional information or preferred appointment time…"
                  />
                </div>

                <button type="submit" className="form-submit">
                  📅 Request Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
