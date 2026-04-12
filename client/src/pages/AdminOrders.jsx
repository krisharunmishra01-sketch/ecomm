import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const loadOrders = () => api('/orders').then(setOrders).catch((err) => setError(err.message));
  useEffect(() => { loadOrders(); }, []);

  const deliver = async (id) => {
    try {
      await api(`/orders/${id}/deliver`, { method: 'PUT' });
      loadOrders();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="section-heading"><h1>Admin orders</h1><Link to="/admin/products">Products</Link></div>
      <Message type="error">{error}</Message>
      <div className="stack">
        {orders.map((order) => (
          <article className="list-row" key={order._id}>
            <span>{order.user?.name || 'Deleted user'}</span>
            <strong>${order.totalPrice.toFixed(2)}</strong>
            <span>{order.isPaid ? 'Paid' : 'Unpaid'}</span>
            <span>{order.isDelivered ? 'Delivered' : 'Open'}</span>
            <Link to={`/orders/${order._id}`}>View</Link>
            {!order.isDelivered && <button onClick={() => deliver(order._id)}>Mark delivered</button>}
          </article>
        ))}
      </div>
    </section>
  );
};

export default AdminOrders;
