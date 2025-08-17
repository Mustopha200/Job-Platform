import React, { useState } from 'react';
import '../styles/PPAList.css';

const PPAList = () => {
  const ppaData = [
    {
      id: 1,
      title: "Banking Operations Support",
      organization: "First Bank Nigeria",
      type: "Full Time",
      location: "Garki, Abuja",
      description: "Assist in daily banking operations, customer service, and financial record keeping.",
      salary: "₦150,000 - ₦200,000",
      requirements: "Bachelor's degree in any discipline. Strong numerical and communication skills.",
      responsibilities: "Process customer transactions, maintain records, support branch operations.",
      duration: "12 months"
    },
    {
      id: 2,
      title: "Healthcare Assistant",
      organization: "Rivers State General Hospital",
      type: "Full Time",
      location: "Port Harcourt, Rivers",
      description: "Support medical staff in patient care, record keeping, and health education programs.",
      salary: "₦200,000 - ₦250,000",
      requirements: "Background in health sciences preferred. Compassionate and detail-oriented.",
      responsibilities: "Assist nurses, maintain patient records, provide basic patient care.",
      duration: "12 months"
    },
    {
      id: 3,
      title: "Human Resource Intern",
      organization: "Sapio Africa",
      type: "Part Time",
      location: "Ikeja, Lagos",
      description: "Looking for a highly motivated individual to join our HR team.",
      salary: "₦100,000 - ₦150,000",
      requirements: "Currently enrolled in or recent graduate of a business/HR program.",
      responsibilities: "Assist with recruitment, onboarding, and employee records.",
      duration: "6 months"
    },
    {
      id: 4,
      title: "Education Officer",
      organization: "State Education Board",
      type: "Full Time",
      location: "Ibadan, Oyo",
      description: "Support educational programs in public schools across the state.",
      salary: "₦180,000 - ₦220,000",
      requirements: "Degree in Education or related field. Teaching experience preferred.",
      responsibilities: "Assist with curriculum implementation and teacher support.",
      duration: "12 months"
    },
    {
      id: 5,
      title: "Agricultural Extension Worker",
      organization: "Federal Ministry of Agriculture",
      type: "Full Time",
      location: "Benin, Edo",
      description: "Work with local farmers to implement modern agricultural practices.",
      salary: "₦170,000 - ₦210,000",
      requirements: "Background in agriculture or related field.",
      responsibilities: "Conduct field visits, organize training sessions.",
      duration: "12 months"
    },
    {
      id: 6,
      title: "IT Support Assistant",
      organization: "Tech Solutions Ltd",
      type: "Full Time",
      location: "Victoria Island, Lagos",
      description: "Provide technical support for office systems and staff.",
      salary: "₦220,000 - ₦280,000",
      requirements: "Computer science background or relevant certifications.",
      responsibilities: "Troubleshoot hardware/software issues, maintain systems.",
      duration: "12 months"
    }
  ];

  const [expandedPpaId, setExpandedPpaId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(3);
  const [filters, setFilters] = useState({
    state: '',
    sector: ''
  });

  const toggleDetails = (ppaId) => {
    setExpandedPpaId(expandedPpaId === ppaId ? null : ppaId);
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value
    });
  };

  const filteredPpas = ppaData.filter(ppa => {
    const matchesState = filters.state === '' || ppa.location.includes(filters.state);
    const matchesSector = filters.sector === '' || 
      ppa.title.toLowerCase().includes(filters.sector.toLowerCase()) ||
      ppa.organization.toLowerCase().includes(filters.sector.toLowerCase());
    
    return matchesState && matchesSector;
  });

  return (
    <div className="ppa-portal">
      <header className="ppa-header">
        <h1>NYSC Members PPA Portal</h1>
        <p>Find your ideal Place of Primary Assignment (PPA) opportunities across Nigeria</p>
        
        <div className="search-filters">
          <select 
            className="filter-select"
            name="state"
            value={filters.state}
            onChange={handleFilterChange}
          >
            <option value="">Select State</option>
            <option value="Lagos">Lagos</option>
            <option value="Abuja">Abuja</option>
            <option value="Rivers">Rivers</option>
            <option value="Oyo">Oyo</option>
            <option value="Edo">Edo</option>
          </select>
          
          <select 
            className="filter-select"
            name="sector"
            value={filters.sector}
            onChange={handleFilterChange}
          >
            <option value="">Select Sector</option>
            <option value="Banking">Banking</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Technology">Technology</option>
          </select>
          
          <button className="search-btn">Search PPA</button>
        </div>
      </header>

      <div className="ppa-listings">
        {filteredPpas.slice(0, visibleCount).map((ppa) => (
          <div key={ppa.id} className={`ppa-card ${expandedPpaId === ppa.id ? 'expanded' : ''}`}>
            <h2>{ppa.title}</h2>
            <div className="ppa-meta">
              <span className="organization">{ppa.organization}</span>
              <span className="job-type">{ppa.type}</span>
            </div>
            <div className="location">{ppa.location}</div>
            <p className="description">{ppa.description}</p>
            <div className="ppa-footer">
              <span className="salary">{ppa.salary}</span>
              <button 
                className="view-btn"
                onClick={() => toggleDetails(ppa.id)}
              >
                {expandedPpaId === ppa.id ? 'Hide Details' : 'View Details'}
              </button>
            </div>

            {expandedPpaId === ppa.id && (
              <div className="ppa-details">
                <h3>Full Details</h3>
                <div className="details-grid">
                  <div>
                    <h4>Requirements</h4>
                    <p>{ppa.requirements}</p>
                  </div>
                  <div>
                    <h4>Responsibilities</h4>
                    <p>{ppa.responsibilities}</p>
                  </div>
                  <div>
                    <h4>Duration</h4>
                    <p>{ppa.duration}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {visibleCount < filteredPpas.length && (
        <div className="load-more-container">
          <button className="load-more-btn" onClick={loadMore}>
            Load More 
          </button>
        </div>
      )}
    </div>
  );
};

export default PPAList;