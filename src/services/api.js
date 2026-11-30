const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('seme_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Network request failed');
    }
    return data;
  } catch (err) {
    console.error(`API Error on [${endpoint}]:`, err);
    throw err;
  }
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  getMe: () => request('/auth/me'),

  // Players
  getPlayers: () => request('/players'),
  getPlayer: (id) => request(`/players/${id}`),
  createPlayer: (data) => request('/players', { method: 'POST', body: JSON.stringify(data) }),
  updatePlayer: (id, data) => request(`/players/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deletePlayer: (id) => request(`/players/${id}`, { method: 'DELETE' }),

  // Fixtures & Results
  getFixtures: () => request('/fixtures'),
  createFixture: (data) => request('/fixtures', { method: 'POST', body: JSON.stringify(data) }),
  updateFixture: (id, data) => request(`/fixtures/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteFixture: (id) => request(`/fixtures/${id}`, { method: 'DELETE' }),

  // Standings
  getStandings: () => request('/standings'),
  updateStandings: (data) => request('/standings', { method: 'PUT', body: JSON.stringify(data) }),

  // News
  getNews: () => request('/news'),
  getNewsArticle: (slug) => request(`/news/${slug}`),
  createNews: (data) => request('/news', { method: 'POST', body: JSON.stringify(data) }),
  deleteNews: (id) => request(`/news/${id}`, { method: 'DELETE' }),

  // Gallery
  getGallery: () => request('/gallery'),
  createGalleryItem: (data) => request('/gallery', { method: 'POST', body: JSON.stringify(data) }),
  deleteGalleryItem: (id) => request(`/gallery/${id}`, { method: 'DELETE' }),

  // Products & Store
  getProducts: (category) => request(`/products${category ? `?category=${category}` : ''}`),
  getProduct: (id) => request(`/products/${id}`),
  createProduct: (data) => request('/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),

  // Orders & Checkout
  createOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  getOrders: () => request('/orders'),
  updateOrderStatus: (id, statusData) => request(`/orders/${id}`, { method: 'PUT', body: JSON.stringify(statusData) }),

  // M-Pesa Payment
  initiateMpesa: (paymentData) => request('/payments/mpesa/stkpush', { method: 'POST', body: JSON.stringify(paymentData) }),
  confirmMpesa: (confirmData) => request('/payments/mpesa/confirm', { method: 'POST', body: JSON.stringify(confirmData) }),

  // Supporters & Membership
  registerSupporter: (data) => request('/supporters', { method: 'POST', body: JSON.stringify(data) }),
  getSupporters: () => request('/supporters'),

  // Contact
  submitContact: (data) => request('/contact', { method: 'POST', body: JSON.stringify(data) }),
  getContacts: () => request('/contact'),

  // Fan Voting
  vote: (data) => request('/votes', { method: 'POST', body: JSON.stringify(data) }),
  getVotes: () => request('/votes'),

  // Admin Overview
  getAdminStats: () => request('/admin/stats')
};
