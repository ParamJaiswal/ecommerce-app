# E-Commerce Application - System Architecture

## 📐 Architecture Overview

This document describes the technical architecture of our full-stack e-commerce application, built using the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           React.js Frontend (Port 3000)              │   │
│  │  - Single Page Application (SPA)                     │   │
│  │  - Component-based UI                                │   │
│  │  - Context API for State Management                  │   │
│  │  - React Router for Navigation                       │   │
│  └─────────────────────────────────────────────────────┘   │
│                           ↓ HTTP/REST                        │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                        SERVER LAYER                          │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │        Node.js + Express.js (Port 5000)              │   │
│  │  - RESTful API Endpoints                             │   │
│  │  - JWT Authentication Middleware                     │   │
│  │  - Business Logic Controllers                        │   │
│  │  - Request Validation                                │   │
│  └─────────────────────────────────────────────────────┘   │
│                           ↓ Mongoose ODM                     │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                         │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │             MongoDB Atlas (Cloud)                    │   │
│  │  - Document-based NoSQL Database                     │   │
│  │  - Collections: users, products, orders, etc.        │   │
│  │  - Automatic Scaling & Backups                       │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Frontend Architecture

### Component Hierarchy

```
App
├── Router
│   ├── Public Routes
│   │   ├── Home
│   │   ├── Products
│   │   ├── ProductDetails
│   │   ├── Login
│   │   └── Register
│   │
│   ├── Protected Routes (Customer)
│   │   ├── Profile
│   │   ├── Cart
│   │   ├── Checkout
│   │   ├── Orders
│   │   └── Wishlist
│   │
│   └── Admin Routes
│       ├── AdminDashboard
│       ├── ProductManagement
│       ├── OrderManagement
│       └── UserManagement
│
└── Global Components
    ├── Header
    ├── Footer
    ├── Navbar
    └── Sidebar
```

### State Management Strategy

#### Context API Structure
```javascript
// Global State Contexts
1. AuthContext
   - User authentication state
   - Login/Logout functions
   - Token management

2. CartContext
   - Cart items
   - Add/Remove/Update items
   - Calculate totals

3. ProductContext
   - Product list
   - Filters and search
   - Categories

4. OrderContext
   - Order placement
   - Order history
   - Order tracking
```

### Data Flow Pattern

```
Component → Action → Context → API Service → Backend
                                    ↓
Component ← State Update ← Context ← Response ← Backend
```

### Folder Structure
```
frontend/src/
├── components/          # Reusable UI components
│   ├── common/         # Buttons, Cards, Modals
│   ├── product/        # ProductCard, ProductList
│   ├── cart/           # CartItem, CartSummary
│   └── admin/          # Admin-specific components
│
├── pages/              # Route-level pages
│   ├── Home.js
│   ├── Products.js
│   ├── ProductDetails.js
│   ├── Cart.js
│   ├── Checkout.js
│   └── admin/
│
├── context/            # React Context providers
│   ├── AuthContext.js
│   ├── CartContext.js
│   └── ProductContext.js
│
├── services/           # API communication layer
│   ├── api.js          # Axios instance
│   ├── authService.js
│   ├── productService.js
│   └── orderService.js
│
├── hooks/              # Custom React hooks
│   ├── useAuth.js
│   ├── useDebounce.js
│   └── useLocalStorage.js
│
├── utils/              # Helper functions
│   ├── constants.js
│   ├── validators.js
│   └── formatters.js
│
└── styles/             # CSS/styling
    ├── globals.css
    ├── variables.css
    └── responsive.css
```

## ⚙️ Backend Architecture

### Layered Architecture Pattern

```
┌──────────────────────────────────────────┐
│          ROUTES LAYER                     │
│  Define API endpoints & HTTP methods     │
└──────────────────────────────────────────┘
                 ↓
┌──────────────────────────────────────────┐
│        MIDDLEWARE LAYER                   │
│  Authentication, Validation, Error        │
└──────────────────────────────────────────┘
                 ↓
┌──────────────────────────────────────────┐
│        CONTROLLERS LAYER                  │
│  Business logic & request handling        │
└──────────────────────────────────────────┘
                 ↓
┌──────────────────────────────────────────┐
│          MODELS LAYER                     │
│  Database schemas & data validation       │
└──────────────────────────────────────────┘
                 ↓
┌──────────────────────────────────────────┐
│         DATABASE LAYER                    │
│  MongoDB Atlas                            │
└──────────────────────────────────────────┘
```

