
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.scss';

interface HeaderProps {
  siteName: string;
  cartCount: number;
}

const HeaderContent = ({siteName, cartCount}: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="store-header">

      <div className="store-header__container">

        <Link to="/" className="store-header__logo">
          Shop {siteName }
        </Link>

        <button
          className="store-header__menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

        <nav
          className={`store-header__nav ${
            menuOpen ? 'is-open' : ''
          }`}
        >

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/products"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>

          <Link
            to="/cart"
            className="store-header__cart"
            onClick={() => setMenuOpen(false)}
          >
            Cart

            <span className="store-header__cart-count">
              {cartCount}
            </span>
          </Link>

        </nav>

      </div>
    </header>
  );
};


const Header = ({siteName, cartCount}: HeaderProps) => (
    <HeaderContent siteName={siteName} cartCount={cartCount} />
);

export default Header;
