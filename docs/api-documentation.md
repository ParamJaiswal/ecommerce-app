# E-Commerce API Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Base URL](#base-url)
3. [Authentication](#authentication)
4. [Error Handling](#error-handling)
5. [Rate Limiting](#rate-limiting)
6. [Endpoints](#endpoints)
   - [Authentication](#authentication-endpoints)
   - [Products](#products-endpoints)
   - [Categories](#categories-endpoints)
   - [Cart](#cart-endpoints)
   - [Orders](#orders-endpoints)
   - [Reviews](#reviews-endpoints)
   - [Wishlist](#wishlist-endpoints)
   - [User Profile](#user-profile-endpoints)
   - [Admin](#admin-endpoints)

---

## Overview

This RESTful API powers the e-commerce application, providing endpoints for product management, user authentication, shopping cart, orders, and administrative functions.

### Key Features
- JWT-based authentication
- Role-based access control (Customer/Admin)
- Pagination support
- Advanced filtering and search
- Image upload support
- Order tracking
- Review system

### API Version
Current Version: **v1**

---

## Base URL

```
Development: http://localhost:5000/api
Production:  https://your-domain.com/api
```

---

## Authentication

### JWT Token Authentication

Most endpoints require authentication. Include the JWT token in the request header:

```http
Authorization: Bearer <your_jwt_token>
```

### Token Lifecycle
- **Expiration**: 30 days
- **Storage**: Client-side (localStorage/sessionStorage)
- **Refresh**: Re-login required after expiration

### Authorization Levels

| Level | Description | Example Endpoints |
|-------|-------------|-------------------|
| Public | No authentication required | GET /products, GET /products/:id |
| Customer | Valid JWT token required | POST /cart, GET /orders |
| Admin | JWT token + admin role required | POST /products, DELETE /users/:id |

---

## Error Handling

### Standard Error Response

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

### HTTP Status Codes

| Code | Description | Common Causes |
|------|-------------|---------------|
| 200 | OK | Successful GET, PUT, PATCH |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Invalid input, validation errors |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate entry (e.g., email exists) |
| 500 | Internal Server Error | Server-side error |

### Common Error Examples

```json
// Validation Error
{
  "success": false,
  "error": "Please provide email and password"
}

// Unauthorized
{
  "success": false,
  "error": "Not authorized to access this route"
}

// Not Found
{
  "success": false,
  "error": "Product not found with id of 507f1f77bcf86cd799439011"
}
```

---

## Rate Limiting

- **Rate Limit**: 100 requests per 15 minutes per IP
- **Response Header**: `X-RateLimit-Remaining`
- **Exceeded Response**: 429 Too Many Requests

```json
{
  "success": false,
  "error": "Too many requests, please try again later"
}
```

---

## Endpoints

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint:** `POST /auth/register`

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "phone": "+1234567890"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer",
      "createdAt": "2025-01-15T10:30:00.000Z"
    }
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "User already exists with this email"
}
```

---

### Login User

Authenticate user and receive JWT token.

**Endpoint:** `POST /auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer"
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

---

### Get Current User

Get logged-in user's profile information.

**Endpoint:** `GET /auth/me`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "customer",
    "addresses": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001",
      "country": "USA",
      "isDefault": true
    }
  ]
}
```

---

### Add Address

Add new address to profile.

**Endpoint:** `POST /profile/addresses`

**Access:** Protected (Customer/Admin)

**Request Body:**
```json
{
  "street": "456 Oak Ave",
  "city": "Los Angeles",
  "state": "CA",
  "zipCode": "90001",
  "country": "USA",
  "isDefault": false
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439081",
    "street": "456 Oak Ave",
    "city": "Los Angeles",
    "state": "CA",
    "zipCode": "90001",
    "country": "USA",
    "isDefault": false
  }
}
```

---

### Update Address

Update existing address.

**Endpoint:** `PUT /profile/addresses/:id`

**Access:** Protected (Customer/Admin)

**Request Body:**
```json
{
  "street": "456 Oak Avenue Suite 200",
  "isDefault": true
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439081",
    "street": "456 Oak Avenue Suite 200",
    "isDefault": true
  }
}
```

---

### Delete Address

Delete address from profile.

**Endpoint:** `DELETE /profile/addresses/:id`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Address deleted successfully"
}
```

---

## Admin Endpoints

### Get Dashboard Statistics

Get admin dashboard statistics.

**Endpoint:** `GET /admin/dashboard`

**Access:** Protected (Admin only)

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "totalUsers": 1523,
    "totalProducts": 342,
    "totalOrders": 4567,
    "totalRevenue": 234567.89,
    "recentOrders": [
      {
        "_id": "507f1f77bcf86cd799439050",
        "user": "John Doe",
        "totalPrice": 559.96,
        "status": "processing",
        "createdAt": "2025-01-15T10:30:00.000Z"
      }
    ],
    "lowStockProducts": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Wireless Headphones",
        "stock": 5
      }
    ],
    "salesByMonth": [
      { "month": "January", "sales": 45678.90 },
      { "month": "February", "sales": 52345.67 }
    ],
    "topSellingProducts": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Wireless Headphones",
        "totalSold": 234
      }
    ]
  }
}
```

---

### Get All Users (Admin)

Get list of all registered users.

**Endpoint:** `GET /admin/users`

**Access:** Protected (Admin only)

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `role`: Filter by role (customer, admin)
- `search`: Search by name or email

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer",
      "phone": "+1234567890",
      "totalOrders": 12,
      "totalSpent": 2345.67,
      "createdAt": "2025-01-10T08:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 1523,
    "pages": 77
  }
}
```

