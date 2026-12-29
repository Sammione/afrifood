import { PRODUCTS, money } from '../data.js';
import Bag from './Bag.jsx';

function Product({ product: p, onAdd }) {
  return (
    <article className={`item ${p.id}`}>
      <div className="pic"><Bag id={p.id} alt={`Resealable bag of AfriChoice ${p.name}`} loading="lazy" /></div>
      <div className="info">
        <h3>{p.name}</h3>
        <p>{p.text}</p>
        <p className="note">{p.note}</p>
        <div className="buy">
          <p className="price"><strong>{money(p.price)}</strong> <s aria-label={`was ${money(p.was)}`}>{money(p.was)}</s></p>
          <button className="btn" id={`add-${p.id}`} type="button" aria-label={`Add ${p.name} to basket`} onClick={() => onAdd([p.id], p.name)}>Add to basket</button>
        </div>
      </div>
    </article>
  );
}

export default function Shop({ onAdd }) {
  return (
    <section className="band" id="shop">
      <div className="wide">
        <h2>Fill the cupboard</h2>
        <div className="grid">{PRODUCTS.map(p => <Product key={p.id} product={p} onAdd={onAdd} />)}</div>
      </div>
    </section>
  );
}
