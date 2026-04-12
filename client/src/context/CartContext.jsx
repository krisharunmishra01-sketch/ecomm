import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));

  const persist = (items) => {
    setCartItems(items);
    localStorage.setItem('cart', JSON.stringify(items));
  };

  const addToCart = (product, qty = 1) => {
    const existing = cartItems.find((item) => item.product === product._id);
    const items = existing
      ? cartItems.map((item) => (item.product === product._id ? { ...item, qty } : item))
      : [...cartItems, { product: product._id, name: product.name, image: product.image, price: product.price, countInStock: product.countInStock, qty }];
    persist(items);
  };

  const removeFromCart = (productId) => persist(cartItems.filter((item) => item.product !== productId));
  const clearCart = () => persist([]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const value = useMemo(() => ({ cartItems, addToCart, removeFromCart, clearCart, subtotal, count }), [cartItems, subtotal, count]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
