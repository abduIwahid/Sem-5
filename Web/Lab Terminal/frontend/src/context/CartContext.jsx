import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const KEY = 'bookstore-cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  });
  const [notice, setNotice] = useState('');

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)); }, [items]);

  function addToCart(book, quantity = 1) {
    setItems((prev) => {
      const found = prev.find((i) => i.bookId === book.id);
      if (found) {
        return prev.map((i) => i.bookId === book.id
          ? { ...i, quantity: Math.min(book.stock || 99, i.quantity + quantity) } : i);
      }
      return [...prev, {
        bookId: book.id, title: book.title, author: book.author,
        price: Number(book.price), stock: book.stock, coverImage: book.coverImage,
        quantity,
      }];
    });
    setNotice(`"${book.title}" added to your cart`);
    setTimeout(() => setNotice(''), 2600);
  }
  function removeFromCart(bookId) { setItems((prev) => prev.filter((i) => i.bookId !== bookId)); }
  function setQuantity(bookId, quantity) {
    setItems((prev) => prev.map((i) => i.bookId === bookId
      ? { ...i, quantity: Math.max(1, Math.min(i.stock || 99, Number(quantity) || 1)) } : i));
  }
  function clearCart() { setItems([]); }

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const value = useMemo(() => ({
    items, count, total, notice, addToCart, removeFromCart, setQuantity, clearCart,
  }), [items, count, total, notice]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() { return useContext(CartContext); }
