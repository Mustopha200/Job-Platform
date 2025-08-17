import React, { useState } from 'react';
import jobData from '../data/jobsData';
import '../styles/JobList.css';

const JobList = () => {
  const [expandedJobId, setExpandedJobId] = useState(null);
  const [visibleJobs, setVisibleJobs] = useState(3); // Initial number of jobs to show
  const jobsPerLoad = 2; // Number of jobs to load each time

  const toggleDetails = (jobId) => {
    setExpandedJobId(expandedJobId === jobId ? null : jobId);
  };

  const loadMoreJobs = () => {
    setVisibleJobs(prev => prev + jobsPerLoad);
  };

  return (
    <div className="jobs-container">
      <h1>Latest Jobs</h1>
      <div className="jobs-grid">
        {jobData.slice(0, visibleJobs).map((job) => (
          <div key={job.id} className="job-card">
            <h2>{job.title}</h2>
            <p className="company">{job.company}</p>
            <p className="location">📍 {job.location}</p>
            <p className="description">{job.description}</p>
            
            <div className="job-footer">
              <span className="salary">{job.salary}</span>
              <button 
                className="view-details-btn"
                onClick={() => toggleDetails(job.id)}
              >
                {expandedJobId === job.id ? 'Hide Details' : 'View Details'}
              </button>
            </div>

            {expandedJobId === job.id && (
              <div className="job-details">
                <h3>Job Details</h3>
                <p><strong>Type:</strong> {job.type}</p>
                <p><strong>Sector:</strong> {job.sector}</p>
                <p><strong>Requirements:</strong> {job.requirements || 'Not specified'}</p>
                <p><strong>Posted:</strong> {new Date(job.postedDate).toLocaleDateString()}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {visibleJobs < jobData.length && (
        <div className="load-more-container">
          <button className="load-more-btn" onClick={loadMoreJobs}>
            Load More 
          </button>
        </div>
      )}
    </div>
  );
};

export default JobList;