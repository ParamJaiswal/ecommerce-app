# E-Commerce Backend API

RESTful API backend for the E-Commerce application built with Node.js, Express.js, and MongoDB.

## 🚀 Features

### Core Features
- ✅ User authentication & authorization (JWT)
- ✅ Product management (CRUD operations)
- ✅ Shopping cart management
- ✅ Order processing
- ✅ User profile management
- ✅ Review and rating system
- ✅ Wishlist functionality
- ✅ Admin panel APIs

### Advanced Features
- 🔐 Role-based access control (Customer, Admin)
- 🔒 Password hashing with bcrypt
- 🎯 Input validation and sanitization
- 📧 Email notifications (mock)
- 🔍 Advanced search and filtering
- 📊 Pagination support
- 💾 File upload handling
- 🛡️ Security middleware (CORS, helmet, rate limiting)
- 📝 Request logging
- ⚡ Performance optimization (caching)

## 🛠 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Data Modeling)
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Dotenv** - Environment variables
- **Cors** - Cross-Origin Resource Sharing
- **Express-validator** - Input validation
- **Multer** - File upload handling
- **Morgan** - HTTP request logger

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js       # MongoDB connection
│   │   └── cloudinary.js     # Image upload config (optional)
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── userController.js
│   │   ├── reviewController.js
│   │   └── adminController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   ├── Order.js
│   │   ├── Review.js
│   │   └── Category.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── userRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification
│   │   ├── adminMiddleware.js    # Admin role check
│   │   ├── errorHandler.js       # Global error handler
│   │   ├── validate.js           # Input validation
│   │   └── upload.js             # File upload middleware
│   ├── utils/
│   │   ├── generateToken.js      # JWT token generation
│   │   ├── sendEmail.js          # Email utility
│   │   └── helpers.js            # Helper functions
│   └── server.js                 # Entry point
├── package.json
├── .env
├── .gitignore
└── README.md
```

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## 🚀 Installation

### 1. Navigate to backend directory
```bash
cd backend
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Configure environment variables
Create a `.env` file in the backend root:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-email-password

# Cloudinary (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe (Optional - for payments)
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### 4. Start the development server
```bash
npm start
# or
npm run dev  # with nodemon for auto-restart
```

The server will start at `http://localhost:5000`

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | User login | Public |
| GET | `/logout` | User logout | Private |
| GET | `/me` | Get current user | Private |
| PUT | `/updatepassword` | Update password | Private |
| POST | `/forgotpassword` | Forgot password | Public |
| PUT | `/resetpassword/:token` | Reset password | Public |

### Product Routes (`/api/products`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all products | Public |
| GET | `/:id` | Get product by ID | Public |
| POST | `/` | Create product | Admin |
| PUT | `/:id` | Update product | Admin |
| DELETE | `/:id` | Delete product | Admin |
| GET | `/category/:category` | Get by category | Public |
| GET | `/search` | Search products | Public |

### Cart Routes (`/api/cart`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get user cart | Private |
| POST | `/add` | Add item to cart | Private |
| PUT | `/update/:id` | Update cart item | Private |
| DELETE | `/remove/:id` | Remove from cart | Private |
| DELETE | `/clear` | Clear cart | Private |

### Order Routes (`/api/orders`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get user orders | Private |
| GET | `/:id` | Get order by ID | Private |
| POST | `/` | Create new order | Private |
| PUT | `/:id/cancel` | Cancel order | Private |
| GET | `/admin/all` | Get all orders | Admin |
| PUT | `/admin/:id/status` | Update order status | Admin |

### User Routes (`/api/users`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/profile` | Get user profile | Private |
| PUT | `/profile` | Update profile | Private |
| GET | `/addresses` | Get addresses | Private |
| POST | `/addresses` | Add address | Private |
| PUT | `/addresses/:id` | Update address | Private |
| DELETE | `/addresses/:id` | Delete address | Private |

### Review Routes (`/api/reviews`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/product/:productId` | Get product reviews | Public |
| POST | `/product/:productId` | Add review | Private |
| PUT | `/:id` | Update review | Private |
| DELETE | `/:id` | Delete review | Private |

### Admin Routes (`/api/admin`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/dashboard` | Get dashboard stats | Admin |
| GET | `/users` | Get all users | Admin |
| PUT | `/users/:id/role` | Update user role | Admin |
| DELETE | `/users/:id` | Delete user | Admin |
| GET | `/analytics` | Get analytics data | Admin |

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 📊 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📝 Database Seeding

To populate the database with sample data:

```bash
# Seed database
npm run seed

# Clear database
npm run seed:destroy
```

## 🛡️ Security Features

- **JWT Authentication** - Secure user authentication
- **Password Hashing** - Bcrypt encryption
- **Input Validation** - Express-validator
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Rate Limiting** - Prevent DDoS attacks
- **XSS Protection** - Cross-site scripting prevention
- **NoSQL Injection Prevention** - MongoDB sanitization

## 🚀 Deployment

### Heroku Deployment

1. Install Heroku CLI
2. Login to Heroku: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables: `heroku config:set KEY=VALUE`
5. Deploy: `git push heroku main`

### Environment Variables for Production
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set FRONTEND_URL=your_frontend_url
```

## 📈 Performance Optimization

- **Database Indexing** - Improved query performance
- **Response Caching** - Redis integration (optional)
- **Compression** - Gzip compression for responses
- **Query Optimization** - Efficient MongoDB queries
- **Pagination** - Limit data transfer

## 🐛 Troubleshooting

### Common Issues

**Issue**: MongoDB connection error
```bash
# Solution: Check MongoDB URI in .env file
# Ensure MongoDB Atlas IP whitelist includes your IP
```

**Issue**: Port already in use
```bash
# Solution: Change PORT in .env or kill the process
lsof -ti:5000 | xargs kill -9
```

**Issue**: JWT token expired
```bash
# Solution: Login again to get new token
# Or increase JWT_EXPIRE in .env
```

## 📚 API Documentation

For detailed API documentation, visit:
- Swagger UI: `http://localhost:5000/api-docs` (if configured)
- Postman Collection: Available in `/docs` folder

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email support@ecommerce.com

---

**Built with ❤️ using Node.js & Express.js**