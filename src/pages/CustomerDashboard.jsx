import { Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import CustomerSidebar from '../components/customer/CustomerSidebar';
import CustomerHeader from '../components/customer/CustomerHeader';
import CustomerOverview from '../pages/customer/CustomerOverview';
import CustomerOrders from '../pages/customer/CustomerOrders';
import OrderTracking from '../pages/customer/OrderTracking';
import CustomerCart from '../pages/customer/CustomerCart';
import Wishlist from '../pages/customer/Wishlist';
import SavedAddresses from '../pages/customer/SavedAddresses';
import Recommendations from '../pages/customer/Recommendations';
import CustomerNotifications from '../pages/customer/CustomerNotifications';
import CustomerProfile from '../pages/customer/CustomerProfile';
import CustomerSettings from '../pages/customer/CustomerSettings';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import './CustomerDashboard.css';

function CustomerDashboardRoutes() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Routes>
      <Route index element={<Navigate to="/customer-dashboard/overview" replace />} />
      <Route path="overview" element={<CustomerOverview />} />
      <Route path="orders" element={<CustomerOrders />} />
      <Route path="track" element={<OrderTracking />} />
      <Route path="cart" element={<CustomerCart />} />
      <Route path="wishlist" element={<Wishlist />} />
      <Route path="addresses" element={<SavedAddresses />} />
      <Route path="recommendations" element={<Recommendations />} />
      <Route path="notifications" element={<CustomerNotifications />} />
      <Route path="profile" element={<CustomerProfile />} />
      <Route path="settings" element={<CustomerSettings />} />
      <Route path="logout" element={<Navigate to="/" onClick={() => logout()} replace />} />
    </Routes>
  );
}

export default function CustomerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change in mobile
  useEffect(() => {
    if (sidebarOpen) {
      setSidebarOpen(false);
    }
  }, [location.pathname, sidebarOpen]);

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className="customer-dashboard">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className="customer-sidebar"
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        <CustomerSidebar onToggle={handleToggleSidebar} />
      </motion.aside>

      {/* Main Content */}
      <div className="main-content">
        <CustomerHeader onToggle={handleToggleSidebar} />
        <main className="page-container">
          <AnimatePresence mode="wait">
            <CustomerDashboardRoutes
              context={{
                onToggleSidebar: handleToggleSidebar,
                sidebarOpen,
              }}
            />
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}