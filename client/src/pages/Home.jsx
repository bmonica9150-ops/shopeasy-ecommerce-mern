import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Home() {
  const [data, setData] = useState({ products: [], pages: 1, categories: [] });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // small debounce so we don't hit the API on every keystroke
    const t = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const q = new URLSearchParams({ page, limit: 8 });
        if (search) q.set('search', search);
        if (category !== 'All') q.set('category', category);
        setData(await api(`/products?${q}`));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [search, category, page]);

  return (
    <>
      <h1>Shop</h1>
      <div className="filters">
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option>All</option>
          {data.categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {error && <p className="alert error">{error}</p>}
      {loading ? (
        <p className="muted">Loading products...</p>
      ) : data.products.length === 0 ? (
        <p className="muted">No products found.</p>
      ) : (
        <div className="grid">
          {data.products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}

      {data.pages > 1 && (
        <div className="pager">
          <button className="btn btn-outline btn-sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
          <span>Page {page} of {data.pages}</span>
          <button className="btn btn-outline btn-sm" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </>
  );
}
