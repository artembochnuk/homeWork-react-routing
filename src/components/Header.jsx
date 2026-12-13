import { NavLink } from 'react-router'

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink className="brand" to="/" aria-label="IT Academy — головна">
          <span className="brand__icon" aria-hidden="true">&lt;/&gt;</span>
          <span>IT<span className="brand__accent">Academy</span></span>
        </NavLink>
        <nav className="nav" aria-label="Головна навігація">
          <NavLink className="nav__link" to="/" end>Головна</NavLink>
          <NavLink className="nav__link" to="/courses">Курси</NavLink>
          <NavLink className="nav__link" to="/teachers">Викладачі</NavLink>
          <NavLink className="nav__link" to="/about">Про нас</NavLink>
          <NavLink className="nav__link" to="/contacts">Контакти</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
