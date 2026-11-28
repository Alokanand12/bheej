import { createContext, useContext, useState } from 'react';
import { getStorageItem, removeStorageItem, setStorageItem } from '../utils/storage';

export const AuthContext = createContext(null);

const USER_STORAGE_KEY = 'kisansetu_user';
const USERS_LIST_KEY = 'kisansetu_demo_users';

export function getDashboardPath(role) {
  switch (role) {
    case 'farmer':
      return '/farmer-dashboard';
    case 'bulk':
      return '/bulk-dashboard';
    case 'customer':
    default:
      return '/customer-dashboard';
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStorageItem(USER_STORAGE_KEY, null));
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(user));

  const registerUser = (userData) => {
    const existingUsers = getStorageItem(USERS_LIST_KEY, []);
    const newUser = {
      id: `user-${Date.now()}`,
      ...userData,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...existingUsers, newUser];
    setStorageItem(USERS_LIST_KEY, updatedUsers);

    const sessionUser = { ...newUser };
    delete sessionUser.password;

    setStorageItem(USER_STORAGE_KEY, sessionUser);
    setUser(sessionUser);
    setIsAuthenticated(true);

    return {
      success: true,
      user: sessionUser,
      redirectPath: getDashboardPath(sessionUser.role),
    };
  };

  const loginUser = (identifier, password) => {
    const existingUsers = getStorageItem(USERS_LIST_KEY, []);
    const normalized = identifier.trim().toLowerCase();

    const matched = existingUsers.find(
      (u) =>
        (u.email && u.email.toLowerCase() === normalized) ||
        (u.mobile && u.mobile === identifier.trim())
    );

    if (!matched) {
      return {
        success: false,
        error: 'No demo account found with that email or mobile number. Please register first.',
      };
    }

    if (matched.password !== password) {
      return {
        success: false,
        error: 'Incorrect password. Please try again.',
      };
    }

    const sessionUser = { ...matched };
    delete sessionUser.password;

    setStorageItem(USER_STORAGE_KEY, sessionUser);
    setUser(sessionUser);
    setIsAuthenticated(true);

    return {
      success: true,
      user: sessionUser,
      redirectPath: getDashboardPath(sessionUser.role),
    };
  };

  const logout = () => {
    removeStorageItem(USER_STORAGE_KEY);
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    setUser,
    setIsAuthenticated,
    registerUser,
    loginUser,
    logout,
    getDashboardPath,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
