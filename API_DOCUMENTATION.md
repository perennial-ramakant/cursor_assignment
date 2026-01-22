# Navya Clothingo REST API Documentation

## Base URL

```
http://localhost:8080/api
```

Or in production:
```
https://your-domain.com/api
```

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Getting a Token

1. **Signup** - Creates a new user account and returns a token
2. **Login** - Authenticates existing user and returns a token

Store the token and include it in subsequent requests.

---

## API Endpoints

### 1. Status & Health Check

#### GET `/api/`
Check if API is running.

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Navya Clothingo API is live"
  }
}
```

#### GET `/api/status`
Get status check history.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "client_name": "test",
      "timestamp": "2024-01-01 12:00:00"
    }
  ]
}
```

#### POST `/api/status`
Create a status check entry.

**Request Body:**
```json
{
  "client_name": "test"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "client_name": "test",
    "timestamp": "2024-01-01 12:00:00"
  }
}
```

---

### 2. Authentication

#### POST `/api/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890" // optional
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer",
      "phone": "1234567890",
      "created_at": "2024-01-01 12:00:00"
    }
  }
}
```

**Error Responses:**
- `422` - Missing required fields
- `400` - Email already registered

#### POST `/api/auth/login`
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "admin", // or "customer"
      "phone": "1234567890",
      "created_at": "2024-01-01 12:00:00"
    }
  }
}
```

**Error Responses:**
- `422` - Missing email or password
- `401` - Invalid email or password

---

### 3. Products

#### GET `/api/products`
Get all products with optional filters.

**Query Parameters:**
- `category` (string) - Filter by category
- `subcategory` (string) - Filter by subcategory
- `featured` (boolean) - Filter featured products
- `minPrice` (number) - Minimum price
- `maxPrice` (number) - Maximum price
- `search` (string) - Search in name and description

**Example:**
```
GET /api/products?category=Men&featured=true&minPrice=100&maxPrice=500
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Cotton T-Shirt",
      "price": 299.99,
      "category": "Men",
      "subcategory": "T-Shirts",
      "description": "Comfortable cotton t-shirt",
      "material": "100% Cotton",
      "sizes": ["S", "M", "L", "XL"],
      "colors": ["Black", "White", "Blue"],
      "images": ["image1.jpg", "image2.jpg"],
      "featured": true,
      "inStock": true,
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

#### GET `/api/products/:id`
Get a single product by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Cotton T-Shirt",
    "price": 299.99,
    "category": "Men",
    "subcategory": "T-Shirts",
    "description": "Comfortable cotton t-shirt",
    "material": "100% Cotton",
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["Black", "White", "Blue"],
    "images": ["image1.jpg", "image2.jpg"],
    "featured": true,
    "inStock": true,
    "created_at": "2024-01-01 12:00:00"
  }
}
```

**Error Responses:**
- `404` - Product not found

#### POST `/api/products` (Admin Only)
Create a new product.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "name": "Cotton T-Shirt",
  "price": 299.99,
  "category": "Men",
  "subcategory": "T-Shirts",
  "description": "Comfortable cotton t-shirt",
  "material": "100% Cotton",
  "sizes": ["S", "M", "L", "XL"],
  "colors": ["Black", "White", "Blue"],
  "images": ["image1.jpg", "image2.jpg"],
  "featured": false,
  "inStock": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Cotton T-Shirt",
    ...
  }
}
```

**Error Responses:**
- `422` - Missing required fields
- `401` - Unauthorized (not admin)

#### PUT `/api/products/:id` (Admin Only)
Update a product.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "name": "Updated T-Shirt",
  "price": 349.99,
  "inStock": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Updated T-Shirt",
    ...
  }
}
```

**Error Responses:**
- `404` - Product not found
- `401` - Unauthorized (not admin)

#### DELETE `/api/products/:id` (Admin Only)
Delete a product.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Product deleted"
}
```

**Error Responses:**
- `404` - Product not found
- `401` - Unauthorized (not admin)

---

### 4. Categories

#### GET `/api/categories`
Get all categories.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Men",
      "description": "Men's clothing",
      "image": "men.jpg",
      "subcategories": ["T-Shirts", "Jeans", "Shirts"],
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

#### POST `/api/categories` (Admin Only)
Create a new category.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "name": "Women",
  "description": "Women's clothing",
  "image": "women.jpg",
  "subcategories": ["Dresses", "Tops", "Bottoms"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Women",
    ...
  }
}
```

**Error Responses:**
- `422` - Missing required fields
- `401` - Unauthorized (not admin)