### Backend Folder Structure
```
backend/src/
├── config/
│   ├── database.js      # MongoDB connection
│   └── constants.js     # App constants
│
├── models/              # Mongoose schemas
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   ├── Category.js
│   ├── Review.js
│   └── Cart.js
│
├── controllers/         # Business logic
│   ├── authController.js
│   ├── productController.js
│   ├── orderController.js
│   ├── userController.js
│   └── adminController.js
│
├── routes/              # API endpoints
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   ├── userRoutes.js
│   └── adminRoutes.js
│
├── middleware/          # Custom middleware
│   ├── authMiddleware.js    # JWT verification
│   ├── errorHandler.js      # Global error handling
│   ├── validator.js         # Input validation
│   └── adminMiddleware.js   # Admin authorization
│
├── utils/               # Helper functions
│   ├── generateToken.js
│   ├── sendEmail.js
│   └── cloudinary.js
│
└── server.js            # Entry point
```

## 🔐 Authentication & Authorization Flow

### JWT-Based Authentication

```
1. User Login
   ↓
2. Server validates credentials
   ↓
3. Generate JWT token (expires in 30 days)
   ↓
4. Return token to client
   ↓
5. Client stores token (localStorage)
   ↓
6. Client sends token in Authorization header
   ↓
7. Server verifies token with middleware
   ↓
8. Grant/Deny access to protected routes
```

### Token Structure
```javascript
{
  header: {
    alg: "HS256",
    typ: "JWT"
  },
  payload: {
    id: "user_id",
    email: "user@example.com",
    role: "customer" | "admin",
    iat: timestamp,
    exp: timestamp
  },
  signature: "encrypted_signature"
}
```

### Authorization Levels
```
1. Public Routes
   - No authentication required
   - /api/products (GET)
   - /api/products/:id (GET)
   - /api/auth/register
   - /api/auth/login

2. Customer Routes
   - Requires valid JWT token
   - /api/cart
   - /api/orders
   - /api/profile
   - /api/wishlist

3. Admin Routes
   - Requires JWT + admin role
   - /api/admin/products (POST, PUT, DELETE)
   - /api/admin/orders
   - /api/admin/users
```

## 🗄️ Database Design

### Entity Relationship Diagram

```
┌─────────────┐         ┌─────────────┐
│    User     │────────>│   Orders    │
└─────────────┘  places └─────────────┘
       │                       │
       │ creates               │ contains
       │                       ↓
       ↓                 ┌─────────────┐
┌─────────────┐         │   Product   │
│   Review    │<────────└─────────────┘
└─────────────┘  reviews       │
                               │ belongs to
                               ↓
                         ┌─────────────┐
                         │  Category   │
                         └─────────────┘

┌─────────────┐         ┌─────────────┐
│    User     │────────>│  Wishlist   │
└─────────────┘   has   └─────────────┘
       │                       │
       │                       │ contains
       │                       ↓
       │                 ┌─────────────┐
       └────────────────>│   Product   │
             has cart    └─────────────┘
```

### Collections Schema Summary

#### Users
- Stores customer and admin information
- Password hashed with bcrypt
- One-to-many with Orders, Reviews, Wishlists

#### Products
- Main product catalog
- References Categories
- Contains stock, pricing, images

#### Categories
- Hierarchical structure (parent-child)
- Organizes products

#### Orders
- Contains order items (embedded documents)
- References User and Products
- Tracks payment and shipping status

#### Reviews
- References User and Product
- Ratings (1-5 stars)
- Optional verified purchase flag

#### Carts
- Temporary storage for shopping cart
- Can be user-specific or guest
- Auto-expires for guest carts

#### Wishlists
- User's saved products
- References User and Products array

## 🔄 API Architecture

### RESTful API Design Principles

#### Endpoint Naming Convention
```
Resource-based URLs (nouns, not verbs)
/api/products       ✅ Good
/api/getProducts    ❌ Bad

HTTP methods define actions:
GET    - Retrieve resource(s)
POST   - Create new resource
PUT    - Update entire resource
PATCH  - Partial update
DELETE - Remove resource
```

### API Versioning
```
Current: /api/v1/products
Future:  /api/v2/products
```

### Response Format
```javascript
// Success Response
{
  success: true,
  data: { ... },
  message: "Operation successful"
}

// Error Response
{
  success: false,
  error: "Error message",
  stack: "..." // Only in development
}

// Paginated Response
{
  success: true,
  data: [...],
  pagination: {
    page: 1,
    limit: 10,
    total: 100,
    pages: 10
  }
}
```

### HTTP Status Codes Used
```
200 - OK (successful GET, PUT, PATCH)
201 - Created (successful POST)
204 - No Content (successful DELETE)
400 - Bad Request (validation error)
401 - Unauthorized (missing/invalid token)
403 - Forbidden (insufficient permissions)
404 - Not Found (resource doesn't exist)
409 - Conflict (duplicate entry)
500 - Internal Server Error
```

