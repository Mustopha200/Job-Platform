import React, { useState } from 'react';
import '../styles/Hero.css';

const HeroSection = () => {
  const [searchInput, setSearchInput] = useState({
    title: '',
    location: ''
  });

  const [locationSuggestions] = useState([
    'Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano'
  ]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchInput);
    // Your search logic here
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <nav className="hero-nav">
          <h1 className="logo">TalentMatch</h1>
          {/* Sign In button removed */}
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <h2>Find Your Dream Job</h2>
            <p>Discover thousands of opportunities from organizations worldwide</p>
          </div>

          <form onSubmit={handleSearch} className="search-container">
            <div className="search-input">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Job title, keywords"
                value={searchInput.title}
                onChange={(e) => setSearchInput({...searchInput, title: e.target.value})}
              />
            </div>
            <div className="search-input">
              <span className="location-icon">📍</span>
              <input
                type="text"
                placeholder="Location"
                value={searchInput.location}
                onChange={(e) => setSearchInput({...searchInput, location: e.target.value})}
              />
            </div>
            <button type="submit" className="search-btn">
              Search Jobs
            </button>
          </form>

          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Active Jobs</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">20+</span>
              <span className="stat-label">Companies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Job Seekers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;