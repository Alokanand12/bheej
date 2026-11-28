import { createContext, useContext, useState, useEffect } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';

export const AddressContext = createContext(null);
const ADDRESS_STORAGE_KEY = 'kisansetu_saved_addresses';

export function AddressProvider({ children }) {
  const [addresses, setAddresses] = useState(() => getStorageItem(ADDRESS_STORAGE_KEY, []));

  useEffect(() => {
    setStorageItem(ADDRESS_STORAGE_KEY, addresses);
  }, [addresses]);

  const addAddress = (addressData) => {
    const newAddress = {
      id: `addr-${Date.now()}`,
      ...addressData,
      isDefault: addresses.length === 0,
      createdAt: new Date().toISOString(),
    };
    setAddresses((prev) => {
      const updated = prev.map((a) => ({ ...a, isDefault: false }));
      return [newAddress, ...updated];
    });
    return newAddress;
  };

  const updateAddress = (id, updates) => {
    setAddresses((prev) =>
      prev.map((addr) => (addr.id === id ? { ...addr, ...updates } : addr))
    );
  };

  const deleteAddress = (id) => {
    setAddresses((prev) => {
      const filtered = prev.filter((addr) => addr.id !== id);
      if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      return filtered;
    });
  };

  const setDefaultAddress = (id) => {
    setAddresses((prev) =>
      prev.map((addr) => ({ ...addr, isDefault: addr.id === id }))
    );
  };

  const getDefaultAddress = () => {
    return addresses.find((a) => a.isDefault) || addresses[0] || null;
  };

  const value = {
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    getDefaultAddress,
  };

  return <AddressContext.Provider value={value}>{children}</AddressContext.Provider>;
}

export function useAddresses() {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddresses must be used within an AddressProvider');
  }
  return context;
}