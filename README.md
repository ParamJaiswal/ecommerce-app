# 🛒 E-Commerce Application

A full-stack MERN e-commerce platform with advanced features including user authentication, shopping cart, order management, product reviews, wishlist, and comprehensive admin panel.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.0-blue.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## ✨ Features

### 🛍️ Customer Features

- **User Authentication & Authorization**
  - Secure registration and login with JWT
  - Password hashing with bcrypt
  - Protected routes and role-based access control
  - Profile management with address book

- **Product Browsing & Search**
  - Advanced product search with filters
  - Category-based navigation
  - Price range filtering
  - Rating-based filtering
  - Sort options (price, rating, newest)
  - Responsive product grid layout

- **Shopping Cart**
  - Add/remove/update cart items
  - Real-time price calculations
  - Cart persistence across sessions
  - Stock availability checks
  - Promo code support (ready)

- **Wishlist**
  - Save favorite products
  - Quick add to cart from wishlist
  - Persistent wishlist storage

- **Product Reviews & Ratings**
  - Write and edit reviews
  - 5-star rating system
  - Upload review images
  - Verified purchase badges
  - Helpful review voting (ready)

- **Order Management**
  - Seamless checkout process
  - Multiple shipping addresses
  - Order history and tracking
  - Order status updates
  - Downloadable invoices (ready)

### 👨‍💼 Admin Features

- **Dashboard Analytics**
  - Sales overview and revenue tracking
  - User statistics
  - Order analytics
  - Top-selling products
  - Low stock alerts

- **Product Management**
  - Full CRUD operations for products
  - Bulk product upload
  - Category management
  - Inventory tracking
  - Image upload and management

- **Order Management**
  - View all orders
  - Update order status
  - Mark orders as paid/delivered
  - Order filtering and search
  - Export orders (ready)

- **User Management**
  - View all registered users
  - User role management
  - User activity tracking
  - Ban/unban users (ready)

### 🎨 UI/UX Features

- **Responsive Design**
  - Mobile-first approach
  - Tablet and desktop optimized
  - Touch-friendly interfaces
  - Smooth animations and transitions

- **Performance Optimization**
  - Lazy loading for images
  - Code splitting
  - Debounced search
  - Optimized API calls
  - Browser caching

- **Accessibility**
  - Semantic HTML
  - ARIA labels
  - Keyboard navigation
  - Screen reader support

---

## 🛠 Tech Stack

### Frontend
```
⚛️  React.js 18              - UI Library
🧭  React Router v6          - Client-side routing
🎨  CSS Modules              - Component styling
📡  Axios                    - HTTP client
🔄  Context API              - State management
🎯  Custom Hooks             - Reusable logic
```

### Backend
```
🟢  Node.js                  - Runtime environment
⚡  Express.js               - Web framework
🔐  JWT                      - Authentication
🔒  Bcrypt                   - Password hashing
✅  Express Validator        - Input validation
🌐  CORS                     - Cross-origin support
📝  Morgan                   - HTTP logging
🗜️  Compression              - Response compression
```

### Database
```
🍃  MongoDB Atlas            - Cloud database
🔗  Mongoose                 - ODM (Object Data Modeling)
```

### DevOps & Tools
```
📦  npm                      - Package manager
🔧  Git                      - Version control
🚀  GitHub Actions           - CI/CD (ready)
📊  ESLint                   - Code linting
🎨  Prettier                 - Code formatting
```

---

## 📁 Project Structure

