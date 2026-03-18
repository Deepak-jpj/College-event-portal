import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
};

// Event APIs
export const eventAPI = {
  getAllEvents: () => api.get('/events'),
  getEventById: (id) => api.get(`/events/${id}`),
  createEvent: (eventData) => api.post('/events', eventData),
  updateEvent: (id, eventData) => api.put(`/events/${id}`, eventData),
  deleteEvent: (id) => api.delete(`/events/${id}`),
};

// Student APIs
export const studentAPI = {
  registerForEvent: (eventId) => api.post('/student/register', { eventId }),
  getMyRegistrations: () => api.get('/student/my-registrations'),
  cancelRegistration: (id) => api.delete(`/student/registration/${id}`),
};

// Faculty APIs
export const facultyAPI = {
  getMyEvents: () => api.get('/faculty/my-events'),
  getEventRegistrations: (eventId) => api.get(`/faculty/event/${eventId}/registrations`),
  markAttendance: (registrationId, status) => api.put(`/faculty/attendance/${registrationId}`, { status }),
};

// Admin APIs
export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  updateUser: (id, userData) => api.put(`/admin/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getDashboardStats: () => api.get('/admin/stats'),
  getAllRegistrations: () => api.get('/admin/registrations'),
};

export default api;