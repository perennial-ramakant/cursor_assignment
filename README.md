# Navya Clothingo - E-Commerce Platform

![Navya Clothingo](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-19.0.0-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-47A248)

A premium luxury e-commerce platform for Navya Clothingo, featuring a modern React frontend with mock API integration, ready for backend integration.

**Tagline:** *Where Comfort Meets Confidence*

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Local Installation](#local-installation)
- [Environment Configuration](#environment-configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Deployment Setup](#deployment-setup)
- [Admin Access](#admin-access)
- [Mock API Documentation](#mock-api-documentation)
- [Backend Integration Guide](#backend-integration-guide)
- [Troubleshooting](#troubleshooting)

---

## 🌟 Overview

Navya Clothingo is a full-featured e-commerce platform built with a premium luxury design aesthetic. The application includes both customer-facing pages and a comprehensive admin panel for managing products, categories, orders, and users.

**Live Demo:**

---

## ✨ Features

### Customer Features
- 🏠 **Home Page** - Hero banner, categories, featured products, newsletter subscription
- 🛍️ **Shop Page** - Product browsing with advanced filters (category, price, search)
- 📦 **Product Details** - Image gallery, size/color selection, add to cart
- 🛒 **Shopping Cart** - View items, update quantities, proceed to checkout
- 💳 **Checkout** - Customer information, shipping address, order placement
- 🔐 **Authentication** - Login/Signup with JWT-based session management
- 📄 **Additional Pages** - About Us, Contact, Coming Soon

### Admin Features
- 📊 **Dashboard** - Revenue, orders, products, and user statistics
- 📦 **Product Management** - Add, edit, delete products with images
- 🗂️ **Category Management** - Manage categories and subcategories
- 📋 **Order Management** - View orders, update status (Pending → Shipped → Delivered)
- 👥 **User Management** - View registered customers
- 📧 **Newsletter Management** - Manage subscribers, export to CSV

### Design Features
- 🎨 Premium luxury theme with gradient colors (amber, rose, purple)
- 📱 Fully responsive design for all devices
- ⚡ Smooth animations and transitions
- 🖼️ Optimized image loading
- 🎯 Modern UI with Shadcn components

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19.0.0
- **Styling:** Tailwind CSS 3.4.17
- **UI Components:** Radix UI (Shadcn/UI)
- **Routing:** React Router DOM 7.5.1
- **HTTP Client:** Axios 1.8.4
- **State Management:** React Context API
- **Form Handling:** React Hook Form 7.56.2
- **Notifications:** Sonner 2.0.3
- **Build Tool:** Create React App with Craco

### Backend
- **Framework:** FastAPI
- **Database:** MongoDB with Motor (async driver)
- **Authentication:** JWT-based (mock implementation)
- **API Prefix:** `/api`

### Development Tools
- **Package Manager:** Yarn 1.22.22
- **Process Manager:** Supervisor
- **Linting:** ESLint 9.23.0
- **Code Editor:** VS Code recommended

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js:** v18.x or higher
- **Yarn:** v1.22.22 or higher
- **Python:** 3.9+ (for backend)
- **MongoDB:** 5.0+ (local or remote)
- **Git:** Latest version

### System Requirements
- **OS:** Linux, macOS, or Windows (WSL2 recommended)
- **RAM:** Minimum 4GB (8GB recommended)
- **Disk Space:** At least 2GB free space

---

## 🚀 Local Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd navya-clothingo
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
yarn install
```

**Key Frontend Dependencies:**
```json
{
  "@radix-ui/*": "^1.x.x - ^2.x.x",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "react-router-dom": "^7.5.1",
  "tailwindcss": "^3.4.17",
  "axios": "^1.8.4",
  "sonner": "^2.0.3",
  "lucide-react": "^0.507.0"
}
```

### Step 3: Install Backend Dependencies

```bash
cd ../backend
pip install -r requirements.txt
```

**Key Backend Dependencies:**
```txt
fastapi
uvicorn[standard]
motor
python-dotenv
pydantic
```

### Step 4: Install MongoDB

**Ubuntu/Debian:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
Download and install from [MongoDB Official Site](https://www.mongodb.com/try/download/community)

---

## ⚙️ Environment Configuration

### Frontend Environment Variables

Create `/app/frontend/.env`:

```env
# Backend API URL
REACT_APP_BACKEND_URL=http://localhost:8001

# WebSocket configuration (for development)
WDS_SOCKET_PORT=443

# Feature flags
REACT_APP_ENABLE_VISUAL_EDITS=false
ENABLE_HEALTH_CHECK=false
```

**Production Configuration:**
```env
REACT_APP_BACKEND_URL=https://your-domain.com
WDS_SOCKET_PORT=443
```

### Backend Environment Variables

Create `/app/backend/.env`:

```env
# MongoDB Configuration
MONGO_URL=mongodb://localhost:27017
DB_NAME=navya_clothingo

# CORS Configuration
CORS_ORIGINS=http://localhost:3000,http://localhost:8001

# Auth / Security
JWT_SECRET=replace-with-a-secure-random-string
# Optional: override default (24h) session duration
# ACCESS_TOKEN_EXPIRE_MINUTES=1440

# Optional: For production
# MONGO_URL=mongodb+srv://user:password@cluster.mongodb.net
# CORS_ORIGINS=https://your-frontend-domain.com
```

---

## 🏃 Running the Application

### Development Mode

#### Option 1: Using Supervisor (Recommended)

Create `/etc/supervisor/conf.d/supervisord.conf`:

```ini
[supervisord]
nodaemon=true
logfile=/var/log/supervisor/supervisord.log
pidfile=/var/run/supervisord.pid

[program:frontend]
command=yarn start
directory=/app/frontend
autostart=true
autorestart=true
stdout_logfile=/var/log/supervisor/frontend.log
stderr_logfile=/var/log/supervisor/frontend_err.log
environment=PORT=3000

[program:backend]
command=/root/.venv/bin/uvicorn server:app --host 0.0.0.0 --port 8001 --reload
directory=/app/backend
autostart=true
autorestart=true
stdout_logfile=/var/log/supervisor/backend.log
stderr_logfile=/var/log/supervisor/backend_err.log
```

**Start Services:**
```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start all
```

**Check Status:**
```bash
sudo supervisorctl status
```

**View Logs:**
```bash
# Frontend logs
tail -f /var/log/supervisor/frontend.out.log
tail -f /var/log/supervisor/frontend.err.log

# Backend logs
tail -f /var/log/supervisor/backend.out.log
tail -f /var/log/supervisor/backend.err.log
```

#### Option 2: Manual Start

**Terminal 1 - Start MongoDB:**
```bash
mongod --dbpath /data/db
```

**Terminal 2 - Start Backend:**
```bash
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**Terminal 3 - Start Frontend:**
```bash
cd frontend
yarn start
```

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8001
- **API Documentation:** http://localhost:8001/docs
- **Admin Panel:** http://localhost:3000/admin/login

---

## 📁 Project Structure

```
navya-clothingo/
├── frontend/                      # React frontend application
│   ├── public/                    # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/            # Admin-specific components
│   │   │   │   └── AdminLayout.js
│   │   │   ├── shared/           # Shared components
│   │   │   │   ├── Navbar.js
│   │   │   │   └── Footer.js
│   │   │   └── ui/               # Shadcn UI components
│   │   │       ├── button.jsx
│   │   │       ├── input.jsx
│   │   │       ├── select.jsx
│   │   │       ├── dialog.jsx
│   │   │       ├── tabs.jsx
│   │   │       ├── carousel.jsx
│   │   │       └── ... (30+ components)
│   │   ├── context/              # React Context
│   │   │   ├── CartContext.js    # Shopping cart state
│   │   │   └── AuthContext.js    # Authentication state
│   │   ├── pages/
│   │   │   ├── customer/         # Customer-facing pages
│   │   │   │   ├── HomePage.js
│   │   │   │   ├── ShopPage.js
│   │   │   │   ├── ProductDetailPage.js
│   │   │   │   ├── CartPage.js
│   │   │   │   ├── CheckoutPage.js
│   │   │   │   ├── LoginPage.js
│   │   │   │   ├── SignupPage.js
│   │   │   │   ├── AboutPage.js
│   │   │   │   ├── ContactPage.js
│   │   │   │   └── ComingSoonPage.js
│   │   │   └── admin/            # Admin panel pages
│   │   │       ├── AdminLogin.js
│   │   │       ├── AdminDashboard.js
│   │   │       ├── AdminProducts.js
│   │   │       ├── AdminCategories.js
│   │   │       ├── AdminOrders.js
│   │   │       ├── AdminUsers.js
│   │   │       └── AdminNewsletter.js
│   │   ├── services/
│   │   │   └── mockApi.js        # Mock API service
│   │   ├── App.js                # Main app component
│   │   ├── App.css               # Global styles
│   │   └── index.css             # Tailwind imports
│   ├── package.json              # Frontend dependencies
│   ├── tailwind.config.js        # Tailwind configuration
│   └── .env                      # Frontend environment variables
│
├── backend/                       # FastAPI backend
│   ├── server.py                 # Main FastAPI application
│   ├── requirements.txt          # Python dependencies
│   └── .env                      # Backend environment variables
│
├── tests/                        # Test directory
├── scripts/                      # Utility scripts
└── README.md                     # This file
```

---

## 🚢 Deployment Setup

### Prerequisites for Deployment

1. **Domain Name:** Configure your domain DNS
2. **SSL Certificate:** Use Let's Encrypt or similar
3. **Server:** Linux server (Ubuntu 20.04+ recommended)
4. **MongoDB:** Production database (MongoDB Atlas or self-hosted)

### Deployment Steps

#### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install required packages
sudo apt install -y nodejs npm python3 python3-pip mongodb supervisor nginx

# Install Yarn
npm install -g yarn
```

#### 2. Clone and Setup Application

```bash
# Clone repository
cd /app
git clone <repository-url> .

# Install dependencies
cd frontend && yarn install
cd ../backend && pip3 install -r requirements.txt
```

#### 3. Configure Environment Variables

Update `.env` files with production values:

**Frontend (.env):**
```env
REACT_APP_BACKEND_URL=https://your-domain.com
WDS_SOCKET_PORT=443
```

**Backend (.env):**
```env
MONGO_URL=mongodb+srv://user:password@cluster.mongodb.net
DB_NAME=navya_clothingo_prod
CORS_ORIGINS=https://your-domain.com
```

#### 4. Build Frontend for Production

```bash
cd /app/frontend
yarn build
```

#### 5. Configure Nginx

Create `/etc/nginx/sites-available/navya-clothingo`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /app/frontend/build;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/navya-clothingo /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. Setup SSL with Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

#### 7. Configure Supervisor for Production

Use the supervisor configuration from the "Running the Application" section, but update commands:

```ini
[program:backend]
command=/usr/bin/python3 -m uvicorn server:app --host 0.0.0.0 --port 8001 --workers 4
directory=/app/backend
```

#### 8. Start Services

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start all
```

### Deployment Verification

```bash
# Check services status
sudo supervisorctl status

# Check Nginx status
sudo systemctl status nginx

# Check MongoDB connection
mongosh --eval "db.adminCommand('ping')"

# Check application logs
sudo tail -f /var/log/supervisor/backend.err.log
sudo tail -f /var/log/supervisor/frontend.err.log
```

---

## 🔐 Admin Access

### Default Admin Credentials

**Login URL:** `/admin/login`

```
Email: admin@navya.com
Password: admin123
```

⚠️ **Important:** Change these credentials in production!

### Admin Features

- **Dashboard:** View statistics and overview
- **Products:** Manage all products (CRUD operations)
- **Categories:** Manage categories and subcategories
- **Orders:** View and update order status
- **Users:** View registered customers
- **Newsletter:** Manage email subscribers

---

## 📡 Mock API Documentation

The application currently uses a mock API service located at `/app/frontend/src/services/mockApi.js`.

### Available Endpoints (Mock)

#### Products
```javascript
// Get all products (with filters)
mockApi.getProducts({ 
  category: 'Women\'s Wear',
  subcategory: 'Kurtas',
  minPrice: 500,
  maxPrice: 2000,
  search: 'silk',
  featured: true
})

// Get product by ID
mockApi.getProductById(1)

// Add product
mockApi.addProduct(productData)

// Update product
mockApi.updateProduct(id, productData)

// Delete product
mockApi.deleteProduct(id)
```

#### Categories
```javascript
// Get all categories
mockApi.getCategories()

// Add category
mockApi.addCategory(categoryData)

// Update category
mockApi.updateCategory(id, categoryData)

// Delete category
mockApi.deleteCategory(id)
```

#### Orders
```javascript
// Get all orders
mockApi.getOrders()

// Get order by ID
mockApi.getOrderById(id)

// Create order
mockApi.createOrder(orderData)

// Update order status
mockApi.updateOrderStatus(id, 'Shipped')
```

#### Users & Authentication
```javascript
// Login
mockApi.login(email, password)

// Signup
mockApi.signup({ name, email, password })

// Get users
mockApi.getUsers()
```

#### Newsletter
```javascript
// Subscribe to newsletter
mockApi.subscribeNewsletter(email)

// Get subscribers
mockApi.getNewsletterSubscribers()
```

#### Dashboard
```javascript
// Get dashboard statistics
mockApi.getDashboardStats()
```

### Mock Data Structure

**Product:**
```javascript
{
  id: 1,
  name: "Elegant Silk Kurta",
  price: 2499,
  category: "Women's Wear",
  subcategory: "Kurtas",
  description: "Beautiful silk kurta...",
  material: "Pure Silk",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Maroon", "Gold", "Navy Blue"],
  images: ["url1", "url2"],
  featured: true,
  inStock: true
}
```

**Category:**
```javascript
{
  id: 1,
  name: "Women's Wear",
  subcategories: ["Kurtas", "Short Kurtis", "Tops", "Pants"],
  image: "url",
  description: "Elegant collection..."
}
```

**Order:**
```javascript
{
  id: "ORD001",
  userId: 1,
  customerName: "John Doe",
  email: "john@example.com",
  phone: "+91 9876543210",
  address: "123 Street, City",
  items: [{ productId, name, quantity, price, size, color }],
  total: 4998,
  status: "Pending", // "Pending" | "Shipped" | "Delivered"
  orderDate: "2024-01-20",
  deliveryDate: null
}
```

---

## 🔌 Backend Integration Guide

> ✅ The FastAPI app in `backend/server.py` now ships with fully functional
> product, category, order, user, auth, newsletter, contact, and dashboard
> endpoints. The React frontend talks to these endpoints through
> `src/services/mockApi.js`, which now acts as the API client.

### Replacing Mock API with Real Backend

#### Step 1: Create API Service

Create `/app/frontend/src/services/api.js`:

```javascript
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

// Create axios instance
const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('navya-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Products
export const getProducts = (filters) => api.get('/products', { params: filters });
export const getProductById = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

// Categories
export const getCategories = () => api.get('/categories');
export const createCategory = (data) => api.post('/categories', data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

// Orders
export const getOrders = () => api.get('/orders');
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const createOrder = (data) => api.post('/orders', data);
export const updateOrderStatus = (id, status) => 
  api.patch(`/orders/${id}/status`, { status });

// Auth
export const login = (credentials) => api.post('/auth/login', credentials);
export const signup = (userData) => api.post('/auth/signup', userData);
export const getUsers = () => api.get('/users');

// Newsletter
export const subscribeNewsletter = (email) => 
  api.post('/newsletter/subscribe', { email });
export const getNewsletterSubscribers = () => api.get('/newsletter/subscribers');

// Dashboard
export const getDashboardStats = () => api.get('/dashboard/stats');

export default api;
```

#### Step 2: Update Component Imports

Replace mock API imports in components:

```javascript
// Before
import mockApi from '@/services/mockApi';

// After
import * as api from '@/services/api';

// Usage
const response = await api.getProducts(filters);
```

#### Step 3: Handle API Responses

Update response handling:

```javascript
// Mock API returns: { success: true, data: [...] }
// Real API returns: { data: [...] } directly

// Before (Mock)
const response = await mockApi.getProducts();
if (response.success) {
  setProducts(response.data);
}

// After (Real API)
try {
  const response = await api.getProducts();
  setProducts(response.data);
} catch (error) {
  console.error('Error:', error.response?.data);
}
```

### Backend API Endpoints Structure

Your FastAPI backend should implement these endpoints:

```
GET    /api/products              - Get all products
GET    /api/products/{id}         - Get product by ID
POST   /api/products              - Create product
PUT    /api/products/{id}         - Update product
DELETE /api/products/{id}         - Delete product

GET    /api/categories            - Get all categories
POST   /api/categories            - Create category
PUT    /api/categories/{id}       - Update category
DELETE /api/categories/{id}       - Delete category

GET    /api/orders                - Get all orders
GET    /api/orders/{id}           - Get order by ID
POST   /api/orders                - Create order
PATCH  /api/orders/{id}/status    - Update order status

POST   /api/auth/login            - User login
POST   /api/auth/signup           - User signup
GET    /api/users                 - Get all users

POST   /api/newsletter/subscribe  - Subscribe to newsletter
GET    /api/newsletter/subscribers - Get subscribers

GET    /api/dashboard/stats       - Get dashboard statistics
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Frontend Not Starting

**Error:** `Cannot find module`
```bash
# Solution: Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
yarn install
```

**Error:** `Port 3000 already in use`
```bash
# Solution: Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

#### 2. Backend Issues

**Error:** `ModuleNotFoundError`
```bash
# Solution: Reinstall Python dependencies
cd backend
pip install -r requirements.txt --force-reinstall
```

**Error:** `MongoDB connection failed`
```bash
# Solution: Check MongoDB status
sudo systemctl status mongodb
sudo systemctl restart mongodb
```

#### 3. Build Issues

**Error:** `JavaScript heap out of memory`
```bash
# Solution: Increase Node memory
export NODE_OPTIONS="--max-old-space-size=4096"
yarn build
```

#### 4. Image Loading Issues

If images are not loading:
1. Check browser console for CORS errors
2. Verify image URLs are accessible
3. Check network tab for failed requests

#### 5. Supervisor Issues

**Services not starting:**
```bash
# Check supervisor logs
sudo tail -f /var/log/supervisor/supervisord.log

# Restart supervisor
sudo supervisorctl restart all

# Check individual service
sudo supervisorctl status frontend
sudo supervisorctl status backend
```

### Health Check Script

Create a health check script `/app/scripts/health-check.sh`:

```bash
#!/bin/bash
# health-check.sh

echo "=== Navya Clothingo Health Check ==="

# Check frontend
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend: Running"
else
    echo "❌ Frontend: Down"
fi

# Check backend
if curl -s http://localhost:8001/api/ > /dev/null; then
    echo "✅ Backend: Running"
else
    echo "❌ Backend: Down"
fi

# Check MongoDB
if mongosh --eval "db.adminCommand('ping')" > /dev/null 2>&1; then
    echo "✅ MongoDB: Running"
else
    echo "❌ MongoDB: Down"
fi

echo "======================================"
```

Make it executable:
```bash
chmod +x /app/scripts/health-check.sh
./app/scripts/health-check.sh
```

---

## 📝 License

This project is proprietary software for Navya Clothingo.

---

## 📧 Support

For support and queries:
- **Email:** support@navyaclothingo.com
- **Website:** https://navyaclothingo.com

---

## 🎉 Acknowledgments

- **UI Components:** [Shadcn/UI](https://ui.shadcn.com/)
- **Icons:** [Lucide Icons](https://lucide.dev/)
- **Images:** [Unsplash](https://unsplash.com/)
- **Framework:** [React](https://react.dev/) & [FastAPI](https://fastapi.tiangolo.com/)

---

**Built with ❤️ for Navya Clothingo**

*Version 1.0.0 - Production Ready*
