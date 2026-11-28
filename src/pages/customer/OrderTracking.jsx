import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Package,
  Truck,
  MapPin,
  CheckCircle,
  Clock,
  AlertCircle,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Eye,
  Copy,
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';

const trackingSteps = [
  {
    id: 'placed',
    title: 'Order Placed',
    description: 'Your order has been confirmed',
    icon: Package,
    time: '2025-01-15T10:30:00',
  },
  {
    id: 'confirmed',
    title: 'Order Confirmed',
    description: 'Farmer has accepted your order',
    icon: CheckCircle,
    time: '2025-01-15T11:15:00',
  },
  {
    id: 'packed',
    title: 'Packed & Ready',
    description: 'Items are packed and ready for pickup',
    icon: RotateCcw,
    time: '2025-01-16T08:00:00',
  },
  {
    id: 'shipped',
    title: 'Shipped',
    description: 'Order is on the way',
    icon: Truck,
    time: '2025-01-16T10:30:00',
  },
  {
    id: 'out-for-delivery',
    title: 'Out for Delivery',
    description: 'Delivery partner is nearby',
    icon: MapPin,
    time: '2025-01-17T08:00:00',
  },
  {
    id: 'delivered',
    title: 'Delivered',
    description: 'Order has been delivered',
    icon: CheckCircle,
    time: '2025-01-17T12:30:00',
  },
];

const mockTrackingOrders = [
  {
    id: 'ORD-1024',
    status: 'delivered',
    currentStep: 5,
    items: [
      { name: 'Organic Tomatoes', qty: '5 kg', price: 150 },
      { name: 'Fresh Spinach', qty: '2 kg', price: 80 },
    ],
    total: 310,
    farmer: 'Green Valley Farms',
    deliveryAddress: '123 Farm Lane, Pune, Maharashtra 411001',
    trackingNumber: 'TRK-789456123',
    estimatedDelivery: '2025-01-18',
  },
  {
    id: 'ORD-1023',
    status: 'shipped',
    currentStep: 3,
    items: [
      { name: 'Alphonso Mangoes', qty: '2 kg', price: 598 },
    ],
    total: 598,
    farmer: 'Ratnagiri Orchards',
    deliveryAddress: '123 Farm Lane, Pune, Maharashtra 411001',
    trackingNumber: 'TRK-789456124',
    estimatedDelivery: '2025-01-16',
  },
  {
    id: 'ORD-1022',
    status: 'processing',
    currentStep: 2,
    items: [
      { name: 'Organic Strawberries', qty: '500 g', price: 189 },
      { name: 'Baby Corn', qty: '1 kg', price: 120 },
    ],
    total: 309,
    farmer: 'Mahabaleshwar Berry Farm',
    deliveryAddress: '123 Farm Lane, Pune, Maharashtra 411001',
    trackingNumber: null,
    estimatedDelivery: '2025-01-15',
  },
];

const statusLabels = {
  placed: 'Order Placed',
  confirmed: 'Confirmed',
  packed: 'Packed',
  shipped: 'Shipped',
  'out-for-delivery': 'Out for Delivery',
  delivered: 'Delivered',
};

const statusIcons = {
  placed: Package,
  confirmed: CheckCircle,
  packed: RotateCcw,
  shipped: Truck,
  'out-for-delivery': MapPin,
  delivered: CheckCircle,
};

