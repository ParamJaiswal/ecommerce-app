import { VALIDATION } from './constants';

/**
 * Validation utility functions
 */

// Email Validation
export const validateEmail = (email) => {
  if (!email) {
    return 'Email is required';
  }
  if (!VALIDATION.EMAIL_REGEX.test(email)) {
    return 'Invalid email format';
  }
  return null;
};

// Password Validation
export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters`;
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must contain at least one number';
  }
  if (!/[!@#$%^&*]/.test(password)) {
    return 'Password must contain at least one special character (!@#$%^&*)';
  }
  return null;
};

// Confirm Password Validation
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return null;
};

// Name Validation
export const validateName = (name, fieldName = 'Name') => {
  if (!name) {
    return `${fieldName} is required`;
  }
  if (name.trim().length < VALIDATION.NAME_MIN_LENGTH) {
    return `${fieldName} must be at least ${VALIDATION.NAME_MIN_LENGTH} characters`;
  }
  if (name.trim().length > VALIDATION.NAME_MAX_LENGTH) {
    return `${fieldName} must not exceed ${VALIDATION.NAME_MAX_LENGTH} characters`;
  }
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    return `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`;
  }
  return null;
};

// Phone Number Validation
export const validatePhone = (phone) => {
  if (!phone) {
    return 'Phone number is required';
  }
  if (!VALIDATION.PHONE_REGEX.test(phone)) {
    return 'Invalid phone number format';
  }
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) {
    return 'Phone number must be at least 10 digits';
  }
  return null;
};

// Address Validation
export const validateAddress = (address) => {
  if (!address) {
    return 'Address is required';
  }
  if (address.trim().length < 10) {
    return 'Address must be at least 10 characters';
  }
  return null;
};

// City Validation
export const validateCity = (city) => {
  if (!city) {
    return 'City is required';
  }
  if (city.trim().length < 2) {
    return 'City name is too short';
  }
  if (!/^[a-zA-Z\s'-]+$/.test(city)) {
    return 'City name can only contain letters, spaces, hyphens, and apostrophes';
  }
  return null;
};

// State Validation
export const validateState = (state) => {
  if (!state) {
    return 'State is required';
  }
  if (state.trim().length < 2) {
    return 'State name is too short';
  }
  return null;
};

// ZIP Code Validation
export const validateZipCode = (zipCode) => {
  if (!zipCode) {
    return 'ZIP code is required';
  }
  if (!VALIDATION.ZIP_CODE_REGEX.test(zipCode)) {
    return 'Invalid ZIP code format';
  }
  return null;
};

// Credit Card Number Validation (Luhn Algorithm)
export const validateCreditCard = (cardNumber) => {
  if (!cardNumber) {
    return 'Card number is required';
  }
  
  const cleanNumber = cardNumber.replace(/\s/g, '');
  
  if (!/^\d{13,19}$/.test(cleanNumber)) {
    return 'Invalid card number format';
  }
  
  // Luhn Algorithm
  let sum = 0;
  let isEven = false;
  
  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber[i]);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  if (sum % 10 !== 0) {
    return 'Invalid card number';
  }
  
  return null;
};

// CVV Validation
export const validateCVV = (cvv) => {
  if (!cvv) {
    return 'CVV is required';
  }
  if (!/^\d{3,4}$/.test(cvv)) {
    return 'CVV must be 3 or 4 digits';
  }
  return null;
};

// Expiry Date Validation (MM/YY format)
export const validateExpiryDate = (expiryDate) => {
  if (!expiryDate) {
    return 'Expiry date is required';
  }
  
  const match = expiryDate.match(/^(\d{2})\/(\d{2})$/);
  if (!match) {
    return 'Invalid format. Use MM/YY';
  }
  
  const month = parseInt(match[1]);
  const year = parseInt(match[2]) + 2000;
  
  if (month < 1 || month > 12) {
    return 'Invalid month';
  }
  
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return 'Card has expired';
  }
  
  return null;
};

// Review Text Validation
export const validateReview = (review) => {
  if (!review) {
    return 'Review text is required';
  }
  if (review.trim().length < VALIDATION.REVIEW_MIN_LENGTH) {
    return `Review must be at least ${VALIDATION.REVIEW_MIN_LENGTH} characters`;
  }
  if (review.trim().length > VALIDATION.REVIEW_MAX_LENGTH) {
    return `Review must not exceed ${VALIDATION.REVIEW_MAX_LENGTH} characters`;
  }
  return null;
};

// Rating Validation
export const validateRating = (rating) => {
  if (!rating) {
    return 'Rating is required';
  }
  if (rating < 1 || rating > 5) {
    return 'Rating must be between 1 and 5';
  }
  return null;
};

// Quantity Validation
export const validateQuantity = (quantity, maxQuantity = 99) => {
  if (!quantity) {
    return 'Quantity is required';
  }
  if (quantity < 1) {
    return 'Quantity must be at least 1';
  }
  if (quantity > maxQuantity) {
    return `Quantity cannot exceed ${maxQuantity}`;
  }
  return null;
};

// Price Validation
export const validatePrice = (price) => {
  if (!price && price !== 0) {
    return 'Price is required';
  }
  if (price < 0) {
    return 'Price cannot be negative';
  }
  if (!/^\d+(\.\d{1,2})?$/.test(price.toString())) {
    return 'Invalid price format';
  }
  return null;
};

// URL Validation
export const validateURL = (url) => {
  if (!url) {
    return null; // URL is optional in most cases
  }
  try {
    new URL(url);
    return null;
  } catch (e) {
    return 'Invalid URL format';
  }
};

// Image File Validation
export const validateImageFile = (file) => {
  if (!file) {
    return 'File is required';
  }
  
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedTypes.includes(file.type)) {
    return 'Only JPEG, PNG, WebP, and GIF images are allowed';
  }
  
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    return 'File size must not exceed 5MB';
  }
  
  return null;
};

// Promo Code Validation
export const validatePromoCode = (promoCode) => {
  if (!promoCode) {
    return 'Promo code is required';
  }
  if (promoCode.trim().length < 3) {
    return 'Promo code must be at least 3 characters';
  }
  if (!/^[A-Z0-9]+$/.test(promoCode)) {
    return 'Promo code can only contain uppercase letters and numbers';
  }
  return null;
};

// Search Query Validation
export const validateSearchQuery = (query) => {
  if (!query) {
    return 'Search query is required';
  }
  if (query.trim().length < VALIDATION.SEARCH_MIN_CHARS) {
    return `Search query must be at least ${VALIDATION.SEARCH_MIN_CHARS} characters`;
  }
  return null;
};

// Username Validation
export const validateUsername = (username) => {
  if (!username) {
    return 'Username is required';
  }
  if (username.length < 3) {
    return 'Username must be at least 3 characters';
  }
  if (username.length > 20) {
    return 'Username must not exceed 20 characters';
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return 'Username can only contain letters, numbers, and underscores';
  }
  return null;
};

// Form Validation Helper
export const validateForm = (formData, validationSchema) => {
  const errors = {};
  
  Object.keys(validationSchema).forEach((field) => {
    const validator = validationSchema[field];
    const error = validator(formData[field]);
    if (error) {
      errors[field] = error;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Registration Form Validation
export const validateRegistrationForm = (formData) => {
  return validateForm(formData, {
    firstName: (value) => validateName(value, 'First name'),
    lastName: (value) => validateName(value, 'Last name'),
    email: validateEmail,
    password: validatePassword,
    confirmPassword: (value) => validateConfirmPassword(formData.password, value),
    phone: validatePhone
  });
};

// Login Form Validation
export const validateLoginForm = (formData) => {
  return validateForm(formData, {
    email: validateEmail,
    password: (value) => value ? null : 'Password is required'
  });
};

// Checkout Form Validation
export const validateCheckoutForm = (formData) => {
  return validateForm(formData, {
    firstName: (value) => validateName(value, 'First name'),
    lastName: (value) => validateName(value, 'Last name'),
    email: validateEmail,
    phone: validatePhone,
    address: validateAddress,
    city: validateCity,
    state: validateState,
    zipCode: validateZipCode
  });
};

// Product Form Validation (Admin)
export const validateProductForm = (formData) => {
  return validateForm(formData, {
    name: (value) => validateName(value, 'Product name'),
    description: (value) => value ? null : 'Description is required',
    price: validatePrice,
    category: (value) => value ? null : 'Category is required',
    stock: (value) => validateQuantity(value, 10000)
  });
};

export default {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateName,
  validatePhone,
  validateAddress,
  validateCity,
  validateState,
  validateZipCode,
  validateCreditCard,
  validateCVV,
  validateExpiryDate,
  validateReview,
  validateRating,
  validateQuantity,
  validatePrice,
  validateURL,
  validateImageFile,
  validatePromoCode,
  validateSearchQuery,
  validateUsername,
  validateForm,
  validateRegistrationForm,
  validateLoginForm,
  validateCheckoutForm,
  validateProductForm
};