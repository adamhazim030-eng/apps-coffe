import React, { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (coffee) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === coffee.id);

      if (existingItem) {
        return currentItems.map((item) => (
          item.id === coffee.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      }

      return [...currentItems, { ...coffee, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCartItems((currentItems) => currentItems
      .map((item) => (
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      ))
      .filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
