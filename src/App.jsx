import { useEffect, useState } from 'react';
import { useBasket } from './useBasket.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Shop from './components/Shop.jsx';
import Cook from './components/Cook.jsx';
import Story from './components/Story.jsx';
import Footer from './components/Footer.jsx';
import Basket from './components/Basket.jsx';

export default function App() {
  const { lines, count, total, change } = useBasket();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const add = (ids, label) => {
    change(ids, 1);
    setToast({ text: `${label} added to basket` });
  };

  return (
    <>
      <a className="skip" href="#shop">Skip to the food</a>
      <Header count={count} onBasket={() => setOpen(true)} />
      <main>
        <Hero />
        <Shop onAdd={add} />
        <Cook onAdd={add} />
        <Story />
      </main>
      <Footer />
      <Basket open={open} onClose={() => setOpen(false)} lines={lines} total={total} change={change} />
      <p className={toast ? 'toast on' : 'toast'} role="status">{toast?.text}</p>
    </>
  );
}
