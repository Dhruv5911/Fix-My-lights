import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      const { state } = JSON.parse(authStorage);
      if (state.user?.token) {
        config.headers.Authorization = `Bearer ${state.user.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear auth and redirect to login
      localStorage.removeItem('auth-storage');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout')
};

// Electrician APIs
export const electricianAPI = {
  getAll: (params?: any) => api.get('/electricians', { params }),
  getById: (id: string) => api.get(`/electricians/${id}`),
  create: (data: any) => api.post('/electricians', data),
  update: (id: string, data: any) => api.put(`/electricians/${id}`, data),
  updateAvailability: (id: string, availability: boolean) => 
    api.put(`/electricians/${id}/availability`, { availability })
};

// Booking APIs
export const bookingAPI = {
  create: (data: any) => api.post('/bookings', data),
  getAll: (params?: any) => api.get('/bookings', { params }),
  getById: (id: string) => api.get(`/bookings/${id}`),
  accept: (id: string) => api.put(`/bookings/${id}/accept`),
  start: (id: string) => api.put(`/bookings/${id}/start`),
  complete: (id: string) => api.put(`/bookings/${id}/complete`),
  verifyOTP: (id: string, otp: string) => api.put(`/bookings/${id}/verify-otp`, { otp }),
  cancel: (id: string, reason: string) => api.put(`/bookings/${id}/cancel`, { reason })
};

// Review APIs
export const reviewAPI = {
  create: (data: any) => api.post('/reviews', data),
  getByElectrician: (electricianId: string) => api.get(`/reviews/electrician/${electricianId}`),
  getByCustomer: (customerId: string) => api.get(`/reviews/customer/${customerId}`)
};

// Product APIs
export const productAPI = {
  getAll: (params?: any) => api.get('/products', { params }),
  getById: (id: string) => api.get(`/products/${id}`),
  search: (query: string) => api.get(`/products/search?q=${query}`),
  getByCategory: (category: string) => api.get(`/products/category/${category}`)
};

// Order APIs (E-commerce)
export const orderAPI = {
  create: (data: any) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getById: (id: string) => api.get(`/orders/${id}`)
};

// Payment APIs
export const paymentAPI = {
  createOrder: (amount: number) => api.post('/payments/create-order', { amount }),
  verifyPayment: (data: any) => api.post('/payments/verify', data)
};

// Chat/AI APIs
export const chatAPI = {
  sendMessage: (message: string, history?: any[]) => 
    api.post('/chat/ai', { message, conversationHistory: history }),
  getRecommendations: (data: any) => api.post('/chat/recommend', data),
  diagnoseIssue: (data: any) => api.post('/chat/diagnose', data)
};

export default api;
