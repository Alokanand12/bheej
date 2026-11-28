import { motion } from 'framer-motion';
import {
  ShoppingBag,
  Truck,
  Heart,
  Star,
  CreditCard,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useNotifications } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

const stats = [
  {
    label: 'Total Orders',
    value: '12',
    change: '+3 this month',
    icon: ShoppingBag,
    iconClass: 'primary',
    trend: 'up',
  },
  {
    label: 'Active Deliveries',
    value: '3',
    change: '2 arriving today',
    icon: Truck,
    iconClass: 'accent',
    trend: 'up',
  },
  {
    label: 'Wishlist Items',
    value: '8',
    change: '5 on sale',
    icon: Heart,
    iconClass: 'success',
    trend: 'up',
  },
  {
    label: 'Loyalty Points',
    value: '2,450',
    change: '500 expiring soon',
    icon: Star,
    iconClass: 'warning',
    trend: 'down',
  },
];

const recentActivity = [
  {
    id: 1,
    type: 'order',
    title: 'Order #ORD-1024 placed',
    description: 'Fresh Organic Tomatoes - 5kg',
    time: '2 hours ago',
    icon: ShoppingBag,
    color: 'primary',
  },
  {
    id: 2,
    type: 'delivery',
    title: 'Order #ORD-1021 delivered',
    description: 'Alphonso Mangoes - 2kg',
    time: '5 hours ago',
    icon: Truck,
    color: 'success',
  },
  {
    id: 3,
    type: 'wishlist',
    title: 'Added to wishlist',
    description: 'Organic Strawberries - 500g',
    time: 'Yesterday',
    icon: Heart,
    color: 'error',
  },
  {
    id: 4,
    type: 'review',
    title: 'Review submitted',
    description: 'Fresh Spinach - 1kg',
    time: '2 days ago',
    icon: Star,
    color: 'accent',
  },
];

const quickActions = [
  { label: 'Browse Marketplace', icon: ShoppingBag, path: '/marketplace' },
  { label: 'Track Orders', icon: Truck, path: '/customer-dashboard/track' },
  { label: 'View Cart', icon: CreditCard, path: '/customer-dashboard/cart' },
  { label: 'My Wishlist', icon: Heart, path: '/customer-dashboard/wishlist' },
];

export default function CustomerOverview() {
  const { itemCount } = useCart();
  const { totalItems } = useWishlist();
  const { unreadCount } = useNotifications();
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="customer-overview">
      {/* Welcome Header */}
      <motion.div
        className="welcome-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="welcome-content">
          <h2 className="welcome-greeting">
            {getGreeting()}, {user?.name?.split(' ')[0] || 'Customer'}! 👋
          </h2>
          <p className="welcome-subtitle">
            Here's what's happening with your orders and favorites today.
          </p>
        </div>
        <div className="welcome-stats">
          <div className="welcome-stat">
            <span className="welcome-stat-value">{itemCount}</span>
            <span className="welcome-stat-label">Cart Items</span>
          </div>
          <div className="welcome-stat">
            <span className="welcome-stat-value">{totalItems}</span>
            <span className="welcome-stat-label">Wishlist</span>
          </div>
          <div className="welcome-stat">
            <span className="welcome-stat-value">{unreadCount}</span>
            <span className="welcome-stat-label">Notifications</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="stats-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 + index * 0.05 }}
            whileHover={{ y: -4 }}
          >
            <div className={`stat-icon ${stat.iconClass}`}>
              <stat.icon size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-change">
                <span
                  className={`trend-icon ${stat.trend}`}
                >
                  {stat.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                </span>
                <span>{stat.change}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="overview-grid">
        {/* Recent Activity */}
        <motion.section
          className="dashboard-section activity-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="section-header">
            <div>
              <h3 className="section-title">Recent Activity</h3>
              <p className="section-subtitle">Your latest orders and interactions</p>
            </div>
          </div>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <motion.div
                key={activity.id}
                className="activity-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={`activity-icon ${activity.color}`}
                >
                  <activity.icon size={18} />
                </div>
                <div className="activity-content">
                  <h4 className="activity-title">{activity.title}</h4>
                  <p className="activity-description">{activity.description}</p>
                </div>
                <span className="activity-time">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Quick Actions */}
        <motion.aside
          className="dashboard-section quick-actions-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <div className="section-header">
            <div>
              <h3 className="section-title">Quick Actions</h3>
              <p className="section-subtitle">Jump to frequently used features</p>
            </div>
          </div>
          <div className="quick-actions-grid">
            {quickActions.map((action) => (
              <a
                key={action.label}
                href={action.path}
                className="quick-action-card"
              >
                <div className="quick-action-icon">
                  <action.icon size={24} />
                </div>
                <span className="quick-action-label">{action.label}</span>
              </a>
            ))}
          </div>
        </motion.aside>
      </div>

      {/* Seasonal Highlights */}
      <motion.section
        className="dashboard-section seasonal-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <div className="section-header">
          <div>
            <h3 className="section-title">Seasonal Highlights</h3>
            <p className="section-subtitle">Fresh picks for this season</p>
          </div>
          <a href="/marketplace?category=seasonal" className="btn-view">
            View All
          </a>
        </div>
        <div className="seasonal-grid">
          <div className="seasonal-card featured">
            <div className="seasonal-content">
              <span className="seasonal-badge">🌟 Best Seller</span>
              <h4>Alphonso Mangoes</h4>
              <p>Sweet, juicy mangoes from Ratnagiri</p>
              <div className="seasonal-price">
                <span className="current-price">₹299</span>
                <span className="original-price">₹399</span>
              </div>
              <a href="/marketplace?product=alphonso-mangoes" className="btn-primary">
                Shop Now
              </a>
            </div>
            <div className="seasonal-image">
              🥭
            </div>
          </div>
          <div className="seasonal-card">
            <div className="seasonal-content">
              <span className="seasonal-badge">🍓 New Arrival</span>
              <h4>Organic Strawberries</h4>
              <p>Fresh from Mahabaleshwar farms</p>
              <div className="seasonal-price">
                <span className="current-price">₹189</span>
              </div>
              <a href="/marketplace?product=strawberries" className="btn-primary">
                Shop Now
              </a>
            </div>
            <div className="seasonal-image">
              🍓
            </div>
          </div>
          <div className="seasonal-card">
            <div className="seasonal-content">
              <span className="seasonal-badge">🥬 Fresh Greens</span>
              <h4>Baby Spinach</h4>
              <p>Hydroponically grown, pesticide-free</p>
              <div className="seasonal-price">
                <span className="current-price">₹69</span>
              </div>
              <a href="/marketplace?product=spinach" className="btn-primary">
                Shop Now
              </a>
            </div>
            <div className="seasonal-image">
              🥬
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}