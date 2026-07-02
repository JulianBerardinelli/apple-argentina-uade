import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartProvider';
import { useAuth } from '../context/AuthContext';
import { getProductImage, formatPrice, handleImgError } from '../utils/format';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } =
    useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate(isAuthenticated ? '/checkout' : '/login', {
      state: { from: '/checkout' },
    });
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">Tu carrito</h1>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <h2>Tu carrito está vacío</h2>
            <p>Descubrí los últimos productos de Apple.</p>
            <Link to="/products" className="btn btn-primary">
              Ir a la tienda
            </Link>
          </div>
        ) : (
          <>
            <p className="section-subtitle">
              Tenés {totalItems} {totalItems === 1 ? 'producto' : 'productos'} en
              el carrito.
            </p>

            <div className="cart-layout">
              <div>
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <Link to={`/products/${item.id}`} className="cart-item-img">
                      <img src={getProductImage(item)} alt={item.nombre} onError={handleImgError} />
                    </Link>

                    <div>
                      <div className="cart-item-name">{item.nombre}</div>
                      <div className="cart-item-price">
                        {formatPrice(item.precio)} c/u
                      </div>

                      <div className="qty-control" style={{ marginTop: 10 }}>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Restar"
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Sumar"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-right">
                      <strong>{formatPrice(item.precio * item.quantity)}</strong>
                      <button
                        className="btn-link"
                        style={{ color: 'var(--color-danger)' }}
                        onClick={() => removeFromCart(item.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  className="btn-link"
                  style={{ color: 'var(--color-danger)', marginTop: 16 }}
                  onClick={clearCart}
                >
                  Vaciar carrito
                </button>
              </div>

              <aside className="cart-summary">
                <h3>Resumen</h3>
                <div className="cart-summary-row">
                  <span>Productos ({totalItems})</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Envío</span>
                  <span>Gratis</span>
                </div>
                <div className="cart-summary-total">
                  <span>Total</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>

                <button
                  className="btn btn-primary btn-block"
                  style={{ marginTop: 20 }}
                  onClick={handleCheckout}
                >
                  Finalizar compra
                </button>
                <Link
                  to="/products"
                  className="btn btn-secondary btn-block"
                  style={{ marginTop: 12 }}
                >
                  Seguir comprando
                </Link>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
