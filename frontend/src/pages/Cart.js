// frontend/src/pages/Cart.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/helpers';
import Loader from '../components/Loader';
import '../styles/Cart.css';

const Cart = () => {
  const { cart, loading, updateCartItem, removeFromCart, clearCart, applyPromoCode } = useCart();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');
  const [promoMessage, setPromoMessage] = useState('');

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateCartItem(itemId, newQuantity);
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm('Remove this item from cart?')) {
      await removeFromCart(itemId);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Clear all items from cart?')) {
      await clearCart();
    }
  };

  const handleApplyPromo = async (e) => {
    e.preventDefault();
    const result = await applyPromoCode(promoCode);
    setPromoMessage(result.message);
    if (result.success) {
      setPromoCode('');
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) return <Loader />;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to get started!</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <button onClick={handleClearCart} className="btn-link">
            Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item._id} className="cart-item">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <Link to={`/products/${item.product._id}`} className="cart-item-name">
                    {item.product.name}
                  </Link>
                  <p className="cart-item-price">{formatCurrency(item.price)}</p>
                  {item.product.stock < 10 && item.product.stock > 0 && (
                    <p className="cart-item-stock">Only {item.product.stock} left!</p>
                  )}
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button
                      onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item._id, parseInt(e.target.value) || 1)}
                      min="1"
                      max={item.product.stock}
                    />
                    <button
                      onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                      className="qty-btn"
                      disabled={item.quantity >= item.product.stock}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-total">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                  <button
                    onClick={() => handleRemoveItem(item._id)}
                    className="btn-remove"
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatCurrency(cart.total)}</span>
            </div>

            {cart.promoCode && (
              <div className="summary-row discount">
                <span>Promo ({cart.promoCode.code})</span>
                <span>-{cart.promoCode.discount}%</span>
              </div>
            )}

            <div className="summary-row total">
              <span>Total</span>
              <span>{formatCurrency(cart.total)}</span>
            </div>

            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="promo-form">
              <input
                type="text"
                placeholder="Promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="promo-input"
              />
              <button type="submit" className="btn btn-outline">
                Apply
              </button>
            </form>
            {promoMessage && (
              <p className={`promo-message ${promoMessage.includes('Invalid') ? 'error' : 'success'}`}>
                {promoMessage}
              </p>
            )}

            <button onClick={handleCheckout} className="btn btn-primary btn-large">
              Proceed to Checkout
            </button>

            <Link to="/products" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;