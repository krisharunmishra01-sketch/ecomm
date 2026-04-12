import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const Header = () => {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="site-header">
      <Link className="brand" to="/"><span>E</span>comm</Link>
      <nav>
        <NavLink to="/products">Shop</NavLink>
        <NavLink className="cart-link" to="/cart">Cart <span>{count}</span></NavLink>
        {user ? (
          <>
            <NavLink to="/profile">{user.name}</NavLink>
            {user.isAdmin && <NavLink to="/admin/products">Admin</NavLink>}
            <button className="link-button" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  );
};

export default Header;