#### PUT `/api/categories/:id` (Admin Only)
Update a category.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "name": "Updated Category",
  "description": "Updated description"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Updated Category",
    ...
  }
}
```

**Error Responses:**
- `404` - Category not found
- `401` - Unauthorized (not admin)

#### DELETE `/api/categories/:id` (Admin Only)
Delete a category.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Category deleted"
}
```

**Error Responses:**
- `404` - Category not found
- `401` - Unauthorized (not admin)

---

### 5. Orders

#### POST `/api/orders`
Create a new order (Public - customers can create orders).

**Request Body:**
```json
{
  "customerName": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "address": "123 Main St",
  "city": "New York",
  "pincode": "10001",
  "items": [
    {
      "productId": "1",
      "name": "Cotton T-Shirt",
      "quantity": 2,
      "price": 299.99
    }
  ],
  "total": 599.98,
  "userId": "1" // optional, if user is logged in
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "ORD001",
    "orderNumber": "ORD001",
    "customerName": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Main St",
    "city": "New York",
    "pincode": "10001",
    "items": [...],
    "total": 599.98,
    "status": "Pending",
    "orderDate": "2024-01-01",
    "deliveryDate": null,
    "userId": "1",
    "created_at": "2024-01-01 12:00:00"
  }
}
```

**Error Responses:**
- `422` - Missing required fields

#### GET `/api/orders` (Admin Only)
Get all orders.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ORD001",
      "orderNumber": "ORD001",
      "customerName": "John Doe",
      "email": "john@example.com",
      "status": "Pending",
      "total": 599.98,
      ...
    }
  ]
}
```

**Error Responses:**
- `401` - Unauthorized (not admin)

#### GET `/api/orders/:orderNumber` (Admin Only)
Get a single order by order number.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "ORD001",
    "orderNumber": "ORD001",
    "customerName": "John Doe",
    ...
  }
}
```

**Error Responses:**
- `404` - Order not found
- `401` - Unauthorized (not admin)

#### PATCH `/api/orders/:orderNumber/status` (Admin Only)
Update order status.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "status": "Shipped" // or "Pending", "Delivered"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "ORD001",
    "status": "Shipped",
    ...
  }
}
```

**Error Responses:**
- `404` - Order not found
- `422` - Invalid status
- `401` - Unauthorized (not admin)

**Valid Status Values:**
- `Pending`
- `Shipped`
- `Delivered`

---

### 6. Users

#### GET `/api/users` (Admin Only)
Get all users.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer",
      "phone": "1234567890",
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

**Error Responses:**
- `401` - Unauthorized (not admin)

---

### 7. Newsletter

#### POST `/api/newsletter/subscribe`
Subscribe to newsletter (Public).

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Subscribed successfully",
    "data": {
      "id": "1",
      "email": "john@example.com",
      "subscribed_date": "2024-01-01",
      "created_at": "2024-01-01 12:00:00"
    }
  }
}
```

**Error Responses:**
- `422` - Email is required
- `400` - Email already subscribed

#### GET `/api/newsletter/subscribers` (Admin Only)
Get all newsletter subscribers.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "email": "john@example.com",
      "subscribed_date": "2024-01-01",
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

**Error Responses:**
- `401` - Unauthorized (not admin)

---

### 8. Contact

#### POST `/api/contact`
Submit contact form (Public).

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Inquiry",
  "message": "I have a question about your products"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

**Error Responses:**
- `422` - Missing required fields

---

### 9. Dashboard

#### GET `/api/dashboard/stats` (Admin Only)
Get dashboard statistics.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 150,
    "totalProducts": 50,
    "totalOrders": 200,
    "totalRevenue": 50000.00,
    "pendingOrders": 10,
    "shippedOrders": 5,
    "deliveredOrders": 185
  }
}
```

**Error Responses:**
- `401` - Unauthorized (not admin)

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message here",
  "data": null
}
```

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

---

## CORS Configuration

The API is configured to accept requests from any origin. CORS headers are automatically handled.

---

## Rate Limiting

Currently, there is no rate limiting implemented. Consider implementing rate limiting for production use.

---

## Notes

1. All timestamps are in `YYYY-MM-DD HH:MM:SS` format
2. All prices are in decimal format (e.g., `299.99`)
3. IDs are returned as strings for consistency
4. Admin endpoints require both JWT authentication and admin role
5. The JWT token should be included in the `Authorization` header as `Bearer <token>`

---

## Example Frontend Integration

```javascript
// Using axios
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Example: Get products
const getProducts = async () => {
  try {
    const response = await apiClient.get('/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

// Example: Create order
const createOrder = async (orderData) => {
  try {
    const response = await apiClient.post('/orders', orderData);
    return response.data;
  } catch (error) {
    console.error('Error creating order:', error);
  }
};
```

---

## Support

For API support or questions, please contact the development team.

