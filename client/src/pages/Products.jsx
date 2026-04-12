import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';
import Message from '../components/Message.jsx';
import ProductCard from '../components/ProductCard.jsx';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState({ products: [], page: 1, pages: 1 });
  const [query, setQuery] = useState({ keyword: '', category: searchParams.get('category') || '', sort: searchParams.get('sort') || '' });
  const [error, setError] = useState('');

  useEffect(() => {
    setQuery((current) => ({
      ...current,
      category: searchParams.get('category') || '',
      sort: searchParams.get('sort') || current.sort
    }));
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams(Object.entries(query).filter(([, value]) => value));
    api(`/products?${params}`).then(setData).catch((err) => setError(err.message));
  }, [query]);

  return (
    <section>
      <div className="section-heading">
        <h1>Shop</h1>
        <p>{data.count || 0} products</p>
      </div>
      <div className="toolbar">
        <input placeholder="Search products" value={query.keyword} onChange={(e) => setQuery({ ...query, keyword: e.target.value })} />
        <select value={query.category} onChange={(e) => setQuery({ ...query, category: e.target.value })}>
          <option value="">All categories</option>
          <option>Bags</option>
          <option>Electronics</option>
          <option>Home</option>
          <option>Footwear</option>
          <option>Apparel</option>
        </select>
        <select value={query.sort} onChange={(e) => setQuery({ ...query, sort: e.target.value })}>
          <option value="">Newest</option>
          <option value="price-asc">Price low to high</option>
          <option value="price-desc">Price high to low</option>
        </select>
      </div>
      <Message type="error">{error}</Message>
      <div className="grid">{data.products.map((product) => <ProductCard key={product._id} product={product} />)}</div>
    </section>
  );
};

export default Products;
