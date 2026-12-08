import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { money } from '../api.js';

export default function Cart() {
  const { items, updateQty, removeFromCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <>
        <h1>Your cart</h1>
        <p className="muted">Your cart is empty. <Link to="/">Continue shopping</Link></p>
      </>
    );
  }

  return (
    <>
      <h1>Your cart</h1>
      <div className="cart-list">
        {items.map((i) => (
          <div className="cart-row card" key={i._id}>
            <img src={i.image} alt={i.name} />
            <div className="grow">
              <Link to={`/product/${i._id}`}><strong>{i.name}</strong></Link>
              <div className="muted">{money(i.price)} each</div>
            </div>
            <input
              type="number"
              min="1"
              max={i.stock}
              value={i.quantity}
              onChange={(e) => updateQty(i._id, Number(e.target.value) || 1)}
              style={{ width: 70 }}
            />
            <strong style={{ minWidth: 90, textAlign: 'right' }}>{money(i.price * i.quantity)}</strong>
            <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(i._id)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="summary card">
        <div className="row-between"><span>Total</span><strong>{money(total)}</strong></div>
        <button
          className="btn full"
          onClick={() => navigate(user ? '/checkout' : '/login', { state: { from: '/checkout' } })}
        >
          {user ? 'Proceed to checkout' : 'Login to checkout'}
        </button>
      </div>
    </>
  );
}
