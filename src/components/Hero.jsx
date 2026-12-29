import Bag from './Bag.jsx';

const SHELF = ['honey-beans', 'ijebu-garri', 'stockfish', 'crayfish', 'dried-pepper'];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="say">
        <h1>The authentic taste of home, delivered</h1>
        <div>
          <p>Nigerian stockfish, crayfish, garri, pepper and honey beans, packed by AfriChoice and sent to your door in the UK.</p>
          <a className="btn" href="#shop">Shop the range</a>
        </div>
      </div>
      <div className="shelf">{SHELF.map((id, i) => <Bag key={id} id={id} className={`b${i}`} />)}</div>
    </section>
  );
}
