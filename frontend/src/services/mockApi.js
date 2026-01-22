import axios from "axios";

// Auto-detect API URL based on environment
const getApiBaseUrl = () => {
  // Check if we're in production (deployed site)
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname === 'navyaclothingo.com' || hostname === 'www.navyaclothingo.com') {
      return 'https://api.navyaclothingo.com/public';
    }
  }
  
  // Use environment variable if set (for build-time configuration)
  if (process.env.REACT_APP_BACKEND_URL) {
    return process.env.REACT_APP_BACKEND_URL;
  }
  
  // Default to localhost for development
  return 'http://localhost/navyaclothingonew/backend/public';
};

const API_BASE_URL = getApiBaseUrl();

// Log API configuration for debugging
console.log('API Configuration:', {
  API_BASE_URL,
  fullBaseURL: `${API_BASE_URL}/api`,
  env: process.env.NODE_ENV
});

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 10000, // 10 second timeout
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const adminToken = localStorage.getItem("admin-token");
    const userToken = localStorage.getItem("navya-token");
    const token = adminToken || userToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

const handleError = (error) => {
  // Log error for debugging
  console.error('API Error:', {
    message: error.message,
    response: error.response?.data,
    status: error.response?.status,
    url: error.config?.url,
    baseURL: error.config?.baseURL
  });

  const message =
    error.response?.data?.detail ||
    error.response?.data?.message ||
    error.message ||
    "Something went wrong";
  return { success: false, message };
};

const request = async (promise) => {
  try {
    const { data } = await promise;
    // Log successful requests in development
    if (process.env.NODE_ENV === 'development') {
      console.log('API Success:', data);
    }
    return data;
  } catch (error) {
    return handleError(error);
  }
};

export const mockApi = {
  getProducts: (filters = {}) => request(apiClient.get("/products", { params: filters })),
  getProductById: (id) => request(apiClient.get(`/products/${id}`)),
  addProduct: (productData) => request(apiClient.post("/products", productData)),
  updateProduct: (id, productData) => request(apiClient.put(`/products/${id}`, productData)),
  deleteProduct: (id) => request(apiClient.delete(`/products/${id}`)),

  getCategories: () => request(apiClient.get("/categories")),
  addCategory: (categoryData) => request(apiClient.post("/categories", categoryData)),
  updateCategory: (id, categoryData) => request(apiClient.put(`/categories/${id}`, categoryData)),
  deleteCategory: (id) => request(apiClient.delete(`/categories/${id}`)),

  getOrders: () => request(apiClient.get("/orders")),
  getOrderByNumber: (orderNumber) => request(apiClient.get(`/orders/${orderNumber}`)),
  createOrder: (orderData) => request(apiClient.post("/orders", orderData)),
  updateOrderStatus: (orderNumber, status) => request(apiClient.patch(`/orders/${orderNumber}/status`, { status })),

  getUsers: () => request(apiClient.get("/users")),
  login: (email, password) => request(apiClient.post("/auth/login", { email, password })),
  signup: (userData) => request(apiClient.post("/auth/signup", userData)),
  getMe: () => request(apiClient.get("/auth/me")),
  getMyOrders: () => request(apiClient.get("/orders/my-orders")),
  
  // Cart endpoints (customer only)
  getCart: () => request(apiClient.get("/cart")),
  addToCartApi: (cartData) => request(apiClient.post("/cart", cartData)),
  updateCartItem: (cartId, quantity) => request(apiClient.put(`/cart/${cartId}`, { quantity })),
  removeCartItem: (cartId) => request(apiClient.delete(`/cart/${cartId}`)),
  clearCartApi: () => request(apiClient.delete("/cart")),

  subscribeNewsletter: (email) => request(apiClient.post("/newsletter/subscribe", { email })),
  getNewsletterSubscribers: () => request(apiClient.get("/newsletter/subscribers")),

  submitContact: (contactData) => request(apiClient.post("/contact", contactData)),
  getDashboardStats: () => request(apiClient.get("/dashboard/stats")),

  // Homepage settings endpoints
  getHomepageSettings: () => request(apiClient.get("/homepage")),
  updateHomepageSettings: (settingsData) => request(apiClient.put("/homepage", settingsData)),

  // Image upload endpoints
  uploadImage: (formData) => {
    const token = typeof window !== "undefined" ? (localStorage.getItem("admin-token") || localStorage.getItem("navya-token") || "") : "";
    
    // Use axios directly with proper headers for multipart/form-data
    // Don't set Content-Type - let axios set it automatically with boundary
    const headers = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return request(axios.post(`${API_BASE_URL}/api/upload/image`, formData, {
      headers: headers,
      timeout: 30000, // 30 second timeout for file uploads
    }));
  },
  uploadImages: (formData) => {
    const token = typeof window !== "undefined" ? (localStorage.getItem("admin-token") || localStorage.getItem("navya-token") || "") : "";
    
    // Use axios directly with proper headers for multipart/form-data
    // Don't set Content-Type - let axios set it automatically with boundary
    const headers = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return request(axios.post(`${API_BASE_URL}/api/upload/images`, formData, {
      headers: headers,
      timeout: 30000, // 30 second timeout for file uploads
    }));
  },

  // Status endpoints (optional - for health checks)
  getApiStatus: () => request(apiClient.get("/")),
  getStatusHistory: () => request(apiClient.get("/status")),
  createStatusCheck: (clientName) => request(apiClient.post("/status", { client_name: clientName }))
};

export default mockApi;
