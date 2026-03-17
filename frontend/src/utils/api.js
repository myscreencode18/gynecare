import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 10000,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('gynecare_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('gynecare_token');
      localStorage.removeItem('gynecare_user');
    }
    return Promise.reject(err);
  }
);

// Appointment APIs
export const getAvailableSlots = (date) => API.get(`/appointments/slots?date=${date}`);
export const createAppointment = (data) => API.post('/appointments', data);
export const getAllAppointments = (params) => API.get('/appointments', { params });
export const updateAppointmentStatus = (id, status) => API.put(`/appointments/${id}/status`, { status });
export const getDashboardStats = () => API.get('/appointments/stats');

// Service APIs
export const getServices = () => API.get('/services');
export const getServiceBySlug = (slug) => API.get(`/services/${slug}`);
export const createService = (data) => API.post('/services', data);
export const updateService = (id, data) => API.put(`/services/${id}`, data);
export const deleteService = (id) => API.delete(`/services/${id}`);
export const seedServices = () => API.post('/services/seed');

// Blog APIs
export const getBlogs = (params) => API.get('/blogs', { params });
export const getBlogBySlug = (slug) => API.get(`/blogs/${slug}`);
export const getAllBlogsAdmin = () => API.get('/blogs/admin/all');
export const createBlog = (data) => API.post('/blogs', data);
export const updateBlog = (id, data) => API.put(`/blogs/${id}`, data);
export const deleteBlog = (id) => API.delete(`/blogs/${id}`);
export const seedBlogs = () => API.post('/blogs/seed');

// Testimonial APIs
export const getTestimonials = () => API.get('/testimonials');
export const createTestimonial = (data) => API.post('/testimonials', data);
export const getAllTestimonialsAdmin = () => API.get('/testimonials/admin/all');
export const approveTestimonial = (id) => API.put(`/testimonials/${id}/approve`);
export const deleteTestimonial = (id) => API.delete(`/testimonials/${id}`);
export const seedTestimonials = () => API.post('/testimonials/seed');

// Auth APIs
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);
export const getMe = () => API.get('/auth/me');
export const seedAdmin = () => API.post('/auth/seed-admin');

// Contact
export const sendContact = (data) => API.post('/contact', data);

// Seed all
export const seedAll = async () => {
  await seedAdmin();
  await seedServices();
  await seedBlogs();
  await seedTestimonials();
};

export default API;
