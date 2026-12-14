import initialData from '../jobs.json';

const STORAGE_KEY = 'react_jobs_data';

// Initialize localStorage with starter jobs if it's empty
export const getStoredJobs = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  // Seed localStorage on first visit using your existing jobs.json
  const seedJobs = initialData.jobs || initialData;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedJobs));
  return seedJobs;
};

export const saveStoredJobs = (jobs) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
};