---

### Get Single User (Admin)

Get detailed information about a specific user.

**Endpoint:** `GET /admin/users/:id`

**Access:** Protected (Admin only)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer",
    "phone": "+1234567890",
    "addresses": [...],
    "orders": [
      {
        "_id": "507f1f77bcf86cd799439050",
        "totalPrice": 559.96,
        "status": "delivered",
        "createdAt": "2025-01-15T10:30:00.000Z"
      }
    ],
    "totalOrders": 12,
    "totalSpent": 2345.67,
    "createdAt": "2025-01-10T08:00:00.000Z",
    "lastLogin": "2025-01-15T09:00:00.000Z"
  }
}
```

---

### Update User (Admin)

Update user information or role.

**Endpoint:** `PUT /admin/users/:id`

**Access:** Protected (Admin only)

**Request Body:**
```json
{
  "role": "admin",
  "name": "John Doe Updated"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe Updated",
    "role": "admin",
    "updatedAt": "2025-01-15T11:00:00.000Z"
  }
}
```

---

### Delete User (Admin)

Delete a user account.

**Endpoint:** `DELETE /admin/users/:id`

**Access:** Protected (Admin only)

**Success Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Cannot delete user with active orders"
}
```

---

### Get All Orders (Admin)

Get list of all orders in the system.

**Endpoint:** `GET /admin/orders`

**Access:** Protected (Admin only)

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `status`: Filter by status (pending, processing, shipped, delivered, cancelled)
- `startDate`: Filter orders from date (YYYY-MM-DD)
- `endDate`: Filter orders to date (YYYY-MM-DD)
- `minAmount`: Minimum order amount
- `maxAmount`: Maximum order amount

**Example Request:**
```
GET /admin/orders?status=pending&page=1&limit=20
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439050",
      "user": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "totalPrice": 559.96,
      "status": "pending",
      "isPaid": false,
      "itemCount": 2,
      "createdAt": "2025-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 4567,
    "pages": 229
  }
}
```

---

### Update Order Status (Admin)

Update order status.

**Endpoint:** `PUT /admin/orders/:id/status`

**Access:** Protected (Admin only)

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439050",
    "status": "shipped",
    "updatedAt": "2025-01-16T10:00:00.000Z"
  }
}
```

---

### Mark Order as Delivered (Admin)

Mark order as delivered.

**Endpoint:** `PUT /admin/orders/:id/deliver`

**Access:** Protected (Admin only)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439050",
    "status": "delivered",
    "isDelivered": true,
    "deliveredAt": "2025-01-17T14:30:00.000Z"
  }
}
```

---

### Get Inventory Report (Admin)

Get inventory status report.

**Endpoint:** `GET /admin/inventory`

**Access:** Protected (Admin only)

