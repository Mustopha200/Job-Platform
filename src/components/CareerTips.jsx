import React, { useState } from 'react';
import '../styles/CareerTips.css';

const CareerTips = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const tipsData = {
    resume: [
      "Tailor your resume for each job application",
      "Use action verbs to describe your accomplishments",
      "Keep it concise (1-2 pages maximum)",
      "Highlight quantifiable achievements",
      "Include relevant keywords from the job description",
      "Use a clean, professional layout"
    ],
    networking: [
      "Attend industry events and conferences",
      "Connect with professionals on LinkedIn",
      "Follow up with new contacts within 48 hours",
      "Offer value before asking for favors",
      "Join professional associations",
      "Maintain your network with regular check-ins"
    ],
    interview: [
      "Research the company thoroughly",
      "Prepare answers to common questions",
      "Use the STAR method for behavioral questions",
      "Prepare questions to ask the interviewer",
      "Dress appropriately for the company culture",
      "Send a thank-you email within 24 hours"
    ],
    salary: [
      "Research market rates for your position",
      "Don't disclose your current salary first",
      "Consider the entire compensation package",
      "Practice your negotiation conversation",
      "Be prepared to justify your requested salary",
      "Know your walk-away point"
    ]
  };

  return (
    <div className="career-tips-container">
      <h1>Career Tips and Resources</h1>
      <p className="subtitle">Expert advice to help you land your dream job and advance your career.</p>

      <div className="tip-section">
        <h2>Resume Writing</h2>
        <p>Learn how to create a compelling resume that gets noticed by recruiters.</p>
        <button 
          className="read-tips-btn"
          onClick={() => toggleSection('resume')}
        >
          {expandedSection === 'resume' ? 'Hide Tips' : 'Read Tips'}
        </button>
        
        {expandedSection === 'resume' && (
          <div className="tips-content">
            <h3>Resume Writing Tips:</h3>
            <ul>
              {tipsData.resume.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="tip-section">
        <h2>Professional Networking</h2>
        <p>Build meaningful professional relationships that can accelerate your career growth.</p>
        <button 
          className="read-tips-btn"
          onClick={() => toggleSection('networking')}
        >
          {expandedSection === 'networking' ? 'Hide Tips' : 'Read Tips'}
        </button>
        
        {expandedSection === 'networking' && (
          <div className="tips-content">
            <h3>Networking Tips:</h3>
            <ul>
              {tipsData.networking.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="tip-section">
        <h2>Interview Success</h2>
        <p>Master the art of interviewing with proven strategies and common question answers.</p>
        <button 
          className="read-tips-btn"
          onClick={() => toggleSection('interview')}
        >
          {expandedSection === 'interview' ? 'Hide Tips' : 'Read Tips'}
        </button>
        
        {expandedSection === 'interview' && (
          <div className="tips-content">
            <h3>Interview Tips:</h3>
            <ul>
              {tipsData.interview.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="tip-section">
        <h2>Salary Negotiation</h2>
        <p>Learn how to negotiate your worth and secure the compensation you deserve.</p>
        <button 
          className="read-tips-btn"
          onClick={() => toggleSection('salary')}
        >
          {expandedSection === 'salary' ? 'Hide Tips' : 'Read Tips'}
        </button>
        
        {expandedSection === 'salary' && (
          <div className="tips-content">
            <h3>Salary Negotiation Tips:</h3>
            <ul>
              {tipsData.salary.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerTips;