// frontend/src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, calculateDiscount } from '../utils/helpers';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    const result = await addToCart(product._id);
    if (result.success) {
      alert(result.message);
    }
  };

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to wishlist');
      return;
    }
    
    if (isInWishlist(product._id)) {
      await removeFromWishlist(product._id);
    } else {
      await addToWishlist(product._id);
    }
  };

  const discount = calculateDiscount(product.price, product.discountPrice);

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-link">
        <div className="product-image-container">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="product-image"
          />
          {discount > 0 && (
            <span className="discount-badge">-{discount}%</span>
          )}
          {product.stock === 0 && (
            <span className="out-of-stock-badge">Out of Stock</span>
          )}
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          
          <div className="product-rating">
            <span className="stars">
              {'⭐'.repeat(Math.round(product.ratings.average))}
            </span>
            <span className="rating-count">({product.ratings.count})</span>
          </div>

          <div className="product-price">
            {product.discountPrice ? (
              <>
                <span className="price-current">
                  {formatCurrency(product.discountPrice)}
                </span>
                <span className="price-original">
                  {formatCurrency(product.price)}
                </span>
              </>
            ) : (
              <span className="price-current">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          {product.brand && (
            <p className="product-brand">{product.brand}</p>
          )}
        </div>
      </Link>

      <div className="product-actions">
        <button
          onClick={handleAddToCart}
          className="btn btn-primary"
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
        <button
          onClick={handleWishlistToggle}
          className={`btn-wishlist ${isInWishlist(product._id) ? 'active' : ''}`}
          title={isInWishlist(product._id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isInWishlist(product._id) ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;