## 🔌 API Endpoints Summary

### Authentication
```
POST   /api/auth/register        - Register new user
POST   /api/auth/login           - Login user
GET    /api/auth/profile         - Get current user (protected)
PUT    /api/auth/profile         - Update profile (protected)
POST   /api/auth/logout          - Logout user
POST   /api/auth/forgot-password - Request password reset
POST   /api/auth/reset-password  - Reset password with token
```

### Products
```
GET    /api/products              - Get all products (with filters)
GET    /api/products/:id          - Get single product
GET    /api/products/search       - Search products
GET    /api/categories            - Get all categories
POST   /api/products              - Create product (admin)
PUT    /api/products/:id          - Update product (admin)
DELETE /api/products/:id          - Delete product (admin)
```

### Cart
```
GET    /api/cart                  - Get user's cart
POST   /api/cart                  - Add item to cart
PUT    /api/cart/:itemId          - Update cart item
DELETE /api/cart/:itemId          - Remove from cart
DELETE /api/cart                  - Clear cart
```

### Orders
```
POST   /api/orders                - Create new order
GET    /api/orders                - Get user's orders
GET    /api/orders/:id            - Get single order
PUT    /api/orders/:id/pay        - Update to paid
PUT    /api/orders/:id/deliver    - Update to delivered (admin)
GET    /api/admin/orders          - Get all orders (admin)
```

### Reviews
```
POST   /api/products/:id/reviews  - Add product review
GET    /api/products/:id/reviews  - Get product reviews
PUT    /api/reviews/:id           - Update review
DELETE /api/reviews/:id           - Delete review
```

### Wishlist
```
GET    /api/wishlist              - Get user's wishlist
POST   /api/wishlist              - Add to wishlist
DELETE /api/wishlist/:productId   - Remove from wishlist
```

### Admin
```
GET    /api/admin/users           - Get all users
GET    /api/admin/users/:id       - Get single user
PUT    /api/admin/users/:id       - Update user
DELETE /api/admin/users/:id       - Delete user
GET    /api/admin/dashboard       - Get dashboard stats
```

## 🚀 Performance Optimization Strategies

### Frontend Optimization
1. **Code Splitting**
   - Lazy load routes with React.lazy()
   - Dynamic imports for heavy components

2. **Image Optimization**
   - Lazy loading images
   - Responsive images with srcset
   - WebP format support
   - CDN for static assets

3. **Caching Strategy**
   - Browser caching for static assets
   - API response caching (React Query potential)
   - LocalStorage for cart data

4. **Debouncing/Throttling**
   - Search input debouncing (500ms)
   - Scroll event throttling

5. **Bundle Size Reduction**
   - Tree shaking unused code
   - Minification in production
   - Compression (gzip/brotli)

### Backend Optimization
1. **Database Indexing**
   ```javascript
   // Indexed fields
   products: { name: "text", category: 1, price: 1 }
   users: { email: 1 }
   orders: { user: 1, createdAt: -1 }
   ```

2. **Query Optimization**
   - Select only needed fields
   - Use pagination for large datasets
   - Aggregate pipelines for complex queries

3. **Caching Layer**
   - Redis for session storage (future)
   - In-memory caching for frequently accessed data

4. **Connection Pooling**
   - MongoDB connection pool configured
   - Reuse database connections

5. **Compression**
   - Response compression middleware
   - Reduces payload size by ~70%

## 🔒 Security Measures

### Frontend Security
1. **XSS Prevention**
   - React's automatic escaping
   - Sanitize user inputs
   - Content Security Policy headers

2. **CSRF Protection**
   - JWT in headers (not cookies)
   - SameSite cookie attribute

3. **Secure Data Storage**
   - Sensitive data in httpOnly cookies
   - Never store passwords client-side

### Backend Security
1. **Authentication Security**
   - Bcrypt password hashing (10 rounds)
   - JWT with secure secret keys
   - Token expiration (30 days)

2. **Input Validation**
   - Validate all inputs server-side
   - Sanitize data before database operations
   - Use Joi/express-validator

3. **Rate Limiting**
   - Prevent brute force attacks
   - Limit requests per IP

4. **CORS Configuration**
   - Whitelist allowed origins
   - Credential support enabled

5. **Environment Variables**
   - Never commit .env files
   - Use strong secrets in production

6. **SQL/NoSQL Injection Prevention**
   - Mongoose schema validation
   - Parameterized queries
   - Input sanitization

7. **Error Handling**
   - Don't leak sensitive info in errors
   - Generic error messages to clients
   - Detailed logging server-side

## 📡 Communication Flow Examples

### Complete Request Flow: User Login

