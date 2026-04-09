import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('petShopCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('petShopCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item, type = 'product', quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i._id === item._id && i.type === type);
      if (existing) {
        return prev.map((i) => 
          (i._id === item._id && i.type === type) 
            ? { ...i, quantity: i.quantity + quantity } 
            : i
        );
      }
      return [...prev, { ...item, type, quantity }];
    });
  };

  const removeFromCart = (id, type) => {
    setCart((prev) => prev.filter((i) => !(i._id === id && i.type === type)));
  };

  const updateQuantity = (id, type, qty) => {
    if (qty < 1) return;
    setCart((prev) => prev.map((i) => 
      (i._id === id && i.type === type) ? { ...i, quantity: qty } : i
    ));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
