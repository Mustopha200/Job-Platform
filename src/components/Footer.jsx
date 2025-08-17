import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-columns">
          <div className="footer-column">
            <h4>For Job Seekers</h4>
            <ul>
              <li><a href="/jobs">Browse Jobs</a></li>
              <li><a href="/career-advice">Career Advice</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>For Employers</h4>
            <ul>
              <li><a href="/post-job">Post Jobs</a></li>
              <li><a href="/find-candidates">Find Candidates</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 TalentMatch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;