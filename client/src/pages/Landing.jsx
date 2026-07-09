import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CompassIcon, BookOpenIcon, GraduationCapIcon, AwardIcon } from '../components/Icons';
import './Landing.css';

export default function Landing({ addToast }) {
  const [activeFaq, setActiveFaq] = useState(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      addToast("Please fill in all required fields", "danger");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      addToast("Message sent successfully! Our advisors will write back shortly.", "success");
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleInputChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const streamsSummary = [
    { id: 'mpc', name: 'MPC (Science)', desc: 'Math, Physics, Chemistry. Ideal for Software, Aerospace, and Mechanical engineering.', badge: 'Popular' },
    { id: 'bipc', name: 'BiPC (Medical)', desc: 'Biology, Physics, Chemistry. Ideal for Doctors, Pharmacy, Biotechnology, and Veterinary.', badge: 'High Demand' },
    { id: 'mec', name: 'MEC (Finance)', desc: 'Math, Economics, Commerce. Ideal for Investment Banking, Actuarial, and Data Analytics.', badge: 'Growing' },
    { id: 'cec', name: 'CEC (Commerce)', desc: 'Civics, Economics, Commerce. Ideal for Chartered Accountancy (CA), Law, and Business.', badge: 'Stable' },
    { id: 'hec', name: 'HEC (Arts)', desc: 'History, Economics, Civics. Ideal for Civil Services (IAS/IPS), Law, and Journalism.', badge: 'Impactful' },
    { id: 'diploma', name: 'Polytechnic Diploma', desc: 'Direct 3-year technical diplomas in civil, CS, electrical, and mechanical fields.', badge: 'Practical' }
  ];

  const faqs = [
    { q: "How does the Career Interest Assessment work?", a: "The quiz consists of 15 questions that evaluate your interests, problem-solving preferences, and favorite school topics. Our algorithm tallies weights across academic streams and correlates them with your 10th-grade percentage to suggest optimal careers." },
    { q: "What should I choose if I want to crack Civil Services (IAS/IPS)?", a: "The HEC (History, Economics, Civics) stream offers the most direct syllabus coverage for the UPSC general studies paper. However, you can write the UPSC exam after completing a graduation in any stream, including MPC or B.Com." },
    { q: "Can I join Engineering directly after 10th?", a: "Yes! By joining a Polytechnic Diploma course (3 years), you can gain lateral entry directly into the second year of a B.Tech/B.E program upon clearing the state ECET entrance exam, skipping 11th and 12th standard." },
    { q: "Is the Live Server necessary to browse colleges?", a: "No! CareerCompass features a built-in local Sandbox Mode. If the backend Node.js server is not running, the application automatically runs directly in your browser using local seed data." }
  ];

  return (
    <div className="landing-page fade-in">
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-container">
          <div className="hero-content slide-up">
            <span className="hero-tagline">10th Standard Completed? What next?</span>
            <h1 className="hero-title">
              Navigate Your Future with <span className="highlight">CareerCompass</span>
            </h1>
            <p className="hero-subtitle">
              An AI-powered guidance portal tailored to map your interests and grade metrics into optimal academic streams, colleges, and job roadmaps.
            </p>
            <div className="hero-actions">
              <Link to="/dashboard/quiz" className="btn btn-primary btn-lg">
                Take Free Career Quiz
              </Link>
              <Link to="/explorer" className="btn btn-secondary btn-lg">
                Explore Streams
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-circle circle-1 animate-pulse"></div>
            <div className="visual-circle circle-2"></div>
            <div className="glass-card visual-card">
              <div className="card-header-icon">
                <CompassIcon className="w-10 h-10 color-primary" />
              </div>
              <h4>Smart Stream Matching</h4>
              <p>Analyzes 7 streams including MPC, BiPC, CEC, and Polytechnic to find your fit.</p>
              <div className="card-progress">
                <div className="progress-fill" style={{ width: '85%' }}></div>
              </div>
              <span className="card-percentage">85% Match: Science (MPC)</span>
            </div>
          </div>
        </div>
      </header>

      {/* Streams Grid Showcase */}
      <section className="streams-showcase">
        <div className="section-header text-center">
          <h2>Academic Stream Explorer</h2>
          <p>Click on any stream to explore detailed career roadmaps, syllabus, entry ranks, and job salary structures.</p>
        </div>

        <div className="streams-grid">
          {streamsSummary.map((stream) => (
            <div key={stream.id} className="glass-card stream-showcase-card">
              <span className={`badge ${stream.id === 'mpc' ? 'badge-primary' : stream.id === 'bipc' ? 'badge-success' : 'badge-accent'}`}>
                {stream.badge}
              </span>
              <h3>{stream.name}</h3>
              <p>{stream.desc}</p>
              <Link to={`/explorer?stream=${stream.id}`} className="stream-card-link">
                View Careers & Exams &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="pillars-section">
        <div className="section-header text-center">
          <h2>Why Choose CareerCompass?</h2>
          <p>Our platform compiles everything a 10th-grade student needs to plan their post-matriculation steps.</p>
        </div>

        <div className="pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon-wrapper p-blue">
              <BookOpenIcon className="w-6 h-6" />
            </div>
            <h4>AI Stream Recommendation</h4>
            <p>A 15-question scientific interest matrix weight-scoring your analytical, life-science, and commercial aptitude.</p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon-wrapper p-green">
              <GraduationCapIcon className="w-6 h-6" />
            </div>
            <h4>College Finder</h4>
            <p>Filter state-wise government, private, and polytechnic colleges by fee structure, grading, and admission cutoffs.</p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon-wrapper p-purple">
              <AwardIcon className="w-6 h-6" />
            </div>
            <h4>Scholarships & Exams Portal</h4>
            <p>Live listings of examinations (JEE, NEET, POLYCET, CUET) and financial scholarships with criteria, timelines, and links.</p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="faq-section">
        <div className="section-header text-center">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common questions about stream choices and portal features.</p>
        </div>

        <div className="faq-accordion-list">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`faq-item glass-card ${activeFaq === idx ? 'faq-active' : ''}`} onClick={() => toggleFaq(idx)}>
              <div className="faq-question-bar">
                <h3>{faq.q}</h3>
                <span className="faq-toggle-icon">{activeFaq === idx ? '−' : '+'}</span>
              </div>
              {activeFaq === idx && (
                <div className="faq-answer-content fade-in">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-section">
        <div className="contact-container glass-card">
          <div className="contact-info-panel">
            <h2>Get Expert Counseling</h2>
            <p>Have specific doubts regarding intermediate stream registrations, fee structures, or curriculum challenges? Write to us.</p>
            <div className="contact-details-list">
              <div className="contact-detail-item">
                <span className="c-icon">📍</span>
                <span>Hyderabad IT Hub, Telangana, India</span>
              </div>
              <div className="contact-detail-item">
                <span className="c-icon">✉️</span>
                <span>counselor@careercompass.com</span>
              </div>
              <div className="contact-detail-item">
                <span className="c-icon">📞</span>
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="contact-form-panel">
            <div className="form-row">
              <div className="form-group flex-1">
                <label className="form-label" htmlFor="name">Your Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={contactForm.name} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  required 
                />
              </div>
              <div className="form-group flex-1">
                <label className="form-label" htmlFor="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={contactForm.email} 
                  onChange={handleInputChange} 
                  className="form-input" 
                  required 
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                value={contactForm.subject} 
                onChange={handleInputChange} 
                className="form-input" 
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">Your Query / Message *</label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                value={contactForm.message} 
                onChange={handleInputChange} 
                className="form-input" 
                required 
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? <div className="loader"></div> : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
