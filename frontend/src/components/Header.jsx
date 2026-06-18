import { Link, NavLink } from 'react-router-dom';
import { LogOut, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartProvider.jsx';

function Header({ auth, onLogout }) {
  const { cartCount } = useCart();

  return (
    <header className="app-header">
      <Link className="brand" to="/productos">
        Apple Argentina
      </Link>

      <nav className="main-nav" aria-label="Principal">
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/carrito" className="cart-link">
          <ShoppingCart size={18} aria-hidden="true" />
          Carrito
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </NavLink>
      </nav>

      <div className="session-actions">
        {auth.token ? (
          <>
            <span className="session-email">{auth.email}</span>
            <button className="icon-button" type="button" onClick={onLogout}>
              <LogOut size={17} aria-hidden="true" />
              Salir
            </button>
          </>
        ) : (
          <Link className="button button-outline" to="/login">
            Iniciar sesion
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
