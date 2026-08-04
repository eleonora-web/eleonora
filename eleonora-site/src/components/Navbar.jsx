import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiMenu, FiX, FiSearch, FiHeart, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import SearchBar from './SearchBar';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'ისტორია' },
  { to: '/shop', label: 'Shop' },
  { to: '/fit-guide', label: 'Fit Guide' },
  { to: '/diaries', label: 'Diaries' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  return (
    <header className="navbar">
      <div className="container navbar__row">
        <Link to="/" className="navbar__logo" onClick={() => setOpen(false)}>
          ELEONORA
        </Link>

        <button className="navbar__burger" aria-label={open ? 'დახურე მენიუ' : 'გახსენი მენიუ'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <FiX /> : <FiMenu />}
        </button>

        <nav className={`navbar__nav ${open ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'is-active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <button aria-label="ძებნა" onClick={() => setSearchOpen((s) => !s)}>
            <FiSearch />
          </button>
          <Link to="/wishlist" aria-label="სასურველები" className="navbar__icon-link">
            <FiHeart />
            {wishlistCount > 0 && <span className="navbar__badge">{wishlistCount}</span>}
          </Link>
          <Link to="/cart" aria-label="კალათა" className="navbar__icon-link">
            <FiShoppingBag />
            {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="container navbar__search">
          <SearchBar onSubmit={() => setSearchOpen(false)} autoFocus />
        </div>
      )}

      <style>{`
        .navbar { position: sticky; top: 0; z-index: 40; background: color-mix(in srgb, var(--c-ivory) 92%, transparent); backdrop-filter: blur(6px); border-bottom: 1px solid var(--c-hairline); }
        .navbar__row { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); padding: var(--sp-2) 0; }
        .navbar__logo { font-family: var(--font-display); font-size: 1.4rem; letter-spacing: 0.18em; }
        .navbar__nav { display: flex; gap: var(--sp-4); font-size: var(--fs-small); letter-spacing: 0.08em; text-transform: uppercase; }
        .navbar__nav a { padding-bottom: 4px; border-bottom: 1px solid transparent; transition: border-color var(--dur-fast); }
        .navbar__nav a.is-active, .navbar__nav a:hover { border-color: var(--c-champagne-deep); }
        .navbar__actions { display: flex; align-items: center; gap: var(--sp-3); font-size: 1.15rem; }
        .navbar__actions button { background: none; border: none; color: var(--c-text-primary); display: flex; }
        .navbar__icon-link { position: relative; display: flex; }
        .navbar__badge {
          position: absolute; top: -8px; right: -10px;
          background: var(--c-obsidian); color: var(--c-ivory);
          font-size: 0.65rem; width: 16px; height: 16px;
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
        }
        .navbar__burger { display: none; background: none; border: none; font-size: 1.4rem; }
        .navbar__search { padding-bottom: var(--sp-3); }
        @media (max-width: 780px) {
          .navbar__burger { display: block; }
          .navbar__nav {
            position: absolute; top: 100%; left: 0; right: 0;
            flex-direction: column; gap: 0;
            background: var(--c-ivory); border-bottom: 1px solid var(--c-hairline);
            max-height: 0; overflow: hidden; transition: max-height var(--dur-med) var(--ease-editorial);
          }
          .navbar__nav.is-open { max-height: 320px; }
          .navbar__nav a { padding: var(--sp-2) var(--gutter); border-bottom: 1px solid var(--c-hairline); }
        }
      `}</style>
    </header>
  );
}
