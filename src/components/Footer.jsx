import { EMAIL } from '../data.js';

export default function Footer() {
  return (
    <footer className="band" id="contact">
      <div className="wide two">
        <div>
          <h2>Questions? Write to us</h2>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <img src="/images/logo.webp" width="800" height="542" alt="AfriChoice Foods Limited. Authentic African Food for Everyone" loading="lazy" />
      </div>
      <p className="wide small">© {new Date().getFullYear()} AfriChoice Foods Limited</p>
    </footer>
  );
}
