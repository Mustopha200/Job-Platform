import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3001'
});

export const getJobs = async () => {
  const response = await API.get('/jobs');
  return response.data;
};

export const searchJobs = async (title, location) => {
  const response = await API.get('/jobs', {
    params: {
      title_like: title,
      location_like: location
    }
  });
  return response.data;
};