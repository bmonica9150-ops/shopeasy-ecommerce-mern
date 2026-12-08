import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, money } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (items.length === 0) {
    return <p className="muted">Your cart is empty. <Link to="/">Go shopping</Link></p>;
  }

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await api('/orders', {
        method: 'POST',
        body: {
          items: items.map((i) => ({ product: i._id, quantity: i.quantity })),
          shippingAddress: form,
          paymentMethod,
        },
      });
      clearCart();
      navigate('/orders', { state: { placed: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="checkout">
      <form onSubmit={submit} className="card form">
        <h1>Checkout</h1>
        {error && <p className="alert error">{error}</p>}
        <label>Full name<input required value={form.fullName} onChange={set('fullName')} /></label>
        <label>Phone<input required value={form.phone} onChange={set('phone')} /></label>
        <label>Address<input required value={form.address} onChange={set('address')} /></label>
        <div className="row">
          <label className="grow">City<input required value={form.city} onChange={set('city')} /></label>
          <label className="grow">Postal code<input required value={form.postalCode} onChange={set('postalCode')} /></label>
        </div>
        <label>
          Payment method
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="COD">Cash on delivery</option>
            <option value="UPI">UPI (demo)</option>
            <option value="Card">Card (demo)</option>
          </select>
        </label>
        <button className="btn full" disabled={busy}>{busy ? 'Placing order...' : `Place order • ${money(total)}`}</button>
      </form>

      <div className="card summary">
        <h3>Order summary</h3>
        {items.map((i) => (
          <div className="row-between" key={i._id}>
            <span>{i.name} × {i.quantity}</span>
            <span>{money(i.price * i.quantity)}</span>
          </div>
        ))}
        <hr />
        <div className="row-between"><strong>Total</strong><strong>{money(total)}</strong></div>
      </div>
    </div>
  );
}