export default function OrderTracking() {
  const [selectedOrderId, setSelectedOrderId] = useState('ORD-1023');
  const { addNotification } = useNotifications();

  const selectedOrder = mockTrackingOrders.find(o => o.id === selectedOrderId);
  const currentStepIndex = selectedOrder ? trackingSteps.findIndex(s => s.id === selectedOrder.status) : 0;

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const copyTrackingNumber = () => {
    if (selectedOrder?.trackingNumber) {
      navigator.clipboard.writeText(selectedOrder.trackingNumber);
      addNotification({
        title: 'Copied!',
        message: `Tracking number ${selectedOrder.trackingNumber} copied to clipboard`,
        type: 'info',
      });
    }
  };

  return (
    <div className="customer-tracking">
      <div className="section-header">
        <div>
          <h2 className="section-title">Track Orders</h2>
          <p className="section-subtitle">Real-time delivery updates for your orders</p>
        </div>
      </div>

      {/* Order Selector */}
      <motion.div
        className="order-selector"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <label htmlFor="order-select" className="selector-label">
          Select Order to Track
        </label>
        <select
          id="order-select"
          value={selectedOrderId}
          onChange={(e) => setSelectedOrderId(e.target.value)}
          className="order-select"
        >
          {mockTrackingOrders.map(order => (
            <option key={order.id} value={order.id}>
              {order.id} - {statusLabels[order.status]} - ₹{order.total}
            </option>
          ))}
        </select>
      </motion.div>

      {selectedOrder && (
        <motion.div
          className="tracking-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Timeline */}
          <motion.div className="tracking-timeline">
            <h3 className="timeline-title">Delivery Timeline</h3>
            <div className="tracking-steps">
              {trackingSteps.map((step, index) => {
                const isCompleted = index < currentStepIndex;
                const isCurrent = index === currentStepIndex;
                const stepTime = selectedOrder.items[0] ? '2025-01-15T10:30:00' : null; // Mock time
                const StepIcon = statusIcons[step.id];

                return (
                  <motion.div
                    key={step.id}
                    className={`tracking-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'active' : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <div
                      className={`step-icon ${isCompleted || isCurrent ? 'active' : ''}`}
                    >
                      <StepIcon size={20} />
                    </div>
                    <div className="step-content">
                      <div className="step-title">{step.title}</div>
                      <div className="step-time">
                        {isCompleted && (
                          <>
                            Completed • {formatTime(step.time)}
                          </>
                        )}
                        {isCurrent && (
                          <>
                            Current Status • {isCurrent && index > 0 ? formatTime(step.time) : 'In progress'}
                          </>
                        )}
                        {!isCompleted && !isCurrent && 'Pending'}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Order Details */}
          <motion.div className="tracking-details">
            <h3>Order Details</h3>
            <div className="detail-row">
              <span className="detail-label">Order ID</span>
              <span className="detail-value">{selectedOrder.id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Status</span>
              <span className="detail-value">
                <span className={`status-badge status-${selectedOrder.status}`}>
                  {(() => {
                    const Icon = statusIcons[selectedOrder.status];
                    return <Icon size={12} />;
                  })()}
                  {statusLabels[selectedOrder.status]}
                </span>
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Farmer</span>
              <span className="detail-value">{selectedOrder.farmer}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Items</span>
              <span className="detail-value">{selectedOrder.items.length} product(s)</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Total Amount</span>
              <span className="detail-value">₹{selectedOrder.total}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Est. Delivery</span>
              <span className="detail-value">{formatDate(selectedOrder.estimatedDelivery)}</span>
            </div>
            {selectedOrder.trackingNumber && (
              <div className="detail-row">
                <span className="detail-label">Tracking #</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="detail-value" style={{ textAlign: 'left', fontFamily: 'monospace' }}>
                    {selectedOrder.trackingNumber}
                  </span>
                  <button
                    onClick={copyTrackingNumber}
                    className="btn-icon"
                    style={{ padding: '4px 8px', fontSize: '12px' }}
                    aria-label="Copy tracking number"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              </div>
            )}
            <div className="detail-row">
              <span className="detail-label">Delivery To</span>
              <span className="detail-value" style={{ textAlign: 'left', maxWidth: '100%' }}>
                {selectedOrder.deliveryAddress}
              </span>
            </div>

            <div className="demo-notice">
              <AlertCircle size={14} />
              <span>Demo data - Connect to real tracking API for live updates</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}