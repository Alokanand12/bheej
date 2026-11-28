import { createContext, useContext, useEffect, useState } from 'react';
import initialProducts from '../data/products';
import { getStorageItem, setStorageItem } from '../utils/storage';

export const ProductContext = createContext(null);
const PRODUCTS_STORAGE_KEY = 'kisansetu_products';

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = getStorageItem(PRODUCTS_STORAGE_KEY, null);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
    return initialProducts.map((p) => ({
      ...p,
      quantity: p.quantity ?? 120,
      unit: p.unit ?? 'kg',
      status: p.status ?? 'Active',
      description: p.description ?? 'Freshly harvested farm produce.',
      harvestDate: p.harvestDate ?? '2026-11-20',
    }));
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setStorageItem(PRODUCTS_STORAGE_KEY, products);
  }, [products]);

  const addProduct = (productData) => {
    const newProduct = {
      id: `prod-${Date.now()}`,
      ...productData,
      status: productData.status || 'Active',
      availability: productData.status === 'Out of Stock' ? 'Out of Stock (Demo)' : 'In Stock (Demo)',
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = updates.status ?? item.status;
        return {
          ...item,
          ...updates,
          status: nextStatus,
          availability:
            nextStatus === 'Out of Stock' ? 'Out of Stock (Demo)' : 'In Stock (Demo)',
        };
      })
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleAvailability = (id) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = item.status === 'Active' ? 'Out of Stock' : 'Active';
        return {
          ...item,
          status: nextStatus,
          availability:
            nextStatus === 'Out of Stock' ? 'Out of Stock (Demo)' : 'In Stock (Demo)',
        };
      })
    );
  };

  const value = {
    products,
    setProducts,
    loading,
    setLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleAvailability,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
