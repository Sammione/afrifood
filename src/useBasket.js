import { useEffect, useState } from 'react';
import { byId } from './data.js';

const KEY = 'africhoice-basket';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    return Object.fromEntries(Object.entries(saved).filter(([id, n]) => byId[id] && Number.isInteger(n) && n > 0));
  } catch {
    return {};
  }
}

export function useBasket() {
  const [cart, setCart] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* storage off: basket lasts for this visit */ }
  }, [cart]);

  const change = (ids, step) => setCart(old => {
    const next = { ...old };
    for (const id of ids) {
      next[id] = (next[id] || 0) + step;
      if (next[id] < 1) delete next[id];
    }
    return next;
  });

  const lines = Object.entries(cart).map(([id, qty]) => ({ ...byId[id], qty }));
  return {
    lines,
    change,
    count: lines.reduce((t, l) => t + l.qty, 0),
    total: lines.reduce((t, l) => t + l.qty * l.price, 0),
  };
}
