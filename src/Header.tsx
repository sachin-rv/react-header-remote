
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import './Header.scss';

function getStoredCartCount() {
  try {
    const storedCart = JSON.parse(
      localStorage.getItem('shop-cart') || '[]'
    );
    const items: unknown[] = Array.isArray(storedCart)
      ? storedCart
      : typeof storedCart === 'object' &&
          storedCart !== null &&
          'items' in storedCart &&
          Array.isArray(storedCart.items)
        ? storedCart.items
        : [];

    return items.reduce<number>((total, item) => {
      if (
        typeof item === 'object' &&
        item !== null &&
        'quantity' in item &&
        typeof item.quantity === 'number'
      ) {
        return total + item.quantity;
      }

      return total;
    }, 0);
  } catch {
    return 0;
  }
}

const HeaderContent = ({ siteName }: { siteName: string }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(getStoredCartCount);

  useEffect(() => {
    const updateCartCount = () => {
      setCartCount(getStoredCartCount());
    };

    window.addEventListener(
      'shop:cart-updated',
      updateCartCount
    );

    return () => {
      window.removeEventListener(
        'shop:cart-updated',
        updateCartCount
      );
    };
  }, []);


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
  <HeaderContent siteName={siteName} />
);

export default Header;
