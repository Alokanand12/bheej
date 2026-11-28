import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, IndianRupee, Package, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { getStorageItem, setStorageItem } from '../utils/storage';
import FarmerSidebar from '../components/farmer/FarmerSidebar';
import FarmerHeader from '../components/farmer/FarmerHeader';
import StatsCard from '../components/farmer/StatsCard';
import SalesChart from '../components/farmer/SalesChart';
import ProductManagement from '../components/farmer/ProductManagement';
import AddProductForm from '../components/farmer/AddProductForm';
import OrdersTable from '../components/farmer/OrdersTable';
import EarningsPanel from '../components/farmer/EarningsPanel';
import NotificationPanel from '../components/farmer/NotificationPanel';
import FarmerProfile from '../components/farmer/FarmerProfile';
import './FarmerDashboard.css';

const INITIAL_ORDERS = [
  {
    id: 'ORD-1001',
    customerName: 'Ananya Sharma',
    productName: 'Fresh Tomatoes',
    quantity: 15,
    amount: 480,
    date: '2026-11-24',
    status: 'Delivered',
  },
  {
    id: 'ORD-1002',
    customerName: 'Vikram Mehta (Bulk)',
    productName: 'Onions',
    quantity: 120,
    amount: 4560,
    date: '2026-11-25',
    status: 'Processing',
  },
  {
    id: 'ORD-1003',
    customerName: 'Priya Nair',
    productName: 'Alphonso Mangoes',
    quantity: 10,
    amount: 1800,
    date: '2026-11-26',
    status: 'Pending',
  },
  {
    id: 'ORD-1004',
    customerName: 'Annapurna Mart',
    productName: 'Sharbati Wheat',
    quantity: 250,
    amount: 10500,
    date: '2026-11-26',
    status: 'Delivered',
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'New Demo Order Received',
    message: 'Vikram Mehta placed a demo order for 120 kg Onions.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Low-Stock Reminder',
    message: 'Alphonso Mangoes stock is running low in your demo inventory.',
    time: '1 day ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Order Delivered',
    message: 'Demo order ORD-1001 has been marked as Delivered.',
    time: '2 days ago',
    read: true,
  },
];

function FarmerDashboard() {
  const { user, setUser, logout } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct, toggleAvailability } =
    useProducts();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [orders, setOrders] = useState(() =>
    getStorageItem('kisansetu_farmer_orders', INITIAL_ORDERS)
  );
  const [notifications, setNotifications] = useState(() =>
    getStorageItem('kisansetu_farmer_notifications', INITIAL_NOTIFICATIONS)
  );

  useEffect(() => {
    setStorageItem('kisansetu_farmer_orders', orders);
  }, [orders]);

  useEffect(() => {
    setStorageItem('kisansetu_farmer_notifications', notifications);
  }, [notifications]);

  const activeListingsCount = products.filter(
    (p) => p.status !== 'Out of Stock'
  ).length;
  const totalDemoEarnings = orders
    .filter((o) => o.status === 'Delivered')
    .reduce((sum, o) => sum + o.amount, 0);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSaveProduct = (payload) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
      setEditingProduct(null);
      setActiveTab('products');
    } else {
      addProduct(payload);
    }
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSaveProfile = (updatedFields) => {
    const nextUser = { ...(user || {}), ...updatedFields, role: 'farmer' };
    setUser(nextUser);
    setStorageItem('kisansetu_user', nextUser);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="ks-fd-shell">
      <FarmerSidebar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'add-product') setEditingProduct(null);
        }}
        unreadCount={unreadCount}
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="ks-fd-main">
        <FarmerHeader
          farmerName={user?.fullName}
          unreadCount={unreadCount}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onQuickAddProduct={() => {
            setEditingProduct(null);
            setActiveTab('add-product');
          }}
          onOpenNotifications={() => setActiveTab('notifications')}
        />

        <motion.main
          key={activeTab}
          className="ks-fd-content"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab === 'overview' && (
            <>
              <div className="ks-fd-stats-grid">
                <StatsCard
                  title="Total Products"
                  value={products.length}
                  subtitle="Listed in your catalog"
                  icon={Package}
                />
                <StatsCard
                  title="Active Listings"
                  value={activeListingsCount}
                  subtitle="Currently available"
                  icon={CheckCircle2}
                />
                <StatsCard
                  title="Total Orders"
                  value={orders.length}
                  subtitle="Demo orders received"
                  icon={ShoppingCart}
                />
                <StatsCard
                  title="Demo Earnings"
                  value={`₹${totalDemoEarnings.toLocaleString('en-IN')}`}
                  subtitle="From delivered demo orders"
                  icon={IndianRupee}
                  accent
                />
              </div>

              <SalesChart />

              <OrdersTable
                orders={orders.slice(0, 4)}
                onUpdateStatus={handleUpdateOrderStatus}
              />
            </>
          )}

          {activeTab === 'products' && (
            <ProductManagement
              products={products}
              onEdit={(prod) => {
                setEditingProduct(prod);
                setActiveTab('add-product');
              }}
              onDelete={deleteProduct}
              onToggleAvailability={toggleAvailability}
              onAddNew={() => {
                setEditingProduct(null);
                setActiveTab('add-product');
              }}
            />
          )}

          {activeTab === 'add-product' && (
            <AddProductForm
              editingProduct={editingProduct}
              farmerName={user?.fullName}
              onSave={handleSaveProduct}
              onCancel={() => {
                setEditingProduct(null);
                setActiveTab('products');
              }}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersTable
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          )}

          {activeTab === 'earnings' && (
            <EarningsPanel totalEarnings={totalDemoEarnings} orders={orders} />
          )}

          {activeTab === 'analytics' && <SalesChart />}

          {activeTab === 'notifications' && (
            <NotificationPanel
              notifications={notifications}
              onMarkRead={handleMarkRead}
              onMarkAllRead={handleMarkAllRead}
            />
          )}

          {activeTab === 'profile' && (
            <FarmerProfile user={user} onSaveProfile={handleSaveProfile} />
          )}

          {activeTab === 'settings' && (
            <div className="ks-fd-panel">
              <h3>Dashboard Settings</h3>
              <p className="ks-fd-muted">
                All data in this dashboard is stored locally in your browser via localStorage for demonstration purposes.
              </p>
            </div>
          )}
        </motion.main>
      </div>
    </div>
  );
}

export default FarmerDashboard;
