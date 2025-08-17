import { useState, useEffect } from 'react';
import { getJobs, searchJobs } from '../api/jobApi';

const JobSearch = () => {
  const [jobs, setJobs] = useState([]);
  const [searchInput, setSearchInput] = useState('');

  const loadJobs = async () => {
    const jobs = await getJobs();
    setJobs(jobs);
  };

  const handleSearch = async () => {
    const [title, location] = searchInput.split(' in ');
    const results = await searchJobs(title, location);
    setJobs(results);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div>
      <input
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="e.g. 'Developer in Lagos'"
      />
      <button onClick={handleSearch}>Search</button>

      <div className="jobs-list">
        {jobs.map(job => (
          <div key={job.id} className="job-card">
            <h3>{job.title}</h3>
            <p>{job.company} • {job.location}</p>
            <p>{job.salary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobSearch;