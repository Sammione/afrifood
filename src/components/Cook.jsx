import { useState } from 'react';
import { DISHES, byId, money } from '../data.js';
import Bag from './Bag.jsx';

export default function Cook({ onAdd }) {
  const [active, setActive] = useState(0);
  const dish = DISHES[active];
  const price = dish.bags.reduce((t, id) => t + byId[id].price, 0);
  return (
    <section className="band cook" id="cook">
      <div className="wide two">
        <div>
          <h2>What are you cooking?</h2>
          <p>Choose a dish and we’ll pull out the bags it needs.</p>
          <div className="dishes" role="group" aria-label="Dishes">
            {DISHES.map((d, i) => (
              <button key={d.name} id={`dish-${i}`} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{d.name}</button>
            ))}
          </div>
        </div>
        <div className="pot">
          <div className="bags">{dish.bags.map(id => <Bag key={id} id={id} />)}</div>
          <div aria-live="polite"><h3>{dish.name}</h3><p>{dish.text}</p></div>
          <button className="btn" id="add-dish" type="button" onClick={() => onAdd(dish.bags, `${dish.name} bags`)}>Add {dish.bags.length} bags, {money(price)}</button>
        </div>
      </div>
    </section>
  );
}
