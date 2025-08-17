import React, { useState } from 'react';
import '../styles/Tips.css';

const Tips = () => {
  const tips = [
    "Research the company thoroughly before your interview - know their mission and vision",
    "Customize your resume for each job application to highlight relevant skills",
    "Prepare 3-5 thoughtful questions to ask your interviewer",
    "Follow up with a thank-you email within 24 hours of your interview",
    "Practice your elevator pitch to succinctly describe your professional background"
  ];

  const [currentTip, setCurrentTip] = useState(tips[0]);

  const getNewTip = () => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setCurrentTip(tips[randomIndex]);
  };

  return (
    <div className="career-tip-container">
      <h3>Quick Career Tip of the Day</h3>
      <p className="tip-text">{currentTip}</p>
      <button onClick={getNewTip} className="new-tip-btn">
        New Tip
      </button>
    </div>
  );
};

export default Tips;