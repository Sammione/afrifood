const STEPS = [
  ['Fill your basket', 'Add as many bags as you like. Your basket is remembered on this device.'],
  ['Send your order', 'Your order opens as an email to us, already written. Add your address and press send.'],
  ['We confirm', 'We reply with the delivery cost and how to pay. You pay nothing until then.'],
];

export default function Story() {
  return (
    <>
      <section className="band about" id="about">
        <div className="wide two">
          <h2>From African growers to your kitchen</h2>
          <div>
            <p className="lead">We work directly with small-scale African growers, supporting local economies and food made the way it has always been made.</p>
            <p>Every bag is clear, so you can see what you are buying, and it reseals, so it keeps well after the first pot.</p>
          </div>
        </div>
      </section>
      <section className="band how">
        <div className="wide">
          <h2>How ordering works</h2>
          <ol>{STEPS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>
    </>
  );
}
