import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Skeleton from '../components/Skeleton';
import SEO from '../components/SEO';

export default function Wishlist() {
  const { productIds } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((all) => {
      setProducts(all.filter((p) => productIds.includes(p.id)));
      setLoading(false);
    });
  }, [productIds]);

  return (
    <div className="section container wishlist">
      <SEO title="სასურველები" />
      <h1>სასურველები</h1>
      {loading ? (
        <div className="wishlist__grid">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} />)}
        </div>
      ) : products.length === 0 ? (
        <div className="wishlist--empty">
          <p>სასურველების სია ცარიელია.</p>
          <Link to="/shop" className="btn">დაათვალიერე კოლექცია</Link>
        </div>
      ) : (
        <div className="wishlist__grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
      <style>{`
        .wishlist h1 { font-size: var(--fs-h1); margin-bottom: var(--sp-4); }
        .wishlist--empty { text-align: center; }
        .wishlist__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: var(--sp-4); }
      `}</style>
    </div>
  );
}
