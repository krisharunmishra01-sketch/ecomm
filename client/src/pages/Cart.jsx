import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, subtotal } = useCart();
  const navigate = useNavigate();

  return (
    <section>
      <div className="section-heading"><h1>Cart</h1><strong>${subtotal.toFixed(2)}</strong></div>
      {cartItems.length === 0 ? <p>Your cart is empty. <Link to="/products">Shop products</Link></p> : (
        <div className="split">
          <div className="stack">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.product}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>${item.price.toFixed(2)}</p>
                </div>
                <select value={item.qty} onChange={(e) => addToCart({ ...item, _id: item.product }, Number(e.target.value))}>
                  {Array.from({ length: item.countInStock }, (_, index) => index + 1).map((value) => <option key={value}>{value}</option>)}
                </select>
                <button className="secondary" onClick={() => removeFromCart(item.product)}>Remove</button>
              </article>
            ))}
          </div>
          <aside className="summary">
            <h2>Order summary</h2>
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Shipping and tax are calculated at checkout.</p>
            <button onClick={() => navigate('/checkout')}>Checkout</button>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;
