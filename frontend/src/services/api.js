import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.message || err.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// Experts
export const getExperts = (params) => api.get('/experts', { params });
export const getExpertById = (id) => api.get(`/experts/${id}`);

// Bookings
export const createBooking = (data) => api.post('/bookings', data);
export const getBookingsByEmail = (email) => api.get('/bookings', { params: { email } });
export const updateBookingStatus = (id, status) => api.patch(`/bookings/${id}/status`, { status });

export default api;
