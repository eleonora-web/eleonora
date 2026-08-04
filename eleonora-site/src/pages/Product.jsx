import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, getProductsByCategory } from '../services/productService';
import { CATEGORY_LABELS } from '../data/categories';
import { formatPrice } from '../utils/helpers';
import { useCart } from '../context/CartContext';
import ProductGallery from '../components/ProductGallery';
import ProductSlider from '../components/ProductSlider';
import Breadcrumb from '../components/Breadcrumb';
import Skeleton from '../components/Skeleton';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setAdded(false);
    getProductById(id).then(async (p) => {
      if (!active) return;
      setProduct(p);
      setSize(p?.sizes?.[0] ?? '');
      setColor(p?.colors?.[0] ?? '');
      if (p) {
        const siblings = await getProductsByCategory(p.category);
        setRelated(siblings.filter((s) => s.id !== p.id));
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="section container">
        <Skeleton height="500px" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="section container product-not-found">
        <h1>პროდუქტი ვერ მოიძებნა</h1>
        <Link to="/shop" className="btn">დაბრუნება მაღაზიაში</Link>
      </div>
    );
  }

  function handleAddToCart() {
    addItem(product, { size, color, quantity: 1 });
    setAdded(true);
  }

  return (
    <div className="section container product">
      <SEO title={product.name} description={product.description} />
      <Breadcrumb
        items={[
          { label: 'Shop', to: '/shop' },
          { label: CATEGORY_LABELS[product.category], to: `/shop?category=${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="product__layout">
        <ProductGallery category={product.category} images={product.gallery?.length ? product.gallery : [product.image]} name={product.name} />

        <div className="product__info">
          <p className="eyebrow">{CATEGORY_LABELS[product.category]}</p>
          <h1>{product.name}</h1>
          <p className="product__price">{formatPrice(product.price)}</p>
          <p className="product__description">{product.description}</p>

          {product.craftHours && (
            <div className="product__story">
              ამ ნივთის შექმნას დასჭირდა <strong>{product.craftHours} საათი</strong> და{' '}
              <strong>{product.handFinishedDetails} ხელით შესრულებული დეტალი</strong>.
            </div>
          )}

          {product.colors?.length > 0 && (
            <div className="product__option">
              <span className="product__option-label">ფერი</span>
              <div className="product__option-values">
                {product.colors.map((c) => (
                  <button key={c} className={`product__swatch ${color === c ? 'is-active' : ''}`} onClick={() => setColor(c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes?.length > 0 && (
            <div className="product__option">
              <span className="product__option-label">ზომა</span>
              <div className="product__option-values">
                {product.sizes.map((s) => (
                  <button key={s} className={`product__swatch ${size === s ? 'is-active' : ''}`} onClick={() => setSize(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="product__actions">
            <Button onClick={handleAddToCart}>{added ? 'დამატებულია ✓' : 'დაამატე კალათაში'}</Button>
            <Button variant="ghost" onClick={() => navigate('/cart')}>კალათის ნახვა</Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="product__related">
          <ProductSlider products={related} title="მსგავსი ნივთები" />
        </div>
      )}

      <style>{`
        .product__layout { display: grid; grid-template-columns: 1fr 1fr; gap: var(--sp-6); }
        .product__info h1 { font-size: var(--fs-h1); margin: var(--sp-1) 0 var(--sp-2); }
        .product__price { font-size: 1.2rem; color: var(--c-champagne-deep); margin-bottom: var(--sp-3); }
        .product__description { color: var(--c-text-muted); margin-bottom: var(--sp-3); }
        .product__story { border-top: 1px solid var(--c-hairline); border-bottom: 1px solid var(--c-hairline); padding: var(--sp-2) 0; margin-bottom: var(--sp-4); font-size: 0.9rem; }
        .product__option { margin-bottom: var(--sp-3); }
        .product__option-label { display: block; font-size: var(--fs-small); text-transform: uppercase; letter-spacing: 0.08em; color: var(--c-text-muted); margin-bottom: 6px; }
        .product__option-values { display: flex; gap: 8px; flex-wrap: wrap; }
        .product__swatch { border: 1px solid var(--c-hairline); background: transparent; padding: 0.5em 1em; font-size: 0.85rem; }
        .product__swatch.is-active { background: var(--c-text-primary); color: var(--c-ivory); border-color: var(--c-text-primary); }
        .product__actions { display: flex; gap: var(--sp-2); margin-top: var(--sp-4); flex-wrap: wrap; }
        .product__related { margin-top: var(--sp-6); }
        .product-not-found { text-align: center; }
        @media (max-width: 800px) { .product__layout { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
