import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';
import ProductCard from '../components/ProductCard.jsx';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const categories = [
    {
      name: 'Bags',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80'
    },
    {
      name: 'Electronics',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80'
    },
    {
      name: 'Home',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=80'
    }
  ];

  useEffect(() => {
    api('/products/featured').then(setProducts).catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Modern essentials</p>
          <h1>Fresh finds for work, home, and weekend plans.</h1>
          <p>Sharp everyday goods, clear prices, and checkout that keeps pace.</p>
          <div className="hero-actions">
            <Link className="button" to="/products">Shop new arrivals</Link>
            <Link className="ghost-button" to="/products?sort=price-asc">Browse deals</Link>
          </div>
        </div>
      </section>
      <section className="service-strip" aria-label="Store highlights">
        <div><strong>Free shipping</strong><span>Orders over $100</span></div>
        <div><strong>Live inventory</strong><span>Only available stock sells</span></div>
        <div><strong>Secure accounts</strong><span>JWT protected checkout</span></div>
      </section>
      <section>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Shop by mood</p>
            <h2>Start with a category</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-tile" to={`/products?category=${category.name}`} key={category.name}>
              <img src={category.image} alt={`${category.name} collection`} />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>
      <section>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Customer picks</p>
            <h2>Featured products</h2>
          </div>
          <Link to="/products">View all</Link>
        </div>
        <Message type="error">{error}</Message>
        <div className="grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div>
      </section>
    </>
  );
};

export default Home;
