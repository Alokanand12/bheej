import { motion } from 'framer-motion';
import { useContext } from 'react';
import { Link, useNavigate, useRouteError } from 'react-router-dom';
import { useState } from 'react';
import { ShoppingCartPlus, Truck, Check, Shield, LogOut, Clipboard, Calendar } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { AddressContext } from '../../context/AddressContext';
import { NotificationContext } from '../../context/NotificationContext';
import AddressSelector from '../checkout/AddressSelector';
import AddAddressForm from '../checkout/AddAddressForm';
import CheckoutItems from '../checkout/CheckoutItems';
import OrderSummary from '../checkout/OrderSummary';
import PaymentMethod from '../checkout/PaymentMethod';
import './Checkout.css';

const Checkout = () => {
  const { items, setItems } = useContext(CartContext);
  const { addresses, getDefaultAddress, setDefaultAddress, deleteAddress } = useContext(AddressContext);
  const navigate = useNavigate();
  const { addNotification } = useContext(NotificationContext);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState(null);

  // Calculate totals from actual cart data
  const calculateTotals = () => {
    if (!items || items.length === 0) return {
      subtotal: 0,
      delivery: 50,
      discount: 0,
      total: 50,
      formattedSubtotal: '₹0',
      formattedTotal: '₹50',
    };

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = 50; // Fixed delivery charge
    const discount = 0; // Demo - no discount applied
    const total = subtotal + delivery - discount;

    return {
      subtotal,
      delivery,
      discount,
      total,
      formattedSubtotal: `₹${subtotal}`,
      formattedTotal: `₹${total}`,
    };
  };

  const { subtotal, total, formattedSubtotal, formattedTotal } = calculateTotals();

  const handlePlaceOrder = async () => {
    // Validate: must have items in cart
    if (!items || items.length === 0) {
      setError('Your cart is empty. Add items before checkout.');
      addNotification({
        title: 'Cart Empty',
        message: 'Please add products to your cart before checking out.',
        type: 'error',
      });
      return;
    }

    // Validate: must have delivery address
    const defaultAddr = getDefaultAddress();
    if (!defaultAddr) {
      setError('Please select or add a delivery address.');
      addNotification({
        title: 'No Address',
        message: 'Please select or add a delivery address before placing your order.',
        type: 'error',
      });
      return;
    }

    // Generate demo order ID
    const orderId = `ORD-${Date().getTime() % 10000
      .toString(36)
      .toUpperCase()
      .padStart(4, '0')}-${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0')}`;

    // Save order to localStorage via AddressContext pattern
    const orderData = {
      id: orderId,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        farmerName: item.farmerName,
        image: item.image,
      })),
      total,
      subtotal,
      delivery: 50,
      discount: 0,
      address: {
        name: defaultAddr.name,
        street: defaultAddr.street,
        city: defaultAddr.city,
        state: defaultAddr.state,
        pincode: defaultAddr.pincode,
        phone: defaultAddr.phone,
      },
      status: 'Delivered',
      createdAt: new Date().toISOString(),
      isDemo: true,
    };

    // Save order (we'll store in a simple orders array in localStorage)
    let savedOrders = [];
    try {
      const existing = localStorage.getItem('kisansetu_orders');
      if (existing) {
        savedOrders = JSON.parse(existing);
      }
    } catch (e) {
      console.warn('Failed to read existing orders:', e);
    }
    savedOrders.unshift(orderData);
    localStorage.setItem('kisansetu_orders', JSON.stringify(savedOrders));

    // Clear cart after order
    setItems([]);
    setOrderPlaced(true);

    addNotification({
      title: 'Order Placed!',
      message: `Order ${orderId} has been placed successfully.`,
      type: 'success',
    });

    // Navigate to order confirmation
    setTimeout(() => {
      navigate('/order-confirmation');
    }, 2000);
  };

  const handleDeleteAddress = (id) => {
    deleteAddress(id);
    addNotification({
      title: 'Address deleted',
      message: 'Address removed successfully',
      type: 'info',
    });
  };

  if (orderPlaced) {
    return (
      <motion.div
        className="checkout-page checkout-success"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <OrderConfirmation />
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        className="checkout-page error-state"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="error-container">
          <div className="error-icon">
            <AlertCircle size={64} />
          </div>
          <h2>Checkout Error</h2>
          <p>{error}</p>
          <button className="btn btn-primary" onClick={() => setError(null)}>
            OK
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="checkout-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="checkout-container">
        {/* Left: Address & Order Details */}
        <div className="checkout-left">
          {/* Saved Addresses */}
          <AddressSelector
            onAddressSelect={(address) => {
              // Address selected - no state to manage here, just update UI
            }}
            showAddAddress={false}
          />

          {/* Order Details Form */}
          <div className="order-details-card">
            <h3>Order Details</h3>

            {/* Address Selection */}
            <div className="address-selector">
              <h4>Delivery Address</h4>
              {addresses.length === 0 ? (
                <p className="no-address-text">
                  No saved addresses.{' '}
                  <Link to="/customer-dashboard/addresses" className="add-address-link">
                    Add Address
                  </Link>
                </p>
              ) : (
                <div className="address-list">
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`address-item ${address.isDefault ? 'default-address' : ''}`}
                      onClick={() => {}}
                    >
                      <span className="address-type-icon">
                        {address.type === 'home'
                          ? <User size={16} />
                          : address.type === 'work'
                          ? <Building size={16} />
                          : <MapPin size={16} />
                        }
                      </span>
                      <span className="address-name">{address.name}</span>
                      <span className="address-details">
                        {address.street}, {address.city} {address.pincode}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Customer Info */}
            <div className="customer-info">
              <div className="form-group">
                <label htmlFor="customer-name">Name</label>
                <input
                  type="text"
                  id="customer-name"
                  placeholder="Your full name"
                  readOnly
                  value="Customer"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="customer-phone">Phone</label>
                <input
                  type="tel"
                  id="customer-phone"
                  placeholder="Phone number"
                  readOnly
                  value="(91) 98765 43210"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Order Items Summary preview */}
          <div className="order-items-preview">
            <h3>Items ({items.length})</h3>
            {items.map((item, idx) => (
              <div key={item.id} className="preview-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="preview-item-image"
                />
                <div className="preview-item-info">
                  <span className="preview-item-name">{item.name}</span>
                  <span className="preview-item-qty">
                    ×{item.quantity}
                  </span>
                </div>
                <span className="preview-item-price">₹{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="checkout-right">
          <OrderSummary
            subtotal={subtotal}
            delivery={50}
            discount={0}
            total={total}
            formattedSubtotal={formattedSubtotal}
            formattedTotal={formattedTotal}
          />

          <PaymentMethod
            onPlaceOrder={handlePlaceOrder}
            hasItems={!!items && items.length > 0}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;