import { CURRENCY_SYMBOL, CURRENCY_CODE } from './constants';

/**
 * Formatting utility functions
 */

// Format currency
export const formatCurrency = (amount, currency = CURRENCY_SYMBOL) => {
  if (amount === null || amount === undefined) {
    return `${currency}0.00`;
  }
  
  const numAmount = parseFloat(amount);
  
  if (isNaN(numAmount)) {
    return `${currency}0.00`;
  }
  
  return `${currency}${numAmount.toFixed(2)}`;
};

// Format currency with code
export const formatCurrencyWithCode = (amount, currencyCode = CURRENCY_CODE) => {
  if (amount === null || amount === undefined) {
    return `${currencyCode} 0.00`;
  }
  
  const numAmount = parseFloat(amount);
  
  if (isNaN(numAmount)) {
    return `${currencyCode} 0.00`;
  }
  
  return `${currencyCode} ${numAmount.toFixed(2)}`;
};

// Format large numbers (1000 -> 1K, 1000000 -> 1M)
export const formatNumber = (num) => {
  if (num === null || num === undefined) {
    return '0';
  }
  
  const numValue = parseFloat(num);
  
  if (isNaN(numValue)) {
    return '0';
  }
  
  if (numValue >= 1000000) {
    return (numValue / 1000000).toFixed(1) + 'M';
  }
  if (numValue >= 1000) {
    return (numValue / 1000).toFixed(1) + 'K';
  }
  return numValue.toString();
};

// Format date to readable string
export const formatDate = (date) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }
  
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Format date to short format (MM/DD/YYYY)
export const formatDateShort = (date) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }
  
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

// Format date and time
export const formatDateTime = (date) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }
  
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Format relative time (e.g., "2 hours ago", "3 days ago")
export const formatRelativeTime = (date) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  const now = new Date();
  const diffMs = now - dateObj;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);
  
  if (diffYear > 0) {
    return `${diffYear} year${diffYear > 1 ? 's' : ''} ago`;
  }
  if (diffMonth > 0) {
    return `${diffMonth} month${diffMonth > 1 ? 's' : ''} ago`;
  }
  if (diffWeek > 0) {
    return `${diffWeek} week${diffWeek > 1 ? 's' : ''} ago`;
  }
  if (diffDay > 0) {
    return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
  }
  if (diffHour > 0) {
    return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
  }
  if (diffMin > 0) {
    return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
  }
  return 'Just now';
};

// Format phone number (e.g., 1234567890 -> (123) 456-7890)
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  if (cleaned.length === 11 && cleaned[0] === '1') {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  
  return phone;
};

// Format credit card number (show only last 4 digits)
export const formatCreditCardMasked = (cardNumber) => {
  if (!cardNumber) return '';
  
  const cleaned = cardNumber.replace(/\s/g, '');
  const lastFour = cleaned.slice(-4);
  
  return `**** **** **** ${lastFour}`;
};

// Format credit card number with spaces
export const formatCreditCard = (cardNumber) => {
  if (!cardNumber) return '';
  
  const cleaned = cardNumber.replace(/\s/g, '');
  const matches = cleaned.match(/.{1,4}/g);
  
  return matches ? matches.join(' ') : cleaned;
};

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Capitalize each word
export const capitalizeWords = (str) => {
  if (!str) return '';
  return str
    .split(' ')
    .map(word => capitalize(word))
    .join(' ');
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

// Format file size (bytes to KB, MB, GB)
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

// Format percentage
export const formatPercentage = (value, total, decimals = 0) => {
  if (total === 0) return '0%';
  const percentage = (value / total) * 100;
  return `${percentage.toFixed(decimals)}%`;
};

// Format discount percentage
export const formatDiscount = (originalPrice, discountedPrice) => {
  if (originalPrice <= 0) return '0%';
  const discount = ((originalPrice - discountedPrice) / originalPrice) * 100;
  return `${Math.round(discount)}%`;
};

// Format order ID (e.g., ORD-123456)
export const formatOrderId = (id) => {
  if (!id) return '';
  return `ORD-${id.toString().padStart(6, '0')}`;
};

// Format product SKU
export const formatSKU = (sku) => {
  if (!sku) return '';
  return sku.toUpperCase();
};

// Format rating (e.g., 4.5 -> 4.5/5)
export const formatRating = (rating, maxRating = 5) => {
  if (!rating && rating !== 0) return 'No rating';
  return `${parseFloat(rating).toFixed(1)}/${maxRating}`;
};

// Format address to single line
export const formatAddress = (address) => {
  if (!address) return '';
  
  const parts = [
    address.street,
    address.city,
    address.state,
    address.zipCode,
    address.country
  ].filter(Boolean);
  
  return parts.join(', ');
};

// Format full name
export const formatFullName = (firstName, lastName) => {
  const parts = [firstName, lastName].filter(Boolean);
  return parts.join(' ');
};

// Format initials (e.g., John Doe -> JD)
export const formatInitials = (firstName, lastName) => {
  const firstInitial = firstName ? firstName.charAt(0).toUpperCase() : '';
  const lastInitial = lastName ? lastName.charAt(0).toUpperCase() : '';
  return firstInitial + lastInitial;
};

// Slugify text (for URLs)
export const slugify = (text) => {
  if (!text) return '';
  
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Format query parameters for URL
export const formatQueryParams = (params) => {
  if (!params || Object.keys(params).length === 0) return '';
  
  const queryString = Object.keys(params)
    .filter(key => params[key] !== null && params[key] !== undefined && params[key] !== '')
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  
  return queryString ? `?${queryString}` : '';
};

// Parse query parameters from URL
export const parseQueryParams = (queryString) => {
  if (!queryString) return {};
  
  const params = {};
  const searchParams = new URLSearchParams(queryString);
  
  for (const [key, value] of searchParams) {
    params[key] = value;
  }
  
  return params;
};

// Format time duration (seconds to human readable)
export const formatDuration = (seconds) => {
  if (!seconds || seconds < 0) return '0s';
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  const parts = [];
  
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (secs > 0 || parts.length === 0) parts.push(`${secs}s`);
  
  return parts.join(' ');
};

// Format list with commas and "and"
export const formatList = (items) => {
  if (!items || items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
};

// Strip HTML tags
export const stripHTML = (html) => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
};

// Format boolean to Yes/No
export const formatBoolean = (value) => {
  return value ? 'Yes' : 'No';
};

// Format array to comma-separated string
export const formatArray = (arr, separator = ', ') => {
  if (!arr || !Array.isArray(arr)) return '';
  return arr.join(separator);
};

// Format object to display string
export const formatObject = (obj) => {
  if (!obj || typeof obj !== 'object') return '';
  return JSON.stringify(obj, null, 2);
};

export default {
  formatCurrency,
  formatCurrencyWithCode,
  formatNumber,
  formatDate,
  formatDateShort,
  formatDateTime,
  formatRelativeTime,
  formatPhoneNumber,
  formatCreditCardMasked,
  formatCreditCard,
  capitalize,
  capitalizeWords,
  truncateText,
  formatFileSize,
  formatPercentage,
  formatDiscount,
  formatOrderId,
  formatSKU,
  formatRating,
  formatAddress,
  formatFullName,
  formatInitials,
  slugify,
  formatQueryParams,
  parseQueryParams,
  formatDuration,
  formatList,
  stripHTML,
  formatBoolean,
  formatArray,
  formatObject
};