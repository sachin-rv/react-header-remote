
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@shop/shared-state';
import './Header.scss';

// const CART_STORAGE_KEY = 'shop-cart';
// const CART_UPDATED_EVENT = 'shop:cart-updated';

/* const getCartCount = () => {
  try {
    const items = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) || '[]'
    );

    return items.reduce(
      (total: number, item: { quantity: number }) =>
        total + item.quantity,
      0
    );
  } catch {
    return 0;
  }
}; */

const Header = ({siteName} : {siteName: string}) => {
  // const [cartCount, setCartCount] = useState(getCartCount);
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = useSelector(
    (state: RootState) =>
      state.cart.items.reduce(
        (total, item) => total + item.quantity,
        0
      )
  );

  useEffect(() => {
    /* const updateCount = () => {
      // setCartCount(getCartCount());
    };

    window.addEventListener(
      CART_UPDATED_EVENT,
      updateCount
    );

    window.addEventListener('storage', updateCount);

    return () => {
      window.removeEventListener(
        CART_UPDATED_EVENT,
        updateCount
      );

      window.removeEventListener('storage', updateCount);
    }; */
  }, []);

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

export default Header;
