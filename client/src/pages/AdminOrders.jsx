import { useEffect, useState } from 'react';
import { api, money } from '../api.js';

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const load = () =>
    api('/orders').then(setOrders).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const changeStatus = async (id, status) => {
    try {
      const updated = await api(`/orders/${id}/status`, { method: 'PUT', body: { status } });
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status: updated.status } : o)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h1>Manage orders</h1>
      {error && <p className="alert error">{error}</p>}
      {orders.length === 0 ? (
        <p className="muted">No orders yet.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>#{o._id.slice(-6).toUpperCase()}</td>
                  <td>{o.user?.name}<div className="muted">{o.user?.email}</div></td>
                  <td>{o.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}</td>
                  <td>{money(o.totalPrice)}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td>
                    <select value={o.status} onChange={(e) => changeStatus(o._id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
