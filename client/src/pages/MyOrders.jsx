import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api, money } from '../api.js';

const STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

function Tracker({ status }) {
  if (status === 'Cancelled') return <span className="badge cancelled">Cancelled</span>;
  const current = STEPS.indexOf(status);
  return (
    <div className="tracker">
      {STEPS.map((s, idx) => (
        <div key={s} className={idx <= current ? 'step done' : 'step'}>
          <span className="dot" />
          <small>{s}</small>
        </div>
      ))}
    </div>
  );
}

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const location = useLocation();

  useEffect(() => {
    api('/orders/mine')
      .then(setOrders)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1>My orders</h1>
      {location.state?.placed && <p className="alert success">Order placed successfully!</p>}
      {error && <p className="alert error">{error}</p>}
      {loading ? (
        <p className="muted">Loading...</p>
      ) : orders.length === 0 ? (
        <p className="muted">You have not placed any orders yet.</p>
      ) : (
        orders.map((o) => (
          <div className="card order" key={o._id}>
            <div className="row-between">
              <div>
                <strong>Order #{o._id.slice(-6).toUpperCase()}</strong>
                <div className="muted">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <strong>{money(o.totalPrice)}</strong>
            </div>
            <Tracker status={o.status} />
            <ul className="items">
              {o.items.map((i) => (
                <li key={i.product}>{i.name} × {i.quantity} — {money(i.price * i.quantity)}</li>
              ))}
            </ul>
            <div className="muted">
              Ship to: {o.shippingAddress.fullName}, {o.shippingAddress.address}, {o.shippingAddress.city} {o.shippingAddress.postalCode} • {o.paymentMethod}
            </div>
          </div>
        ))
      )}
    </>
  );
}