**Query Parameters:**
- `lowStock`: Show products below threshold (default: 10)
- `outOfStock`: Show only out of stock products

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "totalProducts": 342,
    "inStockProducts": 320,
    "lowStockProducts": 15,
    "outOfStockProducts": 7,
    "products": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Wireless Headphones",
        "stock": 5,
        "status": "low_stock",
        "totalSold": 234,
        "lastRestocked": "2025-01-10T08:00:00.000Z"
      }
    ]
  }
}
```

---

### Update Product Stock (Admin)

Update product stock quantity.

**Endpoint:** `PUT /admin/products/:id/stock`

**Access:** Protected (Admin only)

**Request Body:**
```json
{
  "stock": 100,
  "operation": "add"
}
```

**Note:** `operation` can be "add", "subtract", or "set"

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Wireless Headphones",
    "stock": 105,
    "updatedAt": "2025-01-15T11:00:00.000Z"
  }
}
```

---

### Get Sales Report (Admin)

Get sales analytics and reports.

**Endpoint:** `GET /admin/reports/sales`

**Access:** Protected (Admin only)

**Query Parameters:**
- `startDate`: Start date (YYYY-MM-DD)
- `endDate`: End date (YYYY-MM-DD)
- `groupBy`: Group by (day, week, month, year)

**Example Request:**
```
GET /admin/reports/sales?startDate=2025-01-01&endDate=2025-01-31&groupBy=day
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "totalRevenue": 234567.89,
    "totalOrders": 1234,
    "averageOrderValue": 190.08,
    "salesByPeriod": [
      {
        "date": "2025-01-15",
        "revenue": 12345.67,
        "orders": 65,
        "customers": 58
      }
    ],
    "topCategories": [
      {
        "category": "Electronics",
        "revenue": 145678.90,
        "orders": 789
      }
    ],
    "topProducts": [
      {
        "product": "Wireless Headphones",
        "revenue": 58497.66,
        "quantitySold": 234
      }
    ]
  }
}
```

---

### Bulk Product Upload (Admin)

Upload multiple products via CSV/JSON.

**Endpoint:** `POST /admin/products/bulk`

**Access:** Protected (Admin only)

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data
```

**Request Body (Form Data):**
- `file`: CSV or JSON file

**CSV Format:**
```csv
name,description,price,category,stock,brand
"Product 1","Description 1",99.99,"Electronics",100,"Brand A"
"Product 2","Description 2",149.99,"Electronics",50,"Brand B"
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "imported": 45,
    "failed": 2,
    "errors": [
      {
        "row": 5,
        "error": "Invalid category"
      }
    ]
  }
}
```

---

## Pagination

All list endpoints support pagination with the following query parameters:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Current page number |
| limit | number | 10-20 | Items per page |

**Pagination Response:**
```json
{
  "pagination": {
    "page": 2,
    "limit": 20,
    "total": 150,
    "pages": 8,
    "hasNext": true,
    "hasPrev": true
  }
}
```

---

## Filtering & Sorting

### Available Filters

#### Products
- `category`: Filter by category ID
- `minPrice` / `maxPrice`: Price range
- `rating`: Minimum rating (1-5)
- `brand`: Filter by brand name
- `inStock`: Only show in-stock items
- `tags`: Filter by tags (comma-separated)

#### Orders
- `status`: Order status
- `isPaid`: Payment status (true/false)
- `isDelivered`: Delivery status (true/false)
- `startDate` / `endDate`: Date range

### Sorting

Use `sort` and `order` query parameters:

**Examples:**
```
GET /products?sort=price&order=asc
GET /products?sort=rating&order=desc
GET /orders?sort=createdAt&order=desc
```

**Available Sort Fields:**
- Products: `name`, `price`, `rating`, `createdAt`, `stock`
- Orders: `createdAt`, `totalPrice`, `status`
- Users: `name`, `createdAt`, `email`

---

## File Upload

### Product Image Upload

**Endpoint:** `POST /upload/product-image`

**Access:** Protected (Admin only)

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data
```

