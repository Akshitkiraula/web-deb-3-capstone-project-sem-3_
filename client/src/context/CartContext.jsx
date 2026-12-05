import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { HARDWARE_FALLBACK_IMAGE } from '../utils/imageFallback';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('nexus_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('nexus_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem('nexus_coupon');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('nexus_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('nexus_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('nexus_coupon', JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem('nexus_coupon');
    }
  }, [appliedCoupon]);

  // Add to cart
  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product === product._id);
      if (existing) {
        return prevItems.map((item) =>
          item.product === product._id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock || 99) }
            : item
        );
      } else {
        return [
          ...prevItems,
          {
            product: product._id,
            name: product.name,
            price: product.price,
            image: product.images?.[0] || HARDWARE_FALLBACK_IMAGE,
            category: product.category,
            stock: product.stock,
            quantity
          }
        ];
      }
    });
  };

  // Remove from cart
  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.product !== productId));
  };

  // Update item quantity
  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.product === productId) {
          const maxStock = item.stock || 99;
          return { ...item, quantity: Math.min(newQty, maxStock) };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  // Wishlist toggle
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item._id === product._id);
      if (exists) {
        return prev.filter((item) => item._id !== product._id);
      } else {
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item._id === productId);
  };

  // Coupon application
  const applyCoupon = async (code) => {
    try {
      const res = await api.post('/orders/coupon/verify', { code });
      setAppliedCoupon(res.data.data);
      return { success: true, message: res.data.message };
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid coupon code';
      return { success: false, error: msg };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Totals calculations
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedCoupon && itemsPrice > 0) {
    if (appliedCoupon.discountPercent) {
      discountAmount = Math.round((itemsPrice * appliedCoupon.discountPercent) / 100);
    } else if (appliedCoupon.flatDiscount) {
      discountAmount = Math.min(appliedCoupon.flatDiscount, itemsPrice);
    }
  }

  const discountedItemsPrice = Math.max(0, itemsPrice - discountAmount);
  const taxPrice = Math.round(discountedItemsPrice * 0.18); // 18% GST
  const shippingPrice = discountedItemsPrice > 50000 || discountedItemsPrice === 0 ? 0 : 499;
  const totalPrice = discountedItemsPrice + taxPrice + shippingPrice;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlist,
        cartCount,
        itemsPrice,
        discountAmount,
        discountedItemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
