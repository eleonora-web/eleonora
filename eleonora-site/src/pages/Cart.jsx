import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, resolveImage } from '../utils/helpers';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="section container cart cart--empty">
        <SEO title="კალათა" />
        <h1>კალათა</h1>
        <p>თქვენი კალათა ცარიელია.</p>
        <Link to="/shop" className="btn">დაათვალიერე კოლექცია</Link>
      </div>
    );
  }

  return (
    <div className="section container cart">
      <SEO title="კალათა" />
      <h1>კალათა</h1>
      <div className="cart__list">
        {items.map((item) => (
          <div key={item.lineId} className="cart__item">
            <div className="cart__thumb">
              <img src={resolveImage(item.category, item.image)} alt={item.name} />
            </div>
            <div className="cart__details">
              <h3>{item.name}</h3>
              <p className="cart__meta">
                {item.color && <span>ფერი: {item.color}</span>}
                {item.size && <span>ზომა: {item.size}</span>}
              </p>
              <p className="cart__price">{formatPrice(item.price)}</p>
            </div>
            <div className="cart__qty">
              <button onClick={() => updateQuantity(item.lineId, item.quantity - 1)} aria-label="შემცირება">−</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.lineId, item.quantity + 1)} aria-label="გაზრდა">+</button>
            </div>
            <button className="cart__remove" onClick={() => removeItem(item.lineId)}>წაშლა</button>
          </div>
        ))}
      </div>

      <div className="cart__summary">
        <span>ჯამი</span>
        <strong>{formatPrice(subtotal)}</strong>
      </div>
      <Link to="/checkout" className="btn">გადახდაზე გადასვლა</Link>

      <style>{`
        .cart h1 { font-size: var(--fs-h1); margin-bottom: var(--sp-4); }
        .cart--empty { text-align: center; }
        .cart__list { display: flex; flex-direction: column; gap: var(--sp-3); margin-bottom: var(--sp-4); }
        .cart__item { display: grid; grid-template-columns: 80px 1fr auto auto; align-items: center; gap: var(--sp-3); border-bottom: 1px solid var(--c-hairline); padding-bottom: var(--sp-3); }
        .cart__thumb { width: 80px; aspect-ratio: 3/4; overflow: hidden; background: var(--c-ivory-dim); }
        .cart__thumb img { width: 100%; height: 100%; object-fit: cover; }
        .cart__meta { display: flex; gap: var(--sp-2); font-size: var(--fs-small); color: var(--c-text-muted); }
        .cart__price { color: var(--c-champagne-deep); }
        .cart__qty { display: flex; align-items: center; gap: 8px; }
        .cart__qty button { border: 1px solid var(--c-hairline); background: none; width: 26px; height: 26px; }
        .cart__remove { background: none; border: none; color: var(--c-text-muted); text-decoration: underline; font-size: var(--fs-small); }
        .cart__summary { display: flex; justify-content: space-between; font-size: 1.1rem; margin-bottom: var(--sp-3); padding-top: var(--sp-2); border-top: 1px solid var(--c-hairline); }
        @media (max-width: 640px) { .cart__item { grid-template-columns: 60px 1fr; grid-template-rows: auto auto; } }
      `}</style>
    </div>
  );
}