**Request Body (Form Data):**
- `image`: Image file (JPEG, PNG, WebP)
- Maximum file size: 5MB
- Recommended dimensions: 800x800px

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "url": "https://example.com/uploads/product-123456.jpg",
    "filename": "product-123456.jpg",
    "size": 245678
  }
}
```

---

### Review Image Upload

**Endpoint:** `POST /upload/review-image`

**Access:** Protected (Customer/Admin)

**Similar to product image upload**

---

## Webhooks (Future Implementation)

### Order Status Change
```json
POST /webhooks/order-status
{
  "orderId": "507f1f77bcf86cd799439050",
  "status": "shipped",
  "timestamp": "2025-01-16T10:00:00.000Z"
}
```

### Payment Confirmation
```json
POST /webhooks/payment
{
  "orderId": "507f1f77bcf86cd799439050",
  "paymentId": "pay_123456",
  "status": "completed",
  "amount": 559.96
}
```

---

## Testing the API

### Using cURL

```bash
# Register User
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'

# Login User
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'

# Get Products
curl -X GET http://localhost:5000/api/products

# Get Products with Auth
curl -X GET http://localhost:5000/api/cart \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Using Postman

1. Import the API collection
2. Set environment variables:
   - `BASE_URL`: http://localhost:5000/api
   - `TOKEN`: Your JWT token
3. Use {{BASE_URL}} and {{TOKEN}} in requests

### Using JavaScript (Axios)

```javascript
// Setup Axios instance
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Example: Get products
const getProducts = async () => {
  try {
    const response = await api.get('/products');
    console.log(response.data);
  } catch (error) {
    console.error(error.response.data);
  }
};

// Example: Create order
const createOrder = async (orderData) => {
  try {
    const response = await api.post('/orders', orderData);
    console.log(response.data);
  } catch (error) {
    console.error(error.response.data);
  }
};
```

---

## Common Integration Patterns

### User Authentication Flow

```javascript
// 1. Register or Login
const response = await api.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
});

// 2. Store token
localStorage.setItem('token', response.data.data.token);

// 3. Use token in subsequent requests
api.defaults.headers.common['Authorization'] = 
  `Bearer ${response.data.data.token}`;
```

### Shopping Cart Flow

```javascript
// 1. Add to cart
await api.post('/cart', {
  productId: '507f1f77bcf86cd799439011',
  quantity: 2
});

// 2. Get cart
const cart = await api.get('/cart');

// 3. Update quantity
await api.put('/cart/ITEM_ID', { quantity: 3 });

// 4. Remove item
await api.delete('/cart/ITEM_ID');

// 5. Checkout (create order)
await api.post('/orders', {
  orderItems: cart.data.data.items,
  shippingAddress: {...},
  paymentMethod: 'Credit Card'
});

// 6. Clear cart
await api.delete('/cart');
```

### Product Search & Filter

```javascript
// Basic search
const results = await api.get('/products/search?q=headphones');

// Advanced filtering
const filtered = await api.get('/products', {
  params: {
    category: 'electronics',
    minPrice: 100,
    maxPrice: 500,
    rating: 4,
    sort: 'price',
    order: 'asc',
    page: 1,
    limit: 12
  }
});
```

---

## API Versioning Strategy

Current API uses `/api/v1` prefix (implicit v1).

Future versions will use explicit versioning:
- `/api/v1/products` - Current version
- `/api/v2/products` - Future version with breaking changes

**Version Support:**
- v1: Supported (current)
- v2: Planned for future

---

## Support & Resources

### Documentation
- API Documentation: This file
- Architecture: See `docs/architecture.md`
- Setup Guide: See `README.md`

### Postman Collection
Download the Postman collection from:
`/docs/postman/ecommerce-api.json`

### Code Examples
See `/examples` folder for integration examples in:
- JavaScript/Node.js
- React
- Python
- cURL

---

## Changelog

### Version 1.0 (Current)
- Initial API release
- User authentication
- Product management
- Shopping cart
- Order management
- Reviews system
- Admin panel
- Wishlist feature

### Planned Features (v1.1)
- Real-time notifications
- Email integration
- Payment gateway integration
- Advanced analytics
- Export functionality
- Bulk operations

---

**API Version:** 1.0  
**Last Updated:** January 2025  
**Contact:** support@yourcompany.com  
**Base URL:** http://localhost:5000/api  "country": "USA",
        "isDefault": true
      }
    ],
    "createdAt": "2025-01-15T10:30:00.000Z"
  }
}
```

---

### Update Profile

Update user profile information.

**Endpoint:** `PUT /auth/profile`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "+1987654321",
  "addresses": [
    {
      "street": "456 Oak Ave",
      "city": "Los Angeles",
      "state": "CA",
      "zipCode": "90001",
      "country": "USA",
      "isDefault": true
    }
  ]
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Updated",
    "email": "john@example.com",
    "phone": "+1987654321",
    "addresses": [...]
  }
}
```

