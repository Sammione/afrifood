import { useEffect, useRef, useState } from 'react';
import { EMAIL, money } from '../data.js';
import Bag from './Bag.jsx';

function orderText(lines, total) {
  return ['Hello AfriChoice, I would like to order:', '',
    ...lines.map(l => `${l.qty} x ${l.name} (${money(l.price)} each)`), '',
    `Total before delivery: ${money(total)}`, '', 'My name:', 'Delivery address:', 'Phone:'].join('\r\n');
}

export default function Basket({ open, onClose, lines, total, change }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [copied, setCopied] = useState('Copy order');
  const order = orderText(lines, total);

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) dialog.current.close();
  }, [open]);
  useEffect(() => setCopied('Copy order'), [order]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(order); setCopied('Order copied'); }
    catch { setCopied('Could not copy, please email us'); }
  };
  const less = line => {
    if (line.qty === 1) closeButton.current.focus();
    change([line.id], -1);
  };

  return (
    <dialog ref={dialog} aria-labelledby="basket-title" onClose={onClose} onClick={e => e.target === dialog.current && onClose()}>
      <div className="head"><h2 id="basket-title">Your basket</h2><button ref={closeButton} id="close-basket" type="button" onClick={onClose}>Close</button></div>
      <div id="lines">
        {!lines.length && <p>Your basket is empty. Add a bag from the shop to start an order.</p>}
        {lines.map(l => (
          <div className="line" key={l.id}>
            <Bag id={l.id} alt="" />
            <div>
              <strong>{l.name}</strong>
              <div className="qty">
                <button type="button" id={`less-${l.id}`} aria-label={`Remove one ${l.name}`} onClick={() => less(l)}>−</button>
                <b>{l.qty}</b>
                <button type="button" id={`more-${l.id}`} aria-label={`Add one ${l.name}`} onClick={() => change([l.id], 1)}>+</button>
                <span>{money(l.price * l.qty)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {lines.length > 0 && (
        <div className="sum">
          <p><span>Total before delivery</span><strong id="total">{money(total)}</strong></p>
          <a className="btn" id="send" href={`mailto:${EMAIL}?subject=New%20order&body=${encodeURIComponent(order)}`}>Email this order</a>
          <button className="btn" id="copy" type="button" onClick={copy}>{copied}</button>
          <p className="small">Email app not opening? Copy the order and send it to {EMAIL}. We’ll reply with the delivery cost and how to pay.</p>
        </div>
      )}
    </dialog>
  );
}
