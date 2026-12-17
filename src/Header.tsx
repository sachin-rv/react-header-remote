
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';

import { useCartCount } from './hooks/useCartCount';

import './Header.scss';
import { headerStore } from './store';

const HeaderContent = ({ siteName }: { siteName: string }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useCartCount();

  const cartCount = useSelector(
    (state: { header: { cartCount: number } }) => state.header.cartCount
  );

  return (
    <header className="store-header">

      <div className="store-header__container">

        <Link to="/" className="store-header__logo">
          Shop {siteName}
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
          className={`store-header__nav ${menuOpen ? 'is-open' : ''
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

const Header = ({ siteName }: { siteName: string }) => (
  <Provider store={headerStore}>
    <HeaderContent siteName={siteName} />
  </Provider>
);

export default Header;
