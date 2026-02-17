import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
};

// User API
export const userAPI = {
  getAll: () => apiClient.get('/users'),
  getById: (id) => apiClient.get(`/users/${id}`),
  create: (data) => apiClient.post('/users', data),
  update: (id, data) => apiClient.put(`/users/${id}`, data),
  delete: (id) => apiClient.delete(`/users/${id}`),
};

// Vendor API
export const vendorAPI = {
  getAll: () => apiClient.get('/vendors'),
  getById: (id) => apiClient.get(`/vendors/${id}`),
  create: (data) => apiClient.post('/vendors', data),
  update: (id, data) => apiClient.put(`/vendors/${id}`, data),
  delete: (id) => apiClient.delete(`/vendors/${id}`),
};

// Product API
export const productAPI = {
  getAll: (params) => apiClient.get('/products', { params }),
  getById: (id) => apiClient.get(`/products/${id}`),
  getVendorProducts: () => apiClient.get('/products/vendor/my'),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  updateStatus: (id, status) => apiClient.put(`/products/${id}/status`, { status }),
  delete: (id) => apiClient.delete(`/products/${id}`),
};

// Cart API
export const cartAPI = {
  get: () => apiClient.get('/cart'),
  addItem: (data) => apiClient.post('/cart', data),
  updateItem: (itemId, data) => apiClient.put(`/cart/${itemId}`, data),
  removeItem: (itemId) => apiClient.delete(`/cart/${itemId}`),
  clear: () => apiClient.delete('/cart'),
};

// Order API
export const orderAPI = {
  getAll: () => apiClient.get('/orders'),
  getById: (id) => apiClient.get(`/orders/${id}`),
  create: (data) => apiClient.post('/orders', data),
  cancel: (id) => apiClient.put(`/orders/${id}/cancel`),
  updateStatus: (id, status) => apiClient.put(`/orders/${id}/status`, { status }),
};

// Guest API
export const guestAPI = {
  getAll: () => apiClient.get('/guests'),
  getById: (id) => apiClient.get(`/guests/${id}`),
  create: (data) => apiClient.post('/guests', data),
  update: (id, data) => apiClient.put(`/guests/${id}`, data),
  delete: (id) => apiClient.delete(`/guests/${id}`),
};

// Membership API
export const membershipAPI = {
  getAll: () => apiClient.get('/memberships'),
  getById: (id) => apiClient.get(`/memberships/${id}`),
  create: (data) => apiClient.post('/memberships', data),
  update: (id, data) => apiClient.put(`/memberships/${id}`, data),
  extend: (id, data) => apiClient.put(`/memberships/${id}/extend`, data),
  cancel: (id) => apiClient.put(`/memberships/${id}/cancel`),
};

// Transaction API
export const transactionAPI = {
  getAll: (params) => apiClient.get('/transactions', { params }),
  getVendor: () => apiClient.get('/transactions/vendor'),
  getStats: () => apiClient.get('/transactions/stats'),
  updateStatus: (id, data) => apiClient.put(`/transactions/${id}/status`, data),
};

export default apiClient;
