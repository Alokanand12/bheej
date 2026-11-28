import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Eye,
  Truck,
  Package,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
} from 'lucide-react';

const mockOrders = [
  {
    id: 'ORD-1024',
    date: '2025-01-15',
    status: 'delivered',
    items: [
      { name: 'Organic Tomatoes', qty: '5 kg', price: 150, image: '🍅', farmer: 'Green Valley Farms' },
      { name: 'Fresh Spinach', qty: '2 kg', price: 80, image: '🥬', farmer: 'Green Valley Farms' },
    ],
    total: 310,
    farmer: 'Green Valley Farms',
    deliveryDate: '2025-01-18',
  },
  {
    id: 'ORD-1023',
    date: '2025-01-12',
    status: 'shipped',
    items: [
      { name: 'Alphonso Mangoes', qty: '2 kg', price: 598, image: '🥭', farmer: 'Ratnagiri Orchards' },
    ],
    total: 598,
    farmer: 'Ratnagiri Orchards',
    deliveryDate: '2025-01-16',
    trackingNumber: 'TRK-789456123',
  },
  {
    id: 'ORD-1022',
    date: '2025-01-10',
    status: 'processing',
    items: [
      { name: 'Organic Strawberries', qty: '500 g', price: 189, image: '🍓', farmer: 'Mahabaleshwar Berry Farm' },
      { name: 'Baby Corn', qty: '1 kg', price: 120, image: '🌽', farmer: 'Mahabaleshwar Berry Farm' },
    ],
    total: 309,
    farmer: 'Mahabaleshwar Berry Farm',
    deliveryDate: '2025-01-15',
  },
  {
    id: 'ORD-1021',
    date: '2025-01-08',
    status: 'delivered',
    items: [
      { name: 'Fresh Coriander', qty: '5 bunches', price: 75, image: '🌿', farmer: 'Herb Garden Co.' },
    ],
    total: 75,
    farmer: 'Herb Garden Co.',
    deliveryDate: '2025-01-10',
  },
  {
    id: 'ORD-1020',
    date: '2025-01-05',
    status: 'cancelled',
    items: [
      { name: 'Organic Potatoes', qty: '10 kg', price: 200, image: '🥔', farmer: 'Root Vegetables Ltd' },
    ],
    total: 200,
    farmer: 'Root Vegetables Ltd',
    deliveryDate: null,
    cancelReason: 'Out of stock',
  },
];

const statusConfig = {
  delivered: { label: 'Delivered', icon: CheckCircle, class: 'status-delivered' },
  shipped: { label: 'Shipped', icon: Truck, class: 'status-shipped' },
  processing: { label: 'Processing', icon: Package, class: 'status-processing' },
  pending: { label: 'Pending', icon: Clock, class: 'status-pending' },
  cancelled: { label: 'Cancelled', icon: XCircle, class: 'status-cancelled' },
};

export default function CustomerOrders() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusConfig = (status) => statusConfig[status] || statusConfig.pending;

  return (
    <div className="customer-orders">
      <div className="section-header">
        <div>
          <h2 className="section-title">My Orders</h2>
          <p className="section-subtitle">Track and manage your order history</p>
        </div>
      </div>

      {/* Search and Filter */}
      <motion.div
        className="orders-toolbar"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search orders by ID or product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="delivered">Delivered</option>
            <option value="shipped">Shipped</option>
            <option value="processing">Processing</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </motion.div>

      {/* Orders Table */}
      <motion.div
        className="orders-table-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {filteredOrders.length > 0 ? (
          <>
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Products</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Delivery</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={expandedOrder === order.id ? 'expanded' : ''}
                  >
                    <td>
                      <span className="order-id">{order.id}</span>
                    </td>
                    <td>{formatDate(order.date)}</td>
                    <td>
                      <div className="order-products-preview">
                        {order.items.slice(0, 2).map((item, idx) => (
                          <span key={idx} className="product-preview">
                            {item.image} {item.name} × {item.qty}
                          </span>
                        ))}
                        {order.items.length > 2 && (
                          <span className="more-products">
                            +{order.items.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="order-amount">₹{order.total}</td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                    <td>
                      {order.deliveryDate ? formatDate(order.deliveryDate) : '-'}
                    </td>
                    <td>
                      <button
                        className="btn-view"
                        onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                      >
                        <Eye size={16} />
                        {expandedOrder === order.id ? 'Hide' : 'View'}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {/* Expanded Order Details */}
            {filteredOrders.map((order) => (
              expandedOrder === order.id && (
                <motion.tr
                  key={`detail-${order.id}`}
                  className="order-detail-row"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <td colSpan={7}>
                    <div className="order-detail">
                      <div className="detail-header">
                        <h4>Order Details: {order.id}</h4>
                        <div className="detail-meta">
                          <span>Placed on {formatDate(order.date)}</span>
                          <span>Farmer: {order.farmer}</span>
                          {order.trackingNumber && (
                            <span>Tracking: {order.trackingNumber}</span>
                          )}
                          {order.cancelReason && (
                            <span className="cancel-reason">Cancelled: {order.cancelReason}</span>
                          )}
                        </div>
                      </div>
                      <div className="detail-items">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="detail-item">
                            <span className="item-image">{item.image}</span>
                            <div className="item-info">
                              <span className="item-name">{item.name}</span>
                              <span className="item-farmer">{order.farmer}</span>
                            </div>
                            <span className="item-qty">Qty: {item.qty}</span>
                            <span className="item-price">₹{item.price}</span>
                          </div>
                        ))}
                        <div className="detail-total">
                          <span>Total</span>
                          <span>₹{order.total}</span>
                        </div>
                      </div>
                      <div className="detail-actions">
                        {order.status === 'delivered' && (
                          <button className="btn-secondary">
                            <Package size={16} /> Reorder
                          </button>
                        )}
                        {order.status === 'shipped' && (
                          <button className="btn-primary">
                            <Truck size={16} /> Track Shipment
                          </button>
                        )}
                        <button className="btn-secondary">
                          <Eye size={16} /> View Invoice
                        </button>
                      </div>
                    </div>
                  </td>
                </motion.tr>
              )
            ))}
          </>
        ) : (
          <div className="empty-state">
            <Package size={64} className="empty-state-icon" />
            <h3 className="empty-state-title">No orders found</h3>
            <p className="empty-state-text">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'You haven\'t placed any orders yet. Start shopping to see your orders here!'}
            </p>
            <a href="/marketplace" className="btn-primary">
              <Package size={16} /> Browse Marketplace
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function StatusBadge({ status }) {
  const config = getStatusConfig(status);
  const Icon = config.icon;
  return (
    <span className={`status-badge ${config.class}`}>
      <Icon size={12} />
      {config.label}
    </span>
  );
}