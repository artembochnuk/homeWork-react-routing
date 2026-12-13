import { NavLink } from "react-router";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <NavLink className="brand brand--footer" to="/">
          <span className="brand__icon" aria-hidden="true">&lt;/&gt;</span>
          <span>IT<span className="brand__accent">Academy</span></span>
        </NavLink>
        <p>Навчайся сьогодні. Створюй майбутнє завтра.</p>
        <small>© 2026 IT Academy</small>
      </div>
    </footer>
  );
}

export default Footer;
