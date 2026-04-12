import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';
import { useCart } from '../context/CartContext.jsx';

const Checkout = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState({ line1: '', city: '', postalCode: '', country: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const order = await api('/orders', {
        method: 'POST',
        body: JSON.stringify({ orderItems: cartItems, shippingAddress, paymentMethod: 'card' })
      });
      clearCart();
      navigate(`/orders/${order._id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="narrow">
      <h1>Checkout</h1>
      <Message type="error">{error}</Message>
      <form className="form" onSubmit={submit}>
        <input required placeholder="Address line" value={shippingAddress.line1} onChange={(e) => setShippingAddress({ ...shippingAddress, line1: e.target.value })} />
        <input required placeholder="City" value={shippingAddress.city} onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })} />
        <input required placeholder="Postal code" value={shippingAddress.postalCode} onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })} />
        <input required placeholder="Country" value={shippingAddress.country} onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })} />
        <p>Cart subtotal: ${subtotal.toFixed(2)}</p>
        <button disabled={!cartItems.length}>Place order</button>
      </form>
    </section>
  );
};

export default Checkout;
