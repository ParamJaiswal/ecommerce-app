// frontend/src/pages/OrderDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ordersAPI } from '../services/api';
import { formatCurrency, formatDate, getOrderStatusColor } from '../utils/helpers';
import Loader from '../components/Loader';
import '../styles/OrderDetail.css';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getById(id);
      setOrder(response.data.order);
    } catch (error) {
      console.error('Failed to fetch order details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!order) return <div className="container">Order not found</div>;

  const statusSteps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
  const currentStepIndex = statusSteps.indexOf(order.orderStatus);

  return (
    <div className="order-detail-page">
      <div className="container">
        <Link to="/orders" className="back-link">← Back to Orders</Link>

        <div className="order-detail-header">
          <div>
            <h1>Order #{order.orderNumber}</h1>
            <p className="order-date">Placed on {formatDate(order.createdAt)}</p>
          </div>
          <span
            className="status-badge"
            style={{ backgroundColor: getOrderStatusColor(order.orderStatus) }}
          >
            {order.orderStatus.toUpperCase()}
          </span>
        </div>

        {/* Order Progress */}
        {order.orderStatus !== 'cancelled' && (
          <div className="order-progress">
            <div className="progress-steps">
              {statusSteps.map((step, index) => (
                <div
                  key={step}
                  className={`progress-step ${
                    index <= currentStepIndex ? 'completed' : ''
                  }`}
                >
                  <div className="step-circle">
                    {index < currentStepIndex ? '✓' : index + 1}
                  </div>
                  <p className="step-label">{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="order-detail-layout">
          {/* Left Column */}
          <div className="order-detail-main">
            {/* Order Items */}
            <section className="detail-section">
              <h2>Order Items</h2>
              <div className="order-items-list">
                {order.items.map((item) => (
                  <div key={item._id} className="order-item-detail">
                    <img src={item.image} alt={item.name} />
                    <div className="item-info">
                      <Link to={`/products/${item.product}`} className="item-name">
                        {item.name}
                      </Link>
                      <p className="item-quantity">Quantity: {item.quantity}</p>
                      <p className="item-price">{formatCurrency(item.price)}</p>
                    </div>
                    <div className="item-total">
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Shipping Address */}
            <section className="detail-section">
              <h2>Shipping Address</h2>
              <div className="address-info">
                <p>{order.shippingAddress.street}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                  {order.shippingAddress.zipCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </section>

            {/* Tracking Info */}
            {order.trackingNumber && (
              <section className="detail-section">
                <h2>Tracking Information</h2>
                <div className="tracking-info">
                  <p><strong>Tracking Number:</strong> {order.trackingNumber}</p>
                  {order.estimatedDelivery && (
                    <p>
                      <strong>Estimated Delivery:</strong>{' '}
                      {formatDate(order.estimatedDelivery)}
                    </p>
                  )}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Summary */}
          <div className="order-detail-sidebar">
            <div className="order-summary-box">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              
              <div className="summary-row">
                <span>Tax</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping</span>
                <span>
                  {order.shippingCost === 0 ? 'FREE' : formatCurrency(order.shippingCost)}
                </span>
              </div>
              
              {order.discount > 0 && (
                <div className="summary-row discount">
                  <span>Discount</span>
                  <span>-{formatCurrency(order.discount)}</span>
                </div>
              )}
              
              <div className="summary-row total">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>

              <div className="payment-info">
                <p><strong>Payment Method:</strong></p>
                <p className="payment-method">
                  {order.paymentMethod.replace('_', ' ').toUpperCase()}
                </p>
                <p className={`payment-status ${order.paymentStatus}`}>
                  Payment: {order.paymentStatus.toUpperCase()}
                </p>
              </div>

              {order.deliveredAt && (
                <div className="delivery-info">
                  <p><strong>Delivered on:</strong></p>
                  <p>{formatDate(order.deliveredAt)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;