import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../services/productService';
import { CATEGORIES } from '../data/categories';
import ProductCard from '../components/ProductCard';
import CollectionCard from '../components/CollectionCard';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';
import Skeleton from '../components/Skeleton';
import SEO from '../components/SEO';

const PAGE_SIZE = 8;

export default function Shop({ group }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const query = searchParams.get('q') ?? '';
  const categoryParam = searchParams.get('category');

  const [filters, setFilters] = useState({
    categories: categoryParam ? [categoryParam] : [],
    colors: [],
    sizes: [],
    sort: 'default',
  });

  useEffect(() => {
    getProducts().then((data) => {
      setAllProducts(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    setPage(1);
  }, [filters, query, group]);

  const groupCategories = useMemo(
    () => (group ? CATEGORIES.filter((c) => c.group === group).map((c) => c.slug) : null),
    [group]
  );

  const filtered = useMemo(() => {
    let list = allProducts;
    if (groupCategories) list = list.filter((p) => groupCategories.includes(p.category));
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (filters.categories.length) list = list.filter((p) => filters.categories.includes(p.category));
    if (filters.colors.length) list = list.filter((p) => p.colors?.some((c) => filters.colors.includes(c)));
    if (filters.sizes.length) list = list.filter((p) => p.sizes?.some((s) => filters.sizes.includes(s)));
    if (filters.sort === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (filters.sort === 'name-desc') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [allProducts, groupCategories, query, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const showCollectionTiles = !group && !categoryParam && !query;

  return (
    <div className="section container shop">
      <SEO title={group ? group[0].toUpperCase() + group.slice(1) : 'Shop'} description="ELEONORA-ს კოლექციები — Signature Dresses, Menswear და Daily Essentials." />
      <header className="shop__intro">
        <p className="eyebrow">The Atelier</p>
        <h1>{group ? group[0].toUpperCase() + group.slice(1) : 'Shop'}</h1>
        {query && <p className="shop__query">ძებნის შედეგები: "{query}"</p>}
      </header>

      {showCollectionTiles && (
        <div className="shop__collections">
          {CATEGORIES.map((cat) => (
            <CollectionCard key={cat.slug} category={cat} />
          ))}
        </div>
      )}

      <div className="shop__body">
        <Filters filters={filters} onChange={(f) => { setFilters(f); setSearchParams(query ? { q: query } : {}); }} />

        <div>
          <div className="shop__grid">
            {loading
              ? Array.from({ length: PAGE_SIZE }).map((_, i) => <Skeleton key={i} />)
              : pageItems.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          {!loading && filtered.length === 0 && <p className="shop__empty">პროდუქცია ვერ მოიძებნა.</p>}
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>

      <style>{`
        .shop__intro { margin-bottom: var(--sp-4); }
        .shop__intro h1 { font-size: var(--fs-h1); margin-top: var(--sp-1); }
        .shop__query { color: var(--c-text-muted); margin-top: var(--sp-1); }
        .shop__collections { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--sp-4); margin-bottom: var(--sp-6); }
        .shop__body { display: grid; grid-template-columns: 220px 1fr; gap: var(--sp-5); align-items: start; }
        .shop__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: var(--sp-4); }
        .shop__empty { color: var(--c-text-muted); padding: var(--sp-4) 0; }
        @media (max-width: 900px) { .shop__body { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
