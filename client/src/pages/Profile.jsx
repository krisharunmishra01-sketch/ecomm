import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Profile = () => {
  const { user, saveUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, email: user.email, password: '' });
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api('/orders/mine').then(setOrders).catch((err) => setError(err.message));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const updated = await api('/users/profile', {
        method: 'PUT',
        body: JSON.stringify({ ...form, password: form.password || undefined })
      });
      saveUser(updated);
      setMessage('Profile updated');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="split">
      <div>
        <h1>Profile</h1>
        <Message>{message}</Message>
        <Message type="error">{error}</Message>
        <form className="form" onSubmit={submit}>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="password" placeholder="New password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button>Save profile</button>
        </form>
      </div>
      <div>
        <h2>My orders</h2>
        <div className="stack">
          {orders.map((order) => (
            <article className="list-row" key={order._id}>
              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
              <strong>${order.totalPrice.toFixed(2)}</strong>
              <span>{order.isPaid ? 'Paid' : 'Payment due'}</span>
              <Link to={`/orders/${order._id}`}>Details</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profile;
