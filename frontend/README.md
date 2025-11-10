# E-Commerce Frontend

A modern, responsive e-commerce frontend built with React.js.

## 🚀 Features

### Core Features
- ✅ Product browsing and filtering
- ✅ Advanced search functionality
- ✅ Shopping cart management
- ✅ User authentication (Login/Register)
- ✅ Product details with reviews
- ✅ Wishlist functionality
- ✅ Order management
- ✅ User profile management
- ✅ Responsive design (Mobile, Tablet, Desktop)

### Advanced Features
- 📱 Mobile-first responsive design
- 🎨 Modern UI with smooth animations
- 🔍 Real-time search with debouncing
- 🛒 Persistent cart across sessions
- ⭐ Product ratings and reviews
- 📦 Order tracking
- 🎯 Category-based filtering
- 💳 Checkout process
- 👤 User profile with address management
- 🔐 Protected routes for authenticated users
- 👨‍💼 Admin dashboard (Role-based access)

## 📁 Project Structure

```
frontend/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── components/        # Reusable components
│   │   ├── common/       # Common UI components
│   │   ├── layout/       # Layout components (Header, Footer, etc.)
│   │   ├── product/      # Product-related components
│   │   └── cart/         # Cart components
│   ├── context/          # React Context (State management)
│   │   ├── AuthContext.js
│   │   ├── CartContext.js
│   │   ├── WishlistContext.js
│   │   └── ToastContext.js
│   ├── pages/            # Page components
│   │   ├── Home.js
│   │   ├── ProductList.js
│   │   ├── ProductDetail.js
│   │   ├── Cart.js
│   │   ├── Checkout.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Profile.js
│   │   ├── Orders.js
│   │   ├── Wishlist.js
│   │   └── admin/        # Admin pages
│   ├── services/         # API services
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── cartService.js
│   │   └── orderService.js
│   ├── hooks/            # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useCart.js
│   │   └── useDebounce.js
│   ├── utils/            # Utility functions
│   │   └── helpers.js
│   ├── styles/           # Global styles
│   │   ├── globals.css
│   │   ├── variables.css
│   │   └── responsive.css
│   ├── App.js            # Main App component
│   └── index.js          # Entry point
├── package.json
├── .env
└── README.md
```

## 🛠 Tech Stack

- **React 18** - UI Library
- **React Router v6** - Routing
- **Context API** - State Management
- **Axios** - HTTP Client
- **React Icons** - Icon Library
- **React Toastify** - Toast Notifications
- **Formik & Yup** - Form Handling & Validation
- **CSS3** - Styling (with CSS Variables)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## 🚀 Installation

### 1. Clone the repository (if not done already)
```bash
git clone <repository-url>
cd ecommerce-app/frontend
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Configure environment variables
Create a `.env` file in the frontend root directory (already created):
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=E-Commerce Store
```

### 4. Start the development server
```bash
npm start
# or
yarn start
```

The application will open at `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build/` folder.

## 🧪 Testing

```bash
npm test
# or
yarn test
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1279px
- **Large Desktop**: 1280px - 1535px
- **Extra Large**: ≥ 1536px

## 🎨 Styling Guidelines

### CSS Variables
All colors, spacing, and other design tokens are defined as CSS variables in `styles/variables.css`. Use these variables for consistency:

```css
color: var(--primary-color);
padding: var(--spacing-md);
border-radius: var(--radius-md);
```

### Utility Classes
Use utility classes from `globals.css` for common patterns:
```html
<div className="flex-center">
<div className="container">
<button className="btn btn-primary">
```

## 🔐 Authentication Flow

1. User registers/logs in
2. JWT token is stored in localStorage
3. Token is sent with each API request via Axios interceptor
4. Protected routes check authentication status
5. Admin routes check for admin role

## 🛒 Cart Management

- Cart data is managed via Context API
- Cart persists in localStorage
- Updates are synchronized across tabs
- Guest cart is merged with user cart on login

## 📡 API Integration

All API calls are centralized in the `services/` folder:

```javascript
// Example usage
import { getProducts } from './services/productService';

const products = await getProducts({ category: 'electronics' });
```

## 🌟 Key Components

### Layout Components
- **Header**: Navigation, search, cart icon
- **Footer**: Links, social media, newsletter
- **Sidebar**: Category filters (on product pages)

### Product Components
- **ProductCard**: Display product in grid/list
- **ProductDetail**: Full product information
- **ProductReviews**: Customer reviews and ratings

### Common Components
- **Button**: Reusable button component
- **Input**: Form input fields
- **Modal**: Popup dialogs
- **Toast**: Notifications
- **Loader**: Loading spinners
- **Pagination**: Page navigation

## 🔄 State Management

### Context Providers
- **AuthContext**: User authentication state
- **CartContext**: Shopping cart state
- **WishlistContext**: Wishlist state
- **ToastContext**: Toast notifications

### Custom Hooks
- **useAuth**: Access auth state and methods
- **useCart**: Access cart state and methods
- **useDebounce**: Debounce search inputs

## 🚦 Routing

### Public Routes
- `/` - Home
- `/products` - Product listing
- `/product/:id` - Product details
- `/search` - Search results
- `/login` - Login page
- `/register` - Registration page

### Protected Routes (Requires Login)
- `/profile` - User profile
- `/orders` - Order history
- `/wishlist` - Wishlist
- `/checkout` - Checkout process

### Admin Routes (Requires Admin Role)
- `/admin` - Admin dashboard
- `/admin/products` - Manage products
- `/admin/orders` - Manage orders
- `/admin/users` - Manage users
- `/admin/analytics` - Analytics

## 🎯 Features to Implement (Future)

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Social media login (Google, Facebook)
- [ ] Product comparison
- [ ] Live chat support
- [ ] Email notifications
- [ ] PWA support
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Product recommendations
- [ ] Advanced filtering (price range, brand, etc.)

## 🐛 Troubleshooting

### Common Issues

**Issue**: Port 3000 is already in use
```bash
# Change port in package.json or kill the process
PORT=3001 npm start
```

**Issue**: API connection errors
- Ensure backend is running on `http://localhost:5000`
- Check CORS settings in backend
- Verify `.env` file configuration

**Issue**: Build fails
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)

## 👥 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email support@ecommerce.com or join our Slack channel.

---

**Built with ❤️ using React.js**