```
ecommerce-app/
├── frontend/                     # React.js Frontend
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   ├── robots.txt
│   │   └── favicon.ico
│   │
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   │   ├── common/           # Common UI components
│   │   │   ├── product/          # Product-related components
│   │   │   ├── cart/             # Cart components
│   │   │   ├── order/            # Order components
│   │   │   └── admin/            # Admin components
│   │   │
│   │   ├── pages/                # Page components
│   │   │   ├── Home.js
│   │   │   ├── Products.js
│   │   │   ├── ProductDetails.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Profile.js
│   │   │   ├── Orders.js
│   │   │   ├── Wishlist.js
│   │   │   └── admin/
│   │   │
│   │   ├── context/              # React Context
│   │   │   ├── AuthContext.js
│   │   │   ├── CartContext.js
│   │   │   ├── ProductContext.js
│   │   │   └── OrderContext.js
│   │   │
│   │   ├── hooks/                # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useDebounce.js
│   │   │   ├── useLocalStorage.js
│   │   │   └── useCart.js
│   │   │
│   │   ├── services/             # API services
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   ├── cartService.js
│   │   │   └── orderService.js
│   │   │
│   │   ├── utils/                # Utility functions
│   │   │   ├── constants.js
│   │   │   ├── validators.js
│   │   │   ├── formatters.js
│   │   │   └── helpers.js
│   │   │
│   │   ├── styles/               # Global styles
│   │   │   ├── globals.css
│   │   │   ├── variables.css
│   │   │   └── responsive.css
│   │   │
│   │   ├── App.js                # Root component
│   │   └── index.js              # Entry point
│   │
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   └── README.md
│
├── backend/                      # Node.js + Express Backend
│   ├── src/
│   │   ├── config/               # Configuration
│   │   │   ├── database.js
│   │   │   └── constants.js
│   │   │
│   │   ├── models/               # Mongoose models
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Category.js
│   │   │   ├── Order.js
│   │   │   ├── Review.js
│   │   │   ├── Cart.js
│   │   │   └── Wishlist.js
│   │   │
│   │   ├── controllers/          # Route controllers
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── categoryController.js
│   │   │   ├── cartController.js
│   │   │   ├── orderController.js
│   │   │   ├── reviewController.js
│   │   │   ├── wishlistController.js
│   │   │   ├── userController.js
│   │   │   └── adminController.js
│   │   │
│   │   ├── routes/               # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── categoryRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   ├── reviewRoutes.js
│   │   │   ├── wishlistRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── adminRoutes.js
│   │   │
│   │   ├── middleware/           # Custom middleware
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorHandler.js
│   │   │   ├── validator.js
│   │   │   └── adminMiddleware.js
│   │   │
│   │   ├── utils/                # Utility functions
│   │   │   ├── generateToken.js
│   │   │   ├── sendEmail.js
│   │   │   └── helpers.js
│   │   │
│   │   └── server.js             # Entry point
│   │
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   └── README.md
│
├── database/                     # Database setup
│   ├── seeds/                    # Seed data
│   │   ├── products.json
│   │   ├── categories.json
│   │   └── users.json
│   └── setup.md                  # Setup instructions
│
├── docs/                         # Documentation
│   ├── architecture.md           # System architecture
│   ├── api-documentation.md      # API documentation
│   ├── deployment.md             # Deployment guide
│   └── user-guide.md             # User manual
│
├── .gitignore
├── README.md                     # This file
└── LICENSE
```

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.x or higher) - [Download](https://nodejs.org/)
- **npm** (v8.x or higher) - Comes with Node.js
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

### Check Your Versions

```bash
node --version   # Should be v16.x or higher
npm --version    # Should be v8.x or higher
git --version    # Should be v2.x or higher
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ecommerce-app.git
cd ecommerce-app
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## ⚙️ Configuration

### 1. Database Setup

Follow the detailed instructions in [`database/setup.md`](database/setup.md) to:
- Create MongoDB Atlas account
- Set up a cluster
- Configure network access
- Create database user
- Get connection string

### 2. Backend Environment Variables

Create `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
JWT_EXPIRE=30d

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:3000

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**⚠️ Important:** Never commit `.env` files to Git!

### 3. Frontend Environment Variables

Create `.env` file in the `frontend` directory:

```bash
cd frontend
cp .env.example .env
```

Edit `.env`:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# App Configuration
REACT_APP_NAME=E-Commerce Store
REACT_APP_VERSION=1.0.0
```

---

## 🏃 Running the Application

### Option 1: Run Frontend and Backend Separately

#### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
```

Backend will run on: **http://localhost:5000**

#### Terminal 2 - Frontend Development Server

```bash
cd frontend
npm start
```

Frontend will run on: **http://localhost:3000**

### Option 2: Run Both Concurrently (From Root)

```bash
# Install concurrently globally
npm install -g concurrently

# From root directory
concurrently "cd backend && npm run dev" "cd frontend && npm start"
```

### Verify Installation

1. **Backend Health Check:**
   - Open browser: http://localhost:5000/api/health
   - Should see: `{"status": "ok"}`

2. **Frontend:**
   - Open browser: http://localhost:3000
   - Should see the home page

3. **Database Connection:**
   - Check backend console for: `MongoDB Connected`

---

## 👤 Default Accounts

### Admin Account
```
Email:    admin@ecommerce.com
Password: Admin@123
```

### Customer Account
```
Email:    customer@example.com
Password: Customer@123
```

**⚠️ Change these credentials in production!**

---

## 📚 API Documentation

Comprehensive API documentation is available at [`docs/api-documentation.md`](docs/api-documentation.md)

### Quick API Reference

#### Base URL
```
Development: http://localhost:5000/api
Production:  https://your-domain.com/api
```

#### Authentication Endpoints
```
POST   /auth/register       - Register new user
POST   /auth/login          - Login user
GET    /auth/me             - Get current user (protected)
PUT    /auth/profile        - Update profile (protected)
```

#### Product Endpoints
```
GET    /products            - Get all products
GET    /products/:id        - Get single product
POST   /products            - Create product (admin)
PUT    /products/:id        - Update product (admin)
DELETE /products/:id        - Delete product (admin)
```

#### Cart Endpoints
```
GET    /cart                - Get user's cart
POST   /cart                - Add item to cart
PUT    /cart/:itemId        - Update cart item
DELETE /cart/:itemId        - Remove from cart
```

#### Order Endpoints
```
GET    /orders              - Get user's orders
GET    /orders/:id          - Get single order
POST   /orders              - Create new order
PUT    /orders/:id/pay      - Mark as paid
```

For complete API documentation with request/response examples, see [`docs/api-documentation.md`](docs/api-documentation.md)

---

## 🌐 Deployment

Detailed deployment instructions for various platforms are available at [`docs/deployment.md`](docs/deployment.md)

### Quick Deployment Guide

#### Frontend (Vercel)
```bash
cd frontend
vercel --prod
```

#### Backend (Railway)
```bash
cd backend
railway up
```

#### Database (MongoDB Atlas)
- Already cloud-hosted
- Configure production connection string
- Set up backups and monitoring

For detailed step-by-step deployment instructions, see [`docs/deployment.md`](docs/deployment.md)

---

## 🧪 Testing

### Run Backend Tests
```bash
cd backend
npm test
```

### Run Frontend Tests
```bash
cd frontend
npm test
```

### Run All Tests
```bash
# From root directory
npm run test:all
```

### Test Coverage
```bash
# Backend coverage
cd backend
npm run test:coverage

# Frontend coverage
cd frontend
npm test -- --coverage
```

---

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [Architecture](docs/architecture.md) | System architecture and design patterns |
| [API Documentation](docs/api-documentation.md) | Complete API reference with examples |
| [Deployment Guide](docs/deployment.md) | Step-by-step deployment instructions |
| [Database Setup](database/setup.md) | MongoDB Atlas configuration guide |
| [Frontend README](frontend/README.md) | Frontend-specific documentation |
| [Backend README](backend/README.md) | Backend-specific documentation |

---

## 🎯 Roadmap

### Phase 1: Core Features ✅
- [x] User authentication
- [x] Product browsing and search
- [x] Shopping cart
- [x] Order management
- [x] Admin panel
- [x] Reviews and ratings
- [x] Wishlist

### Phase 2: Enhanced Features 🚧
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Email notifications
- [ ] Order tracking with real-time updates
- [ ] Product recommendations
- [ ] Advanced analytics dashboard
- [ ] Multi-language support (i18n)
- [ ] Dark mode

### Phase 3: Advanced Features 📋
- [ ] Real-time chat support
- [ ] Product comparison
- [ ] Social media integration
- [ ] Seller marketplace
- [ ] Mobile app (React Native)
- [ ] Progressive Web App (PWA)
- [ ] AI-powered search

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

### 1. Fork the Repository

Click the "Fork" button at the top right of this page.

### 2. Clone Your Fork

```bash
git clone https://github.com/your-username/ecommerce-app.git
cd ecommerce-app
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

### 4. Make Your Changes

- Write clean, maintainable code
- Follow existing code style
- Add tests for new features
- Update documentation

### 5. Commit Your Changes

```bash
git add .
git commit -m "Add: description of your changes"
```

### 6. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 7. Create a Pull Request

- Go to the original repository
- Click "New Pull Request"
- Select your branch
- Describe your changes

### Coding Standards

- **JavaScript:** ES6+ syntax
- **React:** Functional components with hooks
- **Code Style:** ESLint + Prettier
- **Commits:** Conventional commits format
- **Testing:** Write tests for new features

---

## 🐛 Bug Reports

Found a bug? Please create an issue with:

- **Title:** Brief description of the bug
- **Description:** Detailed explanation
- **Steps to Reproduce:** How to replicate the bug
- **Expected Behavior:** What should happen
- **Actual Behavior:** What actually happens
- **Screenshots:** If applicable
- **Environment:** OS, browser, Node version

[Create an Issue](https://github.com/yourusername/ecommerce-app/issues)

---

## 💡 Feature Requests

Have an idea? We'd love to hear it!

[Request a Feature](https://github.com/yourusername/ecommerce-app/issues)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👥 Authors

- **Your Name** - *Initial work* - [GitHub](https://github.com/yourusername)

See also the list of [contributors](https://github.com/yourusername/ecommerce-app/contributors) who participated in this project.

---

## 🙏 Acknowledgments

- React.js team for the amazing framework
- MongoDB team for the excellent database
- Express.js community
- All open-source contributors

---

## 📞 Contact

- **Email:** your.email@example.com
- **GitHub:** [@yourusername](https://github.com/yourusername)
- **LinkedIn:** [Your Name](https://linkedin.com/in/yourprofile)
- **Website:** https://yourwebsite.com

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/ecommerce-app?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/ecommerce-app?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/yourusername/ecommerce-app?style=social)

---

## 🔗 Useful Links

- [Live Demo](https://your-app-demo.com)
- [Documentation](https://docs.your-app.com)
- [Issue Tracker](https://github.com/yourusername/ecommerce-app/issues)
- [Project Board](https://github.com/yourusername/ecommerce-app/projects)
- [Changelog](CHANGELOG.md)

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

**Made with ❤️ by [Your Name](https://github.com/yourusername)**

</div>