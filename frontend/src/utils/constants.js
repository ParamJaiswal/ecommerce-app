// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const API_TIMEOUT = 30000; // 30 seconds

// Application Configuration
export const APP_NAME = process.env.REACT_APP_NAME || 'E-Commerce Store';
export const APP_VERSION = process.env.REACT_APP_VERSION || '1.0.0';

// Pagination
export const PRODUCTS_PER_PAGE = parseInt(process.env.REACT_APP_PRODUCTS_PER_PAGE) || 12;
export const ORDERS_PER_PAGE = parseInt(process.env.REACT_APP_ORDERS_PER_PAGE) || 10;
export const REVIEWS_PER_PAGE = parseInt(process.env.REACT_APP_REVIEWS_PER_PAGE) || 5;

// Currency
export const CURRENCY_SYMBOL = process.env.REACT_APP_CURRENCY_SYMBOL || '$';
export const CURRENCY_CODE = process.env.REACT_APP_CURRENCY_CODE || 'USD';

// Product Categories
export const PRODUCT_CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'clothing', name: 'Clothing', icon: '👕' },
  { id: 'books', name: 'Books', icon: '📚' },
  { id: 'home', name: 'Home & Kitchen', icon: '🏠' },
  { id: 'sports', name: 'Sports & Outdoors', icon: '⚽' },
  { id: 'toys', name: 'Toys & Games', icon: '🎮' },
  { id: 'beauty', name: 'Beauty & Personal Care', icon: '💄' },
  { id: 'automotive', name: 'Automotive', icon: '🚗' },
  { id: 'grocery', name: 'Grocery', icon: '🛒' },
  { id: 'health', name: 'Health & Wellness', icon: '💊' }
];

// Sort Options
export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' }
];

// Price Ranges for Filters
export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-25', label: 'Under $25', min: 0, max: 25 },
  { id: '25-50', label: '$25 to $50', min: 25, max: 50 },
  { id: '50-100', label: '$50 to $100', min: 50, max: 100 },
  { id: '100-200', label: '$100 to $200', min: 100, max: 200 },
  { id: 'over-200', label: 'Over $200', min: 200, max: Infinity }
];

// Rating Filters
export const RATING_FILTERS = [
  { value: 4, label: '4 Stars & Up' },
  { value: 3, label: '3 Stars & Up' },
  { value: 2, label: '2 Stars & Up' },
  { value: 1, label: '1 Star & Up' }
];

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded'
};

// Order Status Display
export const ORDER_STATUS_DISPLAY = {
  pending: { label: 'Pending', color: 'warning', icon: '⏳' },
  processing: { label: 'Processing', color: 'info', icon: '⚙️' },
  shipped: { label: 'Shipped', color: 'primary', icon: '🚚' },
  delivered: { label: 'Delivered', color: 'success', icon: '✅' },
  cancelled: { label: 'Cancelled', color: 'error', icon: '❌' },
  refunded: { label: 'Refunded', color: 'secondary', icon: '💰' }
};

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
  { id: 'paypal', name: 'PayPal', icon: '🅿️' },
  { id: 'cod', name: 'Cash on Delivery', icon: '💵' },
  { id: 'bank', name: 'Bank Transfer', icon: '🏦' }
];

// Shipping Methods
export const SHIPPING_METHODS = [
  { 
    id: 'standard', 
    name: 'Standard Shipping', 
    price: 5.99, 
    duration: '5-7 business days',
    icon: '📦'
  },
  { 
    id: 'express', 
    name: 'Express Shipping', 
    price: 12.99, 
    duration: '2-3 business days',
    icon: '⚡'
  },
  { 
    id: 'overnight', 
    name: 'Overnight Shipping', 
    price: 24.99, 
    duration: '1 business day',
    icon: '🚀'
  },
  { 
    id: 'free', 
    name: 'Free Shipping', 
    price: 0, 
    duration: '7-10 business days',
    icon: '🆓',
    minOrderAmount: 50
  }
];

// Toast Notification Types
export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  CART_ITEMS: 'cartItems',
  WISHLIST_ITEMS: 'wishlistItems',
  RECENT_SEARCHES: 'recentSearches',
  RECENT_PRODUCTS: 'recentProducts',
  THEME_MODE: 'themeMode',
  LANGUAGE: 'language'
};

