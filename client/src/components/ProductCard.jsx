import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../api.js';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const out = product.stock === 0;

  return (
    <div className="card product-card">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="card-body">
        <span className="tag">{product.category}</span>
        <Link to={`/product/${product._id}`} className="product-name">{product.name}</Link>
        <div className="row-between">
          <strong>{money(product.price)}</strong>
          <span className={out ? 'stock out' : 'stock'}>
            {out ? 'Out of stock' : `${product.stock} in stock`}
          </span>
        </div>
        <button className="btn full" disabled={out} onClick={() => addToCart(product)}>
          {out ? 'Unavailable' : 'Add to cart'}
        </button>
      </div>
    </div>
  );
}
