import React from 'react';
import { Link } from 'react-router-dom';
import { CompassIcon } from './Icons';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        <div className="footer-brand-section">
          <Link to="/" className="footer-logo">
            <CompassIcon className="footer-logo-icon" />
            <span>CareerCompass</span>
          </Link>
          <p className="footer-tagline">
            Empowering 10th-grade students to navigate their educational milestones and carve out their dream careers.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-links-group">
            <p className="links-group-title">Explore Streams</p>
            <Link to="/explorer?stream=mpc" className="footer-link-item">MPC (Intermediate)</Link>
            <Link to="/explorer?stream=bipc" className="footer-link-item">BiPC (Intermediate)</Link>
            <Link to="/explorer?stream=mec" className="footer-link-item">MEC (Intermediate)</Link>
            <Link to="/explorer?stream=cec" className="footer-link-item">CEC / HEC</Link>
            <Link to="/explorer?stream=diploma" className="footer-link-item">Diploma & ITI</Link>
          </div>

          <div className="footer-links-group">
            <p className="links-group-title">Portals</p>
            <Link to="/colleges" className="footer-link-item">College Matching</Link>
            <Link to="/resources" className="footer-link-item">Scholarship Portal</Link>
            <Link to="/resources?tab=exams" className="footer-link-item">Entrance Exams</Link>
            <Link to="/dashboard/quiz" className="footer-link-item">Career Quiz</Link>
          </div>

          <div className="footer-links-group">
            <p className="links-group-title">Platform</p>
            <Link to="/about" className="footer-link-item">About Us</Link>
            <Link to="/contact" className="footer-link-item">Contact Support</Link>
            <Link to="/#faq" className="footer-link-item">FAQ Help</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} CareerCompass Platform. All rights reserved.
          </p>
          <p className="credits-text">
            Designed for 10th Standard Academic Guidance. Powered by Decision-Science AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