// Validation Rules
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s\-\+\(\)]+$/,
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  REVIEW_MIN_LENGTH: 10,
  REVIEW_MAX_LENGTH: 500,
  SEARCH_MIN_CHARS: 2,
  ZIP_CODE_REGEX: /^\d{5}(-\d{4})?$/
};

// Image Configuration
export const IMAGE_CONFIG = {
  MAX_SIZE: 5242880, // 5MB in bytes
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  DEFAULT_PRODUCT: '/images/placeholder-product.png',
  DEFAULT_AVATAR: '/images/placeholder-avatar.png'
};

// Debounce Time
export const DEBOUNCE_TIME = {
  SEARCH: 300,
  FILTER: 500,
  RESIZE: 150
};

// Animation Durations (ms)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
};

// Breakpoints (px)
export const BREAKPOINTS = {
  XS: 480,
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  XXL: 1536
};

// Maximum Items
export const MAX_ITEMS = {
  CART: 99,
  WISHLIST: 100,
  RECENT_SEARCHES: 10,
  RECENT_PRODUCTS: 20
};

// User Roles
export const USER_ROLES = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
  MODERATOR: 'moderator'
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Please login to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  REGISTER: 'Registration successful! Please login.',
  LOGOUT: 'Logout successful!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_CHANGED: 'Password changed successfully!',
  PRODUCT_ADDED_CART: 'Product added to cart!',
  PRODUCT_REMOVED_CART: 'Product removed from cart!',
  PRODUCT_ADDED_WISHLIST: 'Product added to wishlist!',
  PRODUCT_REMOVED_WISHLIST: 'Product removed from wishlist!',
  ORDER_PLACED: 'Order placed successfully!',
  ORDER_CANCELLED: 'Order cancelled successfully!',
  REVIEW_SUBMITTED: 'Review submitted successfully!'
};

// Feature Flags
export const FEATURES = {
  WISHLIST: process.env.REACT_APP_ENABLE_WISHLIST === 'true',
  REVIEWS: process.env.REACT_APP_ENABLE_REVIEWS === 'true',
  PROMO_CODES: process.env.REACT_APP_ENABLE_PROMO_CODES === 'true',
  GUEST_CHECKOUT: process.env.REACT_APP_ENABLE_GUEST_CHECKOUT === 'true'
};

// Social Media Links
export const SOCIAL_LINKS = {
  FACEBOOK: process.env.REACT_APP_FACEBOOK_URL || '#',
  TWITTER: process.env.REACT_APP_TWITTER_URL || '#',
  INSTAGRAM: process.env.REACT_APP_INSTAGRAM_URL || '#',
  LINKEDIN: process.env.REACT_APP_LINKEDIN_URL || '#'
};

// Contact Information
export const CONTACT_INFO = {
  EMAIL: process.env.REACT_APP_CONTACT_EMAIL || 'support@ecommerce.com',
  PHONE: process.env.REACT_APP_CONTACT_PHONE || '+1-234-567-8900',
  ADDRESS: process.env.REACT_APP_CONTACT_ADDRESS || '123 Main Street, City, State 12345'
};

// Navigation Links
export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Products' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' }
];

// Footer Links
export const FOOTER_LINKS = {
  shop: [
    { path: '/products', label: 'All Products' },
    { path: '/products/electronics', label: 'Electronics' },
    { path: '/products/clothing', label: 'Clothing' },
    { path: '/products/books', label: 'Books' }
  ],
  support: [
    { path: '/contact', label: 'Contact Us' },
    { path: '/faq', label: 'FAQ' },
    { path: '/shipping', label: 'Shipping Info' },
    { path: '/returns', label: 'Returns' }
  ],
  company: [
    { path: '/about', label: 'About Us' },
    { path: '/careers', label: 'Careers' },
    { path: '/blog', label: 'Blog' },
    { path: '/press', label: 'Press' }
  ],
  legal: [
    { path: '/terms', label: 'Terms of Service' },
    { path: '/privacy', label: 'Privacy Policy' },
    { path: '/cookies', label: 'Cookie Policy' },
    { path: '/sitemap', label: 'Sitemap' }
  ]
};

export default {
  API_BASE_URL,
  APP_NAME,
  CURRENCY_SYMBOL,
  PRODUCT_CATEGORIES,
  SORT_OPTIONS,
  ORDER_STATUS,
  PAYMENT_METHODS,
  SHIPPING_METHODS,
  STORAGE_KEYS,
  VALIDATION,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES
};