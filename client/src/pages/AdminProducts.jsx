import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';

const emptyProduct = { name: '', image: '', brand: '', category: '', description: '', price: 0, countInStock: 0, featured: false };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState('');
  const [error, setError] = useState('');

  const loadProducts = () => api('/products?limit=100').then((data) => setProducts(data.products)).catch((err) => setError(err.message));
  useEffect(() => { loadProducts(); }, []);

  const edit = (product) => {
    setEditingId(product._id);
    setForm({ ...product });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api(editingId ? `/products/${editingId}` : '/products', {
        method: editingId ? 'PUT' : 'POST',
        body: JSON.stringify({ ...form, price: Number(form.price), countInStock: Number(form.countInStock) })
      });
      setForm(emptyProduct);
      setEditingId('');
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await api(`/products/${id}`, { method: 'DELETE' });
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="section-heading"><h1>Admin products</h1><Link to="/admin/orders">Orders</Link></div>
      <Message type="error">{error}</Message>
      <form className="form admin-form" onSubmit={submit}>
        <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <input required placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
        <input required placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input required type="number" min="0" step="0.01" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input required type="number" min="0" placeholder="Stock" value={form.countInStock} onChange={(e) => setForm({ ...form, countInStock: e.target.value })} />
        <textarea required placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <label className="checkbox"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
        <button>{editingId ? 'Update product' : 'Create product'}</button>
      </form>
      <div className="stack">
        {products.map((product) => (
          <article className="list-row" key={product._id}>
            <span>{product.name}</span>
            <strong>${product.price.toFixed(2)}</strong>
            <span>{product.countInStock} stock</span>
            <button className="secondary" onClick={() => edit(product)}>Edit</button>
            <button className="danger" onClick={() => remove(product._id)}>Delete</button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AdminProducts;
