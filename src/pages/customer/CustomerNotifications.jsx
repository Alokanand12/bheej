import { motion, AnimatePresence } from 'framer-motion';
import { useContext } from 'react';
import {
  Bell,
  Check,
  Trash2,
  Mail,
  Package,
  AlertCircle,
  Info,
  Clock,
  CheckCircle,
  X,
  Filter,
  ChevronDown,
} from 'lucide-react';
import { NotificationContext } from '../../context/NotificationContext';

const filterOptions = [
  { value: 'all', label: 'All', icon: Bell },
  { value: 'unread', label: 'Unread', icon: Bell },
  { value: 'order', label: 'Orders', icon: Package },
  { value: 'promo', label: 'Promotions', icon: AlertCircle },
  { value: 'system', label: 'System', icon: Info },
];

const typeIcons = {
  order: Package,
  promo: AlertCircle,
  system: Info,
  info: Info,
};

const typeColors = {
  order: 'var(--color-primary)',
  promo: 'var(--color-accent)',
  system: 'var(--color-info)',
  info: 'var(--color-info)',
};

export default function CustomerNotifications() {
  const { notifications, markAsRead, markAllAsRead, deleteNotification, unreadCount, clearAll } = useContext(NotificationContext);
  const [filter, setFilter] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !n.read;
    return n.type === filter;
  });

  const handleMarkAllRead = () => {
    if (unreadCount > 0) {
      markAllAsRead();
    }
  };

  const handleDeleteAllRead = () => {
    const readNotifications = notifications.filter(n => n.read);
    if (readNotifications.length > 0) {
      if (window.confirm(`Delete ${readNotifications.length} read notification${readNotifications.length !== 1 ? 's' : ''}?`)) {
        readNotifications.forEach(n => deleteNotification(n.id));
      }
    }
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getTypeIcon = (type) => {
    const Icon = typeIcons[type] || Info;
    return <Icon size={18} style={{ color: typeColors[type] }} />;
  };

  const getTypeLabel = (type) => {
    const labels = { order: 'Order', promo: 'Promotion', system: 'System', info: 'Info' };
    return labels[type] || 'Notification';
  };

  return (
    <div className="customer-notifications">
      <div className="section-header">
        <div>
          <h2 className="section-title">Notifications</h2>
          <p className="section-subtitle">Stay updated with your orders and offers</p>
        </div>
        <div className="section-actions">
          <div className="filter-dropdown">
            <button
              className="btn-secondary"
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              aria-haspopup="listbox"
              aria-expanded={showFilterDropdown}
            >
              <Filter size={16} />
              <span>{filterOptions.find(f => f.value === filter)?.label || 'All'}</span>
              <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {showFilterDropdown && (
                <motion.div
                  className="filter-dropdown-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {filterOptions.map(opt => (
                    <button
                      key={opt.value}
                      className={`filter-option ${filter === opt.value ? 'active' : ''}`}
                      onClick={() => { setFilter(opt.value); setShowFilterDropdown(false); }}
                    >
                      <opt.icon size={16} />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {unreadCount > 0 && (
            <button className="btn-primary" onClick={handleMarkAllRead}>
              <CheckCircle size={16} /> Mark All Read
            </button>
          )}
          {notifications.some(n => n.read) && (
            <button className="btn-secondary" onClick={handleDeleteAllRead}>
              <Trash2 size={16} /> Clear Read
            </button>
          )}
        </div>
      </div>

      {filteredNotifications.length === 0 ? (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-state-icon" style={{ fontSize: '64px' }}>🔔</div>
          <h3 className="empty-state-title">
            {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
          </h3>
          <p className="empty-state-text">
            {filter === 'unread'
              ? "You're all caught up! New notifications will appear here."
              : 'Your order updates, promotions, and system messages will appear here.'}
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="notifications-list"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AnimatePresence>
            {filteredNotifications.map((notification, index) => (
              <motion.article
                key={notification.id}
                className={`notification-card ${!notification.read ? 'unread' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ delay: index * 0.03 }}
              >
                <div className="notification-icon" style={{ backgroundColor: `${typeColors[notification.type]}20` }}>
                  {getTypeIcon(notification.type)}
                </div>
                <div className="notification-content">
                  <div className="notification-header">
                    <h4 className="notification-title">{notification.title}</h4>
                    <span className="notification-time">{formatTime(notification.createdAt)}</span>
                  </div>
                  <p className="notification-message">{notification.message}</p>
                  <div className="notification-meta">
                    <span className="notification-type">{getTypeLabel(notification.type)}</span>
                    {!notification.read && (
                      <span className="unread-indicator" />
                    )}
                  </div>
                </div>
                <div className="notification-actions">
                  {!notification.read && (
                    <button
                      className="btn-icon"
                      onClick={() => markAsRead(notification.id)}
                      aria-label="Mark as read"
                      title="Mark as read"
                    >
                      <Check size={16} />
                    </button>
                  )}
                  <button
                    className="btn-icon"
                    onClick={() => deleteNotification(notification.id)}
                    aria-label="Delete notification"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}