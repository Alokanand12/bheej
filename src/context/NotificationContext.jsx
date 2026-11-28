import { createContext, useContext, useState, useEffect } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';

export const NotificationContext = createContext(null);
const NOTIFICATION_STORAGE_KEY = 'kisansetu_notifications';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Welcome to KisanSetu!',
    message: 'Start exploring fresh products directly from Indian farmers.',
    type: 'info',
    time: new Date().toISOString(),
    read: false,
  },
  {
    id: 'notif-2',
    title: 'New Seasonal Arrivals',
    message: 'Fresh Alphonso Mangoes and Strawberries are now available from Ratnagiri farms.',
    type: 'product',
    time: new Date(Date.now() - 86400000).toISOString(),
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Order Confirmed',
    message: 'Your order ORD-1005 has been confirmed by the farmer.',
    type: 'order',
    time: new Date(Date.now() - 172800000).toISOString(),
    read: true,
  },
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(() =>
    getStorageItem(NOTIFICATION_STORAGE_KEY, INITIAL_NOTIFICATIONS)
  );

  useEffect(() => {
    setStorageItem(NOTIFICATION_STORAGE_KEY, notifications);
  }, [notifications]);

  const addNotification = (notification) => {
    const newNotification = {
      id: `notif-${Date.now()}`,
      ...notification,
      time: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const value = {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    unreadCount,
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}