---

### Change Password

Change user's password.

**Endpoint:** `PUT /auth/password`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "currentPassword": "OldPass123!",
  "newPassword": "NewSecurePass456!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

## Products Endpoints

### Get All Products

Retrieve paginated list of products with filters.

**Endpoint:** `GET /products`

**Access:** Public

**Query Parameters:**

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| page | number | Page number | 1 |
| limit | number | Items per page | 12 |
| category | string | Filter by category ID | - |
| minPrice | number | Minimum price | - |
| maxPrice | number | Maximum price | - |
| rating | number | Minimum rating (1-5) | - |
| search | string | Search in name/description | - |
| sort | string | Sort field (price, rating, name, createdAt) | createdAt |
| order | string | Sort order (asc, desc) | desc |
| brand | string | Filter by brand | - |
| inStock | boolean | Only in-stock products | - |

**Example Request:**
```
GET /products?page=1&limit=12&category=electronics&minPrice=100&maxPrice=1000&sort=price&order=asc
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Wireless Headphones",
      "description": "Premium noise-cancelling headphones",
      "price": 299.99,
      "discountPrice": 249.99,
      "category": {
        "_id": "507f1f77bcf86cd799439020",
        "name": "Electronics"
      },
      "images": [
        "https://example.com/image1.jpg",
        "https://example.com/image2.jpg"
      ],
      "stock": 50,
      "brand": "AudioTech",
      "rating": 4.5,
      "numReviews": 128,
      "isActive": true,
      "createdAt": "2025-01-10T08:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 150,
    "pages": 13
  }
}
```

---

### Get Single Product

Get detailed information about a specific product.

**Endpoint:** `GET /products/:id`

**Access:** Public

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Wireless Headphones",
    "description": "Premium noise-cancelling headphones with 30-hour battery life",
    "price": 299.99,
    "discountPrice": 249.99,
    "category": {
      "_id": "507f1f77bcf86cd799439020",
      "name": "Electronics",
      "description": "Electronic devices and accessories"
    },
    "images": [
      "https://example.com/image1.jpg",
      "https://example.com/image2.jpg"
    ],
    "stock": 50,
    "brand": "AudioTech",
    "rating": 4.5,
    "numReviews": 128,
    "specifications": {
      "weight": "250g",
      "batteryLife": "30 hours",
      "connectivity": "Bluetooth 5.0",
      "color": "Black"
    },
    "tags": ["wireless", "noise-cancelling", "bluetooth"],
    "isActive": true,
    "createdAt": "2025-01-10T08:00:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Product not found with id of 507f1f77bcf86cd799439011"
}
```

---

### Search Products

Search products by keyword.

**Endpoint:** `GET /products/search`

**Access:** Public

**Query Parameters:**
- `q` (required): Search query
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 12)

**Example Request:**
```
GET /products/search?q=headphones&page=1&limit=12
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Wireless Headphones",
      "price": 299.99,
      "images": ["https://example.com/image1.jpg"],
      "rating": 4.5
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 5,
    "pages": 1
  }
}
```

---

### Create Product (Admin)

Create a new product.

**Endpoint:** `POST /products`

**Access:** Protected (Admin only)

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Smart Watch",
  "description": "Fitness tracking smartwatch",
  "price": 199.99,
  "discountPrice": 179.99,
  "category": "507f1f77bcf86cd799439020",
  "images": [
    "https://example.com/watch1.jpg",
    "https://example.com/watch2.jpg"
  ],
  "stock": 100,
  "brand": "TechFit",
  "specifications": {
    "display": "1.4 inch AMOLED",
    "battery": "7 days",
    "waterResistant": "5ATM"
  },
  "tags": ["smartwatch", "fitness", "health"]
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439030",
    "name": "Smart Watch",
    "price": 199.99,
    "stock": 100,
    "createdAt": "2025-01-15T10:30:00.000Z"
  }
}
```

---

### Update Product (Admin)

Update existing product.

**Endpoint:** `PUT /products/:id`

