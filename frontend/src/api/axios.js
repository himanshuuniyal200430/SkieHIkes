import axios from 'axios';

// Backend API. Set VITE_API_URL in the frontend's Render environment;
// the fallback below is the Trek Skies backend.
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://skiehikes-backend.onrender.com/api',
  withCredentials: true, // sends httpOnly cookie automatically
});

export default API;
