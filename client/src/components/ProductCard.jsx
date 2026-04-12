import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link className="product-media" to={`/products/${product._id}`}>
        <img src={product.image} alt={product.name} />
        {product.featured && <span className="pill">Featured</span>}
      </Link>
      <div>
        <div className="product-meta">
          <span>{product.brand}</span>
          <span>{product.category}</span>
        </div>
        <h3><Link to={`/products/${product._id}`}>{product.name}</Link></h3>
        <p className="muted">{product.description}</p>
        <div className="rating" aria-label={`${product.rating.toFixed(1)} stars`}>
          <span>{'★'.repeat(Math.round(product.rating || 0)) || '☆'}</span>
          <small>{product.rating.toFixed(1)} ({product.numReviews})</small>
        </div>
        <div className="product-buy">
          <strong>${product.price.toFixed(2)}</strong>
          <small>{product.countInStock ? `${product.countInStock} left` : 'Sold out'}</small>
        </div>
        <button disabled={!product.countInStock} onClick={() => addToCart(product, 1)}>
          {product.countInStock ? 'Add to cart' : 'Sold out'}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