**Access:** Protected (Admin only)

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request Body:**
```json
{
  "price": 189.99,
  "stock": 120,
  "isActive": true
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439030",
    "name": "Smart Watch",
    "price": 189.99,
    "stock": 120,
    "updatedAt": "2025-01-15T11:00:00.000Z"
  }
}
```

---

### Delete Product (Admin)

Delete a product.

**Endpoint:** `DELETE /products/:id`

**Access:** Protected (Admin only)

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## Categories Endpoints

### Get All Categories

Get list of all product categories.

**Endpoint:** `GET /categories`

**Access:** Public

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "name": "Electronics",
      "description": "Electronic devices and accessories",
      "image": "https://example.com/electronics.jpg",
      "parentCategory": null,
      "isActive": true,
      "productCount": 150
    },
    {
      "_id": "507f1f77bcf86cd799439021",
      "name": "Smartphones",
      "description": "Mobile phones and accessories",
      "image": "https://example.com/smartphones.jpg",
      "parentCategory": "507f1f77bcf86cd799439020",
      "isActive": true,
      "productCount": 45
    }
  ]
}
```

---

### Create Category (Admin)

Create a new category.

**Endpoint:** `POST /categories`

**Access:** Protected (Admin only)

**Request Body:**
```json
{
  "name": "Laptops",
  "description": "Portable computers",
  "image": "https://example.com/laptops.jpg",
  "parentCategory": "507f1f77bcf86cd799439020"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439022",
    "name": "Laptops",
    "description": "Portable computers",
    "isActive": true
  }
}
```

---

## Cart Endpoints

### Get User Cart

Get current user's shopping cart.

**Endpoint:** `GET /cart`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439040",
    "user": "507f1f77bcf86cd799439011",
    "items": [
      {
        "_id": "507f1f77bcf86cd799439041",
        "product": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "Wireless Headphones",
          "price": 249.99,
          "images": ["https://example.com/image1.jpg"],
          "stock": 50
        },
        "quantity": 2,
        "price": 249.99
      }
    ],
    "totalPrice": 499.98,
    "createdAt": "2025-01-15T10:00:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z"
  }
}
```

---

### Add Item to Cart

Add product to shopping cart.

**Endpoint:** `POST /cart`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "productId": "507f1f77bcf86cd799439011",
  "quantity": 2
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "product": "507f1f77bcf86cd799439011",
        "quantity": 2,
        "price": 249.99
      }
    ],
    "totalPrice": 499.98
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Product is out of stock"
}
```

---

### Update Cart Item

Update quantity of item in cart.

**Endpoint:** `PUT /cart/:itemId`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "quantity": 3
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "totalPrice": 749.97
  }
}
```

---

### Remove Item from Cart

Remove product from cart.

**Endpoint:** `DELETE /cart/:itemId`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Item removed from cart",
  "data": {
    "items": [...],
    "totalPrice": 0
  }
}
```

---

### Clear Cart

Remove all items from cart.

**Endpoint:** `DELETE /cart`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Cart cleared successfully"
}
```

---

## Orders Endpoints

### Create Order

Place a new order.

**Endpoint:** `POST /orders`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "orderItems": [
    {
      "product": "507f1f77bcf86cd799439011",
      "quantity": 2,
      "price": 249.99
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "Credit Card",
  "taxPrice": 49.99,
  "shippingPrice": 9.99,
  "totalPrice": 559.96
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439050",
    "user": "507f1f77bcf86cd799439011",
    "orderItems": [...],
    "shippingAddress": {...},
    "paymentMethod": "Credit Card",
    "totalPrice": 559.96,
    "status": "pending",
    "isPaid": false,
    "isDelivered": false,
    "createdAt": "2025-01-15T10:30:00.000Z"
  }
}
```

---

### Get User Orders

Get all orders for current user.

**Endpoint:** `GET /orders`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `status`: Filter by order status

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439050",
      "orderItems": [
        {
          "product": {
            "_id": "507f1f77bcf86cd799439011",
            "name": "Wireless Headphones",
            "image": "https://example.com/image1.jpg"
          },
          "quantity": 2,
          "price": 249.99
        }
      ],
      "totalPrice": 559.96,
      "status": "delivered",
      "isPaid": true,
      "paidAt": "2025-01-15T11:00:00.000Z",
      "isDelivered": true,
      "deliveredAt": "2025-01-17T14:30:00.000Z",
      "createdAt": "2025-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

---

### Get Single Order

Get details of a specific order.

**Endpoint:** `GET /orders/:id`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439050",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "orderItems": [...],
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "paymentMethod": "Credit Card",
    "paymentResult": {
      "id": "pay_123456",
      "status": "completed",
      "updateTime": "2025-01-15T11:00:00.000Z"
    },
    "taxPrice": 49.99,
    "shippingPrice": 9.99,
    "totalPrice": 559.96,
    "status": "delivered",
    "isPaid": true,
    "paidAt": "2025-01-15T11:00:00.000Z",
    "isDelivered": true,
    "deliveredAt": "2025-01-17T14:30:00.000Z",
    "createdAt": "2025-01-15T10:30:00.000Z"
  }
}
```

