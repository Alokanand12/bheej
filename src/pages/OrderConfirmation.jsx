import { motion } from 'framer-motion';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Truck, CheckCircle, Home, Package, Clock, Mail, User, MapPin } from 'lucide-react';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const location = useLocation();
  const order = location.state?.order;
  const navigate = useNavigate();
  const [visited, setVisited] = useState(false);

  // If no order in state, try to get from localStorage
  const savedOrder = order || {
    id: localStorage.getItem('kisansetu_last_order_id') || 'ORD-2024-001',
    items: [
      { id: '1', name: 'Organic Tomatoes', price: 45, quantity: 2, farmerName: 'Rajesh Farmer', image: '/placeholder-tomato.jpg' },
      { id: '2', name: 'Fresh Basil', price: 80, quantity: 1, farmerName: 'Sunita Herbs', image: '/placeholder-basil.jpg' },
    ],
    total: 170,
    subtotal: 170,
    delivery: 50,
    discount: 0,
    status: 'Delivered',
    createdAt: new Date().toISOString(),
    isDemo: true,
    address: {
      name: 'John Doe',
      street: '123 Main Street',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      phone: '(91) 98765 43210',
    },
  };

  const handleContinueShopping = () => {
    setVisited(true);
    setTimeout(() => {
      navigate('/marketplace');
    }, 1500);
  };

  const handleNewOrder = () => {
    setVisited(true);
    setTimeout(() => {
      navigate('/checkout');
    }, 1500);
  };

  return (
    <motion.div
      className="order-confirmation-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="confirmation-container">
        <motion.div
          className="confirmation-checkmark"
          initial={{ scale: 0, rotation: -45 }}
          animate={{ scale: 1, rotation: 0 }}
          transition={{ type: 'spring', duration: 0.6, delay: 0.2 }}
        >
          <CheckCircle size={80} color="var(--color-primary)" />
        </motion.div>

        <div className="confirmation-details">
          <h2>Order Placed Successfully!</h2>
          <p className="order-id">Order ID: {savedOrder.id}</p>

          <div className="order-summary-mobile">
            <h3>Items Ordered</h3>
            {savedOrder.items.map((item) => (
              <div key={item.id} className="conf-item">
                <span className="conf-item-name">{item.name}</span>
                <span className="conf-item-qty">×{item.quantity}</span>
                <span className="conf-item-price">₹{item.price}</span>
              </div>
            ))}
          </div>

          <div className="order-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>₹{savedOrder.subtotal}</span>
            </div>
            <div className="total-row">
              <span>Delivery Charges</span>
              <span>₹{savedOrder.delivery}</span>
            </div>
            {savedOrder.discount > 0 && (
              <div className="total-row">
                <span>Discount</span>
                <span>-₹{savedOrder.discount}</span>
              </div>
            )}
            <div className="total-row final">
              <span>Total Paid</span>
              <span>₹{savedOrder.total}</span>
            </div>
          </div>

          <p className="order-status">
            <span className="status-badge status-{savedOrder.status.toLowerCase()}">
              {savedOrder.status}
            </span>
          </p>

          <address className="order-address">
            <h4>Delivery Address</h4>
            <p>
              {savedOrder.address.name}<br />
              {savedOrder.address.street}<br />
              {savedOrder.address.city}, {savedOrder.address.state} - {savedOrder.address.pincode}<br />
              Phone: {savedOrder.address.phone}
            </p>
          </address>

          <div className="confirmation-meta">
            <span>
              <Clock size={16} /> Order Placed {new Date(savedOrder.createdAt).toLocaleDateString()}
            </span>
            <span>
              <Truck size={16} /> Estimated Delivery: 3-5 business days
            </span>
          </div>
        </div>

        <div className="confirmation-actions">
          <button
            className="btn btn-primary"
            onClick={handleContinueShopping}
            aria-label="Continue shopping"
          >
            <Home size={14} /> Continue Shopping
          </button>
          <button
            className="btn btn-secondary"
            onClick={handleNewOrder}
            aria-label="Place another order"
          >
            <Package size={14} /> New Order
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default OrderConfirmation;