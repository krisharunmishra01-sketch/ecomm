import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';

const Order = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadOrder = () => api(`/orders/${id}`).then(setOrder).catch((err) => setError(err.message));
  useEffect(() => { loadOrder(); }, [id]);

  const markPaid = async () => {
    try {
      await api(`/orders/${id}/pay`, { method: 'PUT', body: JSON.stringify({ status: 'completed' }) });
      setMessage('Payment recorded');
      loadOrder();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!order) return <section><Message type="error">{error}</Message><p>Loading order...</p></section>;

  return (
    <section className="split">
      <div>
        <h1>Order {order._id}</h1>
        <Message>{message}</Message>
        <Message type="error">{error}</Message>
        <p>{order.shippingAddress.line1}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
        <p>Status: {order.isPaid ? 'Paid' : 'Payment due'} · {order.isDelivered ? 'Delivered' : 'Preparing shipment'}</p>
        <div className="stack">
          {order.orderItems.map((item) => (
            <article className="cart-item" key={item.product}>
              <img src={item.image} alt={item.name} />
              <div><h3>{item.name}</h3><p>{item.qty} x ${item.price.toFixed(2)}</p></div>
            </article>
          ))}
        </div>
      </div>
      <aside className="summary">
        <h2>Totals</h2>
        <p>Items: ${order.itemsPrice.toFixed(2)}</p>
        <p>Shipping: ${order.shippingPrice.toFixed(2)}</p>
        <p>Tax: ${order.taxPrice.toFixed(2)}</p>
        <strong>Total: ${order.totalPrice.toFixed(2)}</strong>
        {!order.isPaid && <button onClick={markPaid}>Mark paid</button>}
      </aside>
    </section>
  );
};

export default Order;
