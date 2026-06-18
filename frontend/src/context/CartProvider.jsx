import { createContext, useContext, useState } from 'react';
import { agregarProductoAlCarrito, calcularTotalCarrito, contarItemsCarrito } from './cartUtils.js';

const CartContext = createContext();

export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error('useCart debe usarse dentro de CartProvider');
  }

  return context;
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (producto) => {
    setCartItems((prevItems) => agregarProductoAlCarrito(prevItems, producto));
  };

  const removeFromCart = (productoId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productoId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const value = {
    cartItems,
    cartTotal: calcularTotalCarrito(cartItems),
    cartCount: contarItemsCarrito(cartItems),
    addToCart,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
