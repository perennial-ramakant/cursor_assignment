# Backend and Frontend Separation Guide

## Architecture Overview

This project is now completely separated into two independent applications:

1. **Backend (PHP CodeIgniter)** - REST API only
2. **Frontend (React)** - Standalone application that calls the REST API

## Backend Setup

### Location
```
backend/
```

### What It Does
- **ONLY** serves REST API endpoints at `/api/*`
- Handles all database operations
- Manages authentication (JWT)
- No frontend serving logic

### API Base URL
```
http://localhost:8080/api
```

Or in production:
```
https://your-backend-domain.com/api
```

### Running the Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies (if using Composer):
```bash
composer install
```

3. Configure database in `app/Config/Database.php`

4. Set up environment variables in `env` file

5. Run the server:
```bash
php spark serve
```

The backend will be available at `http://localhost:8080`

### API Documentation
See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

---

## Frontend Setup

### Location
```
frontend/
```

### What It Does
- Standalone React application
- Handles all UI and routing
- Makes API calls to backend
- No backend dependency for serving

### Configuration

The frontend uses environment variables to connect to the backend:

1. Create `.env` file in `frontend/` directory:
```env
REACT_APP_BACKEND_URL=http://localhost:8080
```

2. For production, update the URL:
```env
REACT_APP_BACKEND_URL=https://your-backend-domain.com
```

### Running the Frontend

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start development server:
```bash
npm start
# or
yarn start
```

The frontend will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in `frontend/build/` directory.

---

## Deployment

### Backend Deployment

1. Upload backend files to your server
2. Configure web server (Apache/Nginx) to point to `backend/public/`
3. Set up database connection
4. Configure environment variables
5. Ensure PHP 8.1+ is installed

### Frontend Deployment

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `build/` folder to:
   - Static hosting (Netlify, Vercel, GitHub Pages)
   - CDN
   - Any web server

3. Update `.env` or environment variables with production backend URL

4. Configure CORS on backend to allow requests from frontend domain

---

## API Integration

### Frontend API Service

The frontend uses `src/services/mockApi.js` to communicate with the backend.

**Base Configuration:**
```javascript
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8080";

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json"
  }
});
```

### Authentication

The frontend automatically includes JWT tokens in API requests:

```javascript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin-token") || localStorage.getItem("navya-token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Example API Calls

```javascript
import mockApi from "@/services/mockApi";

// Get products
const products = await mockApi.getProducts({ category: "Men" });

// Login
const result = await mockApi.login("email@example.com", "password");

// Create order
const order = await mockApi.createOrder({
  customerName: "John Doe",
  email: "john@example.com",
  // ... other fields
});
```

---

## CORS Configuration

The backend is configured to accept requests from any origin. If you need to restrict CORS:

1. Edit `backend/app/Config/Cors.php`
2. Update allowed origins, methods, and headers

---

## Environment Variables

### Backend

Create `backend/env` file:
```
CI_ENVIRONMENT = development
database.default.hostname = localhost
database.default.database = your_database
database.default.username = your_username
database.default.password = your_password
# ... other configs
```

### Frontend

Create `frontend/.env` file:
```
REACT_APP_BACKEND_URL=http://localhost:8080
```

For production:
```
REACT_APP_BACKEND_URL=https://api.yourdomain.com
```

---

## Key Points

1. **Complete Separation**: Backend and frontend are completely independent
2. **API Only**: Backend serves only REST APIs, no HTML/React serving
3. **Standalone Frontend**: Frontend can be deployed anywhere (Netlify, Vercel, etc.)
4. **Environment Variables**: Use `.env` files to configure backend URL
5. **CORS**: Backend is configured to accept requests from any origin

---

## Troubleshooting

### Frontend can't connect to backend

1. Check `REACT_APP_BACKEND_URL` in `.env` file
2. Verify backend is running
3. Check CORS configuration
4. Verify API endpoint URLs in browser network tab

### Authentication issues

1. Check if token is being stored in localStorage
2. Verify token is included in Authorization header
3. Check backend JWT configuration
4. Verify token hasn't expired

### CORS errors

1. Check `backend/app/Config/Cors.php` configuration
2. Verify allowed origins include frontend domain
3. Check browser console for specific CORS error

---

## Support

For API documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

For questions or issues, contact the development team.

