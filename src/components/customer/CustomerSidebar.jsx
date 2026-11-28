import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  ShoppingCart,
  ShoppingBag,
  MapPin,
  Heart,
  Bookmark,
  Gift,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import './CustomerSidebar.css';

const menuItems = [
  { name: 'Overview', path: '/customer-dashboard/overview', icon: Home },
  { name: 'My Orders', path: '/customer-dashboard/orders', icon: ShoppingBag },
  { name: 'Track Orders', path: '/customer-dashboard/track', icon: MapPin },
  { name: 'My Cart', path: '/customer-dashboard/cart', icon: ShoppingCart },
  { name: 'Wishlist', path: '/customer-dashboard/wishlist', icon: Heart },
  { name: 'Saved Addresses', path: '/customer-dashboard/addresses', icon: Bookmark },
  { name: 'Recommendations', path: '/customer-dashboard/recommendations', icon: Gift },
  { name: 'Notifications', path: '/customer-dashboard/notifications', icon: Bell },
  { name: 'My Profile', path: '/customer-dashboard/profile', icon: User },
  { name: 'Settings', path: '/customer-dashboard/settings', icon: Settings },
  { name: 'Logout', path: '/logout', icon: LogOut }
];

export default function CustomerSidebar({ onToggle }) {
  const [collapsed, setCollapsed] = useState(false);
  const { unreadCount } = useNotifications();

  // Close collapsed sidebar when hovering over items (optional enhancement)
  useEffect(() => {
    if (collapsed) {
      setCollapsed(false);
    }
  }, []);

  const toggleSidebar = () => {
    if (onToggle) {
      onToggle();
    } else {
      setCollapsed(!collapsed);
    }
  };

  return (
    <aside className={`customer-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <button className="mobile-toggle" onClick={toggleSidebar} aria-label="Toggle menu">
        {collapsed ? <Menu size={24} /> : <X size={24} />}
      </button>
      <nav className="sidebar-nav">
        {menuItems.map(item => {
          const Icon = item.icon;
          const isNotification = item.name === 'Notifications';
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
              onClick={() => { if (collapsed) setCollapsed(false); }}
            >
              <Icon size={20} className="nav-icon" />
              <span className="nav-label">{item.name}</span>
              {isNotification && unreadCount > 0 && (
                <span className="nav-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}