// frontend/src/pages/Checkout.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersAPI, usersAPI } from '../services/api';
import { formatCurrency } from '../utils/helpers';
import Loader from '../components/Loader';
import '../styles/Checkout.css';

const Checkout = () => {
  const { cart, clearCart, loading: cartLoading } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [formData, setFormData] = useState({
    // Shipping Address
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    // Payment
    paymentMethod: 'credit_card',
  });

  const [newAddress, setNewAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  });

  React.useEffect(() => {
    if (!cart || cart.items.length === 0) {
      navigate('/cart');
    }
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const response = await usersAPI.getProfile();
      setAddresses(response.data.user.addresses || []);
      
      // Set default address if exists
      const defaultAddr = response.data.user.addresses?.find(a => a.isDefault);
      if (defaultAddr) {
        setFormData({
          ...formData,
          street: defaultAddr.street,
          city: defaultAddr.city,
          state: defaultAddr.state,
          zipCode: defaultAddr.zipCode,
          country: defaultAddr.country,
        });
      }
    } catch (error) {
      console.error('Failed to fetch addresses:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddressChange = (e) => {
    setNewAddress({
      ...newAddress,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectAddress = (address) => {
    setFormData({
      ...formData,
      street: address.street,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      country: address.country,
    });
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    try {
      await usersAPI.addAddress(newAddress);
      await fetchAddresses();
      setShowAddressForm(false);
      setNewAddress({
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States',
      });
    } catch (error) {
      alert('Failed to save address');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.street || !formData.city || !formData.state || !formData.zipCode) {
      alert('Please fill in all shipping address fields');
      return;
    }

    try {
      setLoading(true);
      const orderData = {
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
        paymentMethod: formData.paymentMethod,
      };

      const response = await ordersAPI.create(orderData);
      await clearCart();
      alert('Order placed successfully!');
      navigate(`/orders/${response.data.order._id}`);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartLoading || loading) return <Loader />;
  if (!cart || cart.items.length === 0) return null;

  const subtotal = cart.total;
  const tax = subtotal * 0.1;
  const shipping = subtotal > 50 ? 0 : 5;
  const total = subtotal + tax + shipping;

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="checkout-layout">
            {/* Left Column - Forms */}
            <div className="checkout-main">
              {/* Shipping Address */}
              <section className="checkout-section">
                <div className="section-header">
                  <h2>Shipping Address</h2>
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(!showAddressForm)}
                    className="btn-link"
                  >
                    {showAddressForm ? 'Cancel' : '+ Add New Address'}
                  </button>
                </div>

                {/* Saved Addresses */}
                {addresses.length > 0 && !showAddressForm && (
                  <div className="saved-addresses">
                    {addresses.map((address, index) => (
                      <div
                        key={index}
                        className={`address-card ${
                          formData.street === address.street ? 'selected' : ''
                        }`}
                        onClick={() => handleSelectAddress(address)}
                      >
                        <p><strong>{address.street}</strong></p>
                        <p>{address.city}, {address.state} {address.zipCode}</p>
                        <p>{address.country}</p>
                        {address.isDefault && <span className="default-badge">Default</span>}
                      </div>
                    ))}
                  </div>
                )}

                {/* New Address Form */}
                {showAddressForm && (
                  <div className="address-form">
                    <div className="form-group">
                      <label>Street Address *</label>
                      <input
                        type="text"
                        name="street"
                        value={newAddress.street}
                        onChange={handleAddressChange}
                        required
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>City *</label>
                        <input
                          type="text"
                          name="city"
                          value={newAddress.city}
                          onChange={handleAddressChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>State *</label>
                        <input
                          type="text"
                          name="state"
                          value={newAddress.state}
                          onChange={handleAddressChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>ZIP Code *</label>
                        <input
                          type="text"
                          name="zipCode"
                          value={newAddress.zipCode}
                          onChange={handleAddressChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Country *</label>
                        <input
                          type="text"
                          name="country"
                          value={newAddress.country}
                          onChange={handleAddressChange}
                          required
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSaveAddress}
                      className="btn btn-primary"
                    >
                      Save Address
                    </button>
                  </div>
                )}

                {/* Manual Entry */}
                {!showAddressForm && (
                  <div className="address-form">
                    <div className="form-group">
                      <label>Street Address *</label>
                      <input
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>City *</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>State *</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>ZIP Code *</label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Country *</label>
                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Payment Method */}
              <section className="checkout-section">
                <h2>Payment Method</h2>
                <div className="payment-methods">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit_card"
                      checked={formData.paymentMethod === 'credit_card'}
                      onChange={handleChange}
                    />
                    <span>💳 Credit Card</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="debit_card"
                      checked={formData.paymentMethod === 'debit_card'}
                      onChange={handleChange}
                    />
                    <span>💳 Debit Card</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={handleChange}
                    />
                    <span>🅿️ PayPal</span>
                    </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash_on_delivery"
                      checked={formData.paymentMethod === 'cash_on_delivery'}
                      onChange={handleChange}
                    />
                    <span>💵 Cash on Delivery</span>
                  </label>
                </div>
              </section>
            </div>

            {/* Right Column - Order Summary */}
            <div className="checkout-sidebar">
              <div className="order-summary">
                <h3>Order Summary</h3>
                
                {/* Cart Items */}
                <div className="summary-items">
                  {cart.items.map((item) => (
                    <div key={item._id} className="summary-item">
                      <img src={item.product.images[0]} alt={item.product.name} />
                      <div className="item-details">
                        <p className="item-name">{item.product.name}</p>
                        <p className="item-quantity">Qty: {item.quantity}</p>
                      </div>
                      <p className="item-price">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Pricing */}
                <div className="summary-pricing">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (10%)</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
                  </div>
                  {cart.promoCode && (
                    <div className="summary-row discount">
                      <span>Discount ({cart.promoCode.code})</span>
                      <span>-{cart.promoCode.discount}%</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>

                <p className="checkout-note">
                  By placing your order, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;