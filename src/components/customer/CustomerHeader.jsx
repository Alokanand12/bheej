import { motion } from 'framer-motion';
import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  User,
  Bell,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import './CustomerHeader.css';

const routeLabels = {
  '/customer-dashboard': 'Overview',
  '/customer-dashboard/orders': 'My Orders',
  '/customer-dashboard/track': 'Track Orders',
  '/customer-dashboard/cart': 'My Cart',
  '/customer-dashboard/wishlist': 'Wishlist',
  '/customer-dashboard/addresses': 'Saved Addresses',
  '/customer-dashboard/recommendations': 'Recommendations',
  '/customer-dashboard/notifications': 'Notifications',
  '/customer-dashboard/profile': 'My Profile',
  '/customer-dashboard/settings': 'Settings',
};

export default function CustomerHeader() {
  const { user, logout } = useContext(AuthContext);
  const { unreadCount } = useContext(NotificationContext);
  const location = useLocation();

  const getBreadcrumbs = () => {
    const path = location.pathname;
    const parts = path.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Home', href: '/' }];

    let currentPath = '';
    parts.forEach((part, index) => {
      currentPath += `/${part}`;
      if (currentPath.startsWith('/customer-dashboard')) {
        const label = routeLabels[currentPath] || part.charAt(0).toUpperCase() + part.slice(1);
        breadcrumbs.push({ label, href: currentPath });
      }
    });

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();
  const currentPage = breadcrumbs[breadcrumbs.length - 1]?.label || 'Dashboard';

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  return (
    <header className="customer-header">
      <div className="header-left">
        <button className="mobile-menu-btn" aria-label="Open menu">
          <Menu size={24} />
        </button>

        <nav className="breadcrumb" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.href} className="breadcrumb-item">
              {index > 0 && <ChevronRight size={14} className="breadcrumb-separator" />}
              {index === breadcrumbs.length - 1 ? (
                <span className="breadcrumb-current">{crumb.label}</span>
              ) : (
                <Link to={crumb.href} className="breadcrumb-link">{crumb.label}</Link>
              )}
            </span>
          ))}
        </nav>
      </div>

      <div className="header-right">
        <div className="header-actions">
          {/* Notification Bell */}
          <div className="notification-wrapper">
            <Link to="/customer-dashboard/notifications" className="notification-btn" aria-label="Notifications">
              <Bell size={22} />
              {unreadCount > 0 && (
                <span className="notification-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
              )}
            </Link>
          </div>

          {/* User Menu */}
          <div className="user-menu-wrapper">
            <button className="user-menu-btn" aria-label="User menu">
              <div className="user-avatar">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} />
                ) : (
                  <span>{user?.name?.charAt(0).toUpperCase() || 'U'}</span>
                )}
              </div>
              <div className="user-info">
                <span className="user-name">{user?.name || 'User'}</span>
                <span className="user-role">Customer</span>
              </div>
            </button>

            <AnimatePresence>
              <motion.div
                className="user-dropdown"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <div className="dropdown-header">
                  <div className="dropdown-user">
                    <div className="user-avatar">
                      {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} />
                      ) : (
                        <span>{user?.name?.charAt(0).toUpperCase() || 'U'}</span>
                      )}
                    </div>
                    <div>
                      <p className="dropdown-name">{user?.name || 'User'}</p>
                      <p className="dropdown-email">{user?.email || 'email@example.com'}</p>
                    </div>
                  </div>
                </div>
                <div className="dropdown-divider" />
                <Link to="/customer-dashboard/profile" className="dropdown-item">
                  <User size={18} />
                  <span>My Profile</span>
                </Link>
                <Link to="/customer-dashboard/settings" className="dropdown-item">
                  <Settings size={18} />
                  <span>Settings</span>
                </Link>
                <div className="dropdown-divider" />
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}