```
1. User enters credentials in Login form
   ↓
2. Frontend: authService.login(email, password)
   ↓
3. HTTP POST /api/auth/login
   Headers: { Content-Type: application/json }
   Body: { email, password }
   ↓
4. Backend: Express receives request
   ↓
5. Routes: /auth → authRoutes.js → POST /login
   ↓
6. Controller: authController.login()
   - Validate input
   - Find user by email
   - Compare password (bcrypt)
   - Generate JWT token
   ↓
7. Response: { success: true, token, user }
   ↓
8. Frontend: Store token in localStorage
   ↓
9. Frontend: Update AuthContext
   ↓
10. Frontend: Redirect to dashboard
    ↓
11. UI: Display user name in navbar
```

### Protected Route Request Flow

```
1. User navigates to /cart
   ↓
2. Frontend: Check if user authenticated
   ↓
3. Request to /api/cart
   Headers: { Authorization: Bearer <token> }
   ↓
4. Backend: authMiddleware.protect()
   - Extract token from header
   - Verify token with JWT_SECRET
   - Decode user ID
   - Fetch user from database
   - Attach user to req.user
   ↓
5. If valid: Proceed to cartController
   If invalid: Return 401 Unauthorized
   ↓
6. Controller: Get cart data for req.user.id
   ↓
7. Response: Cart items array
   ↓
8. Frontend: Update CartContext
   ↓
9. UI: Render cart items
```

## 🧪 Testing Strategy

### Frontend Testing
```
1. Unit Tests (Jest + React Testing Library)
   - Component rendering
   - User interactions
   - Custom hooks

2. Integration Tests
   - Context providers
   - API service calls

3. E2E Tests (Cypress - future)
   - User workflows
   - Critical paths
```

### Backend Testing
```
1. Unit Tests (Jest + Supertest)
   - Controller functions
   - Utility functions
   - Middleware

2. Integration Tests
   - API endpoints
   - Database operations

3. Load Testing (Artillery - future)
   - Concurrent users
   - Response times
```

## 📦 Deployment Architecture

### Development Environment
```
Frontend: localhost:3000
Backend:  localhost:5000
Database: MongoDB Atlas (cloud)
```

### Production Environment (Recommended)
```
Frontend: Vercel / Netlify
Backend:  Heroku / Railway / Render
Database: MongoDB Atlas (production cluster)
CDN:      Cloudflare / CloudFront
```

### CI/CD Pipeline (Future)
```
1. Code Push to GitHub
   ↓
2. Automated Tests Run
   ↓
3. Build Application
   ↓
4. Deploy to Staging
   ↓
5. Manual Approval
   ↓
6. Deploy to Production
```

## 🔧 Environment Configuration

### Development (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=dev_secret
CLIENT_URL=http://localhost:3000
```

### Production (.env)
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ecommerce
JWT_SECRET=ultra_secure_random_string_256_chars
CLIENT_URL=https://yourdomain.com
```

## 📊 Monitoring & Logging

### Application Monitoring
- Error tracking (Sentry - future)
- Performance monitoring (New Relic - future)
- Uptime monitoring (UptimeRobot)

### Logging Strategy
```
Development: Console logs
Production:  Winston + File rotation
             Log levels: error, warn, info, debug
```

## 🔄 Future Enhancements

### Phase 2 Features
1. Real payment gateway integration (Stripe/PayPal)
2. Email notifications (SendGrid/Nodemailer)
3. Advanced search (Elasticsearch)
4. Real-time notifications (Socket.io)
5. Product recommendations (ML-based)
6. Multi-language support (i18n)
7. Mobile apps (React Native)
8. Progressive Web App (PWA)

### Scalability Improvements
1. Microservices architecture
2. Message queue (RabbitMQ/Redis)
3. Load balancing
4. Database sharding
5. CDN integration
6. Caching layer (Redis)

## 📚 Technology Stack Summary

```
Frontend:
├── React.js 18
├── React Router v6
├── Context API
├── Axios
└── CSS3

Backend:
├── Node.js
├── Express.js 4.x
├── Mongoose
├── JWT
├── Bcrypt
└── Cors

Database:
└── MongoDB Atlas

DevOps:
├── Git/GitHub
├── npm
└── Environment Variables

Future Additions:
├── Redis (caching)
├── Stripe (payments)
└── AWS S3 (file storage)
```

## 📖 Documentation References

- React Documentation: https://react.dev
- Express.js Guide: https://expressjs.com
- MongoDB Manual: https://docs.mongodb.com
- Mongoose Docs: https://mongoosejs.com
- JWT Introduction: https://jwt.io

---

**Document Version:** 1.0  
**Last Updated:** 2025  
**Maintained By:** Development Team