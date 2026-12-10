import { createContext, useContext, useState, useEffect } from 'react';

const Context = createContext();
const KEY = 'updatedBag';

const loadBag = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const StateContext = ({ children }) => {
  // Read the saved bag before first render so a refresh never overwrites it.
  const [bagItems, setBagItems] = useState(loadBag);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(bagItems)); } catch {}
  }, [bagItems]);

  const increaseBagQuantity = (id) =>
    setBagItems((items) =>
      items.some((i) => i.id === id)
        ? items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
        : [...items, { id, quantity: 1 }]);

  const decreaseBagQuantity = (id) =>
    setBagItems((items) =>
      items.find((i) => i.id === id)?.quantity === 1
        ? items.filter((i) => i.id !== id)
        : items.map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i)));

  const removeFromBag = (id) => setBagItems((items) => items.filter((i) => i.id !== id));
  const getItemQuantity = (id) => bagItems.find((i) => i.id === id)?.quantity || 0;
  const bagQuantity = bagItems.reduce((n, i) => n + i.quantity, 0);

  return (
    <Context.Provider value={{ removeFromBag, bagQuantity, getItemQuantity, decreaseBagQuantity, increaseBagQuantity, bagItems }}>
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => useContext(Context);
