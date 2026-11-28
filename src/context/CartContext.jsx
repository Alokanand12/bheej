import { createContext, useContext, useState } from 'react';
import { getStorageItem } from '../utils/storage';

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => getStorageItem('kisansetu_cart', []));

  const value = {
    items,
    setItems,
    totalItems: items.reduce((sum, item) => sum + (item.quantity || 0), 0),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
