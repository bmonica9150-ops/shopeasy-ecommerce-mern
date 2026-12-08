import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, money } from '../api.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api(`/products/${id}`).then(setProduct).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="alert error">{error}</p>;
  if (!product) return <p className="muted">Loading...</p>;

  const out = product.stock === 0;

  return (
    <div className="detail">
      <img src={product.image} alt={product.name} />
      <div>
        <span className="tag">{product.category}</span>
        <h1>{product.name}</h1>
        <h2>{money(product.price)}</h2>
        <p>{product.description}</p>
        <p className={out ? 'stock out' : 'stock'}>
          {out ? 'Out of stock' : `${product.stock} available`}
        </p>

        {!out && (
          <div className="row">
            <label>Qty</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(Number(e.target.value) || 1, product.stock)))}
              style={{ width: 80 }}
            />
          </div>
        )}

        <div className="row">
          <button
            className="btn"
            disabled={out}
            onClick={() => { addToCart(product, qty); setAdded(true); }}
          >
            Add to cart
          </button>
          {added && <button className="btn btn-outline" onClick={() => navigate('/cart')}>Go to cart</button>}
        </div>
      </div>
    </div>
  );
}
