import { useEffect, useState } from 'react';
import { api, money } from '../api.js';

const empty = { name: '', description: '', price: '', category: '', image: '', stock: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  const load = () =>
    api('/products?limit=50')
      .then((d) => setProducts(d.products))
      .catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    const body = { ...form, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editingId) {
        await api(`/products/${editingId}`, { method: 'PUT', body });
        setMsg('Product updated');
      } else {
        await api('/products', { method: 'POST', body });
        setMsg('Product added');
      }
      setForm(empty);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const edit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      image: p.image,
      stock: p.stock,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api(`/products/${id}`, { method: 'DELETE' });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h1>Manage products</h1>
      {error && <p className="alert error">{error}</p>}
      {msg && <p className="alert success">{msg}</p>}

      <form onSubmit={submit} className="card form">
        <h3>{editingId ? 'Edit product' : 'Add product'}</h3>
        <div className="row">
          <label className="grow">Name<input required value={form.name} onChange={set('name')} /></label>
          <label className="grow">Category<input value={form.category} onChange={set('category')} /></label>
        </div>
        <label>Description<textarea rows="2" value={form.description} onChange={set('description')} /></label>
        <label>Image URL<input value={form.image} onChange={set('image')} /></label>
        <div className="row">
          <label className="grow">Price (₹)<input type="number" min="0" required value={form.price} onChange={set('price')} /></label>
          <label className="grow">Stock<input type="number" min="0" required value={form.stock} onChange={set('stock')} /></label>
        </div>
        <div className="row">
          <button className="btn">{editingId ? 'Save changes' : 'Add product'}</button>
          {editingId && (
            <button type="button" className="btn btn-outline" onClick={() => { setEditingId(null); setForm(empty); }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{money(p.price)}</td>
                <td>{p.stock}</td>
                <td className="actions">
                  <button className="btn btn-outline btn-sm" onClick={() => edit(p)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => remove(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
