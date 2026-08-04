import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice, resolveImage } from '../utils/helpers';

export default function ProductCard({ product }) {
  const { isSaved, toggle } = useWishlist();
  const src = resolveImage(product.category, product.image);
  const saved = isSaved(product.id);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__link">
        <div className="product-card__frame">
          {src ? (
            <img src={src} alt={product.name} loading="lazy" />
          ) : (
            <div className="product-card__placeholder" aria-hidden="true" />
          )}
        </div>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">{formatPrice(product.price)}</p>
      </Link>
      <button
        className={`product-card__wishlist ${saved ? 'is-saved' : ''}`}
        aria-pressed={saved}
        aria-label={saved ? 'ამოშალე სასურველებიდან' : 'დაამატე სასურველებში'}
        onClick={() => toggle(product.id)}
      >
        <FiHeart />
      </button>
      <style>{`
        .product-card { position: relative; }
        .product-card__frame { aspect-ratio: 3 / 4; overflow: hidden; background: var(--c-ivory-dim); margin-bottom: var(--sp-2); }
        .product-card__frame img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--dur-slow) var(--ease-editorial); }
        .product-card__link:hover .product-card__frame img { transform: scale(1.12); }
        .product-card__placeholder {
          width: 100%; height: 100%;
          background: repeating-linear-gradient(135deg, var(--c-ivory-dim), var(--c-ivory-dim) 10px, var(--c-ivory) 10px, var(--c-ivory) 20px);
        }
        .product-card__name { font-size: 1rem; font-weight: 500; }
        .product-card__price { font-size: 0.85rem; color: var(--c-text-muted); margin-top: 2px; }
        .product-card__wishlist {
          position: absolute; top: 10px; right: 10px;
          background: color-mix(in srgb, var(--c-ivory) 85%, transparent);
          border: none; border-radius: 50%;
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem;
        }
        .product-card__wishlist.is-saved { color: var(--c-champagne-deep); }
      `}</style>
    </div>
  );
}
