export default function Header({ count, onBasket }) {
  return (
    <header className="top">
      <a className="logo" href="#home"><img src="/images/logo.webp" width="800" height="542" alt="AfriChoice Foods Limited, home" /></a>
      <nav aria-label="Main">
        <a href="#shop">Shop</a><a href="#cook">Cook</a><a href="#about">About</a><a href="#contact">Contact</a>
      </nav>
      <button className="basket" id="open-basket" type="button" onClick={onBasket}>Basket <span id="count">{count}</span></button>
    </header>
  );
}