---

### Update Order to Paid

Mark order as paid (payment confirmation).

**Endpoint:** `PUT /orders/:id/pay`

**Access:** Protected (Customer/Admin)

**Request Body:**
```json
{
  "paymentResult": {
    "id": "pay_123456",
    "status": "completed",
    "updateTime": "2025-01-15T11:00:00.000Z",
    "emailAddress": "john@example.com"
  }
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439050",
    "isPaid": true,
    "paidAt": "2025-01-15T11:00:00.000Z",
    "status": "processing"
  }
}
```

---

### Cancel Order

Cancel an order.

**Endpoint:** `PUT /orders/:id/cancel`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439050",
    "status": "cancelled"
  }
}
```

---

## Reviews Endpoints

### Add Product Review

Add review for a product.

**Endpoint:** `POST /products/:id/reviews`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Excellent product! Highly recommended.",
  "images": [
    "https://example.com/review1.jpg",
    "https://example.com/review2.jpg"
  ]
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439060",
    "product": "507f1f77bcf86cd799439011",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe"
    },
    "rating": 5,
    "comment": "Excellent product! Highly recommended.",
    "images": [...],
    "isVerifiedPurchase": true,
    "createdAt": "2025-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "You have already reviewed this product"
}
```

---

### Get Product Reviews

Get all reviews for a product.

**Endpoint:** `GET /products/:id/reviews`

**Access:** Public

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `sort`: Sort by (rating, createdAt)

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439060",
      "user": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe"
      },
      "rating": 5,
      "comment": "Excellent product!",
      "images": [...],
      "isVerifiedPurchase": true,
      "createdAt": "2025-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 128,
    "pages": 13
  }
}
```

---

### Update Review

Update user's own review.

**Endpoint:** `PUT /reviews/:id`

**Access:** Protected (Customer/Admin)

**Request Body:**
```json
{
  "rating": 4,
  "comment": "Good product, but slightly expensive."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439060",
    "rating": 4,
    "comment": "Good product, but slightly expensive.",
    "updatedAt": "2025-01-15T11:00:00.000Z"
  }
}
```

---

### Delete Review

Delete user's own review.

**Endpoint:** `DELETE /reviews/:id`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Review deleted successfully"
}
```

---

## Wishlist Endpoints

### Get User Wishlist

Get current user's wishlist.

**Endpoint:** `GET /wishlist`

**Access:** Protected (Customer/Admin)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439070",
    "user": "507f1f77bcf86cd799439011",
    "products": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Wireless Headphones",
        "price": 249.99,
        "images": ["https://example.com/image1.jpg"],
        "rating": 4.5,
        "stock": 50
      }
    ],
    "createdAt": "2025-01-10T08:00:00.000Z",
    "updatedAt": "2025-01-15T10:30:00.000Z"
  }
}
```

---

### Add to Wishlist

Add product to wishlist.

**Endpoint:** `POST /wishlist`

**Access:** Protected (Customer/Admin)

**Request Body:**
```json
{
  "productId": "507f1f77bcf86cd799439011"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Product added to wishlist",
  "data": {
    "products": [...]
  }
}
```

---

### Remove from Wishlist

Remove product from wishlist.

**Endpoint:** `DELETE /wishlist/:productId`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Product removed from wishlist",
  "data": {
    "products": [...]
  }
}
```

---

## User Profile Endpoints

### Get User Addresses

Get all saved addresses.

**Endpoint:** `GET /profile/addresses`

**Access:** Protected (Customer/Admin)

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439080",
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",