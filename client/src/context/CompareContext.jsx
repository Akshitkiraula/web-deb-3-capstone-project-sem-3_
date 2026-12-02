import React, { createContext, useContext, useState } from 'react';
import { useNotification } from './NotificationContext';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [comparedProducts, setComparedProducts] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const { showToast } = useNotification?.() || { showToast: () => {} };

  const addToCompare = (product) => {
    if (!product) return;
    if (comparedProducts.some((p) => p._id === product._id)) {
      setComparedProducts((prev) => prev.filter((p) => p._id !== product._id));
      showToast?.('Removed from Compare', `${product.name} removed from comparison`, 'info');
      return;
    }
    if (comparedProducts.length >= 3) {
      showToast?.('Comparison Limit', 'You can compare up to 3 hardware products at once', 'error');
      return;
    }
    setComparedProducts((prev) => [...prev, product]);
    showToast?.('Added to Compare! ⚖️', `${product.name} added to comparison dock`, 'success');
  };

  const removeFromCompare = (productId) => {
    setComparedProducts((prev) => prev.filter((p) => p._id !== productId));
  };

  const clearCompare = () => {
    setComparedProducts([]);
  };

  const isInCompare = (productId) => {
    return comparedProducts.some((p) => p._id === productId);
  };

  return (
    <CompareContext.Provider
      value={{
        comparedProducts,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        isCompareModalOpen,
        openCompareModal: () => setIsCompareModalOpen(true),
        closeCompareModal: () => setIsCompareModalOpen(false)
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};
