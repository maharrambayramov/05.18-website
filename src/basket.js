import React, { createContext, useContext, useEffect, useState } from "react";

// Basket store. Like the products, it is kept in localStorage so it
// survives a page reload. Each item: { id, name, price, image, qty }.
const STORAGE_KEY = "shop-basket";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

const BasketContext = createContext(null);

export const BasketProvider = ({ children }) => {
  const [items, setItems] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const add = (product) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      const { id, name, price, image } = product;
      return [...prev, { id, name, price, image, qty: 1 }];
    });

  const setQty = (id, qty) =>
    setItems((prev) => (qty < 1 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))));

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const clear = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <BasketContext.Provider value={{ items, add, setQty, remove, clear, count, total }}>
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => useContext(BasketContext);

// Rounds to cents so 19.99 * 3 shows as $59.97, not $59.970000000000006
export const money = (n) => `$${Math.round(n * 100) / 100}`;
