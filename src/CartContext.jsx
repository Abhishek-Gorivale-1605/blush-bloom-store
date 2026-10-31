import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('blush-bloom-cart')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('blush-bloom-cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, quantity = 1) {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      if (found) return current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { ...product, quantity }];
    });
  }
  function updateQuantity(id, quantity) {
    if (quantity < 1) return;
    setCart(current => current.map(item => item.id === id ? { ...item, quantity } : item));
  }
  function removeFromCart(id) { setCart(current => current.filter(item => item.id !== id)); }
  function clearCart() { setCart([]); }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, itemCount, subtotal }}>{children}</CartContext.Provider>;
}

export function useCart() { return useContext(CartContext); }
