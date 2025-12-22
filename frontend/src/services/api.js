import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth APIs
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    logout: () => api.post('/auth/logout'),
    getMe: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/profile', data),
    changePassword: (data) => api.post('/auth/change-password', data),
    forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
    resetPassword: (data) => api.post('/auth/reset-password', data),
};

// Product APIs (Customer-facing)
export const productAPI = {
    getAll: (params) => api.get('/products', { params }),
    getById: (id) => api.get(`/products/${id}`),
    getFeatured: (limit = 12) => api.get('/products', { params: { featured: true, limit } }),
};

// Category APIs
export const categoryAPI = {
    getAll: () => api.get('/categories'),
};

// Inventory APIs (Admin-only)
export const inventoryAPI = {
    getAll: () => api.get('/inventory'),
    getById: (id) => api.get(`/inventory/${id}`),
    create: (data) => api.post('/inventory', data),
    update: (id, data) => api.put(`/inventory/${id}`, data),
    delete: (id) => api.delete(`/inventory/${id}`),
    uploadImage: (id, formData) => api.post(`/inventory/${id}/upload-image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Cart APIs
export const cartAPI = {
    getCart: () => api.get('/cart'),
    addItem: (data) => api.post('/cart/add', data),
    updateItem: (id, data) => api.put(`/cart/${id}`, data),
    removeItem: (id) => api.delete(`/cart/${id}`),
    clearCart: () => api.delete('/cart/clear'),
};

// Order APIs
export const orderAPI = {
    getOrders: () => api.get('/orders'),
    getById: (id) => api.get(`/orders/${id}`),
    createOrder: (data) => api.post('/orders', data),
    checkout: (data) => api.post('/orders/checkout', data),
    updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};

// Report APIs
export const reportAPI = {
    getSales: (params) => api.get('/reports/sales', { params }),
    getLowStock: () => api.get('/reports/low-stock'),
    exportReport: (type) => api.get(`/reports/export?type=${type}`, { responseType: 'blob' }),
};

// Promo APIs
export const promoAPI = {
    getAll: () => api.get('/promo'),
    validate: (code) => api.post('/promo/validate', { code }),
    create: (data) => api.post('/promo', data),
    update: (id, data) => api.put(`/promo/${id}`, data),
    delete: (id) => api.delete(`/promo/${id}`),
};

// Loyalty APIs
export const loyaltyAPI = {
    getPoints: () => api.get('/loyalty/points'),
    getTier: () => api.get('/loyalty/tier'),
    redeemPoints: (data) => api.post('/loyalty/redeem', data),
};

// AI Insights APIs
export const aiAPI = {
    getTrends: () => api.get('/ai-insights/trends'),
    getHeatmap: () => api.get('/ai-insights/heatmap'),
    getSuggestions: () => api.get('/ai-insights/suggestions'),
};

// Supplier APIs
export const supplierAPI = {
    getAll: () => api.get('/suppliers'),
    create: (data) => api.post('/suppliers', data),
    createPurchaseOrder: (data) => api.post('/suppliers/purchase-order', data),
    getHistory: () => api.get('/suppliers/history'),
};

export default api;
