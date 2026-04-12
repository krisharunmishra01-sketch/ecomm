import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadProduct = () => api(`/products/${id}`).then(setProduct).catch((err) => setError(err.message));
  useEffect(() => { loadProduct(); }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api(`/products/${id}/reviews`, { method: 'POST', body: JSON.stringify(review) });
      setMessage('Review added');
      setReview({ rating: 5, comment: '' });
      loadProduct();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!product) return <section><Message type="error">{error}</Message><p>Loading product...</p></section>;

  return (
    <section className="product-detail">
      <img src={product.image} alt={product.name} />
      <div>
        <p className="eyebrow">{product.brand}</p>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p><strong>${product.price.toFixed(2)}</strong> · {product.countInStock} in stock</p>
        <div className="row">
          <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
            {Array.from({ length: product.countInStock }, (_, index) => index + 1).map((value) => <option key={value}>{value}</option>)}
          </select>
          <button disabled={!product.countInStock} onClick={() => { addToCart(product, qty); navigate('/cart'); }}>Add to cart</button>
        </div>
        <Message>{message}</Message>
        <Message type="error">{error}</Message>
        <h2>Reviews</h2>
        {product.reviews.length === 0 && <p>No reviews yet.</p>}
        {product.reviews.map((item) => <div className="review" key={item._id}><strong>{item.name}</strong><p>{item.rating} stars · {item.comment}</p></div>)}
        {user ? (
          <form onSubmit={submitReview} className="form compact">
            <select value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
              {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} stars</option>)}
            </select>
            <textarea required placeholder="Write a review" value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} />
            <button>Submit review</button>
          </form>
        ) : <p>Login to write a review.</p>}
      </div>
    </section>
  );
};

export default Product;
