import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartProvider';
import { useAuth } from '../context/AuthContext';
import { checkoutService } from '../services/checkoutService';
import { formatPrice } from '../utils/format';
import ErrorMessage from '../components/ErrorMessage';

const Checkout = () => {
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();
  const { user } = useAuth();

  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState(null);
  const [orden, setOrden] = useState(null);

  const confirmarCompra = async () => {
    setProcesando(true);
    setError(null);
    try {
      const ordenGenerada = await checkoutService.comprar(user.id, cartItems);
      setOrden(ordenGenerada);
      clearCart();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          'No se pudo procesar la compra. Intentá nuevamente.'
      );
    } finally {
      setProcesando(false);
    }
  };

  if (orden) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div style={{ fontSize: 56 }}>✅</div>
            <h2>¡Gracias por tu compra, {user?.nombre}!</h2>
            <p>
              Tu orden <strong>#{orden.id}</strong> fue generada por un total de{' '}
              <strong>{formatPrice(orden.total)}</strong>.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <Link to="/orders" className="btn btn-primary">
                Ver mis órdenes
              </Link>
              <Link to="/products" className="btn btn-secondary">
                Seguir comprando
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <h2>No hay nada para pagar</h2>
            <p>Agregá productos al carrito antes de finalizar la compra.</p>
            <Link to="/products" className="btn btn-primary">
              Ir a la tienda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">Finalizar compra</h1>
        <p className="section-subtitle">
          Comprando como <strong>{user?.email}</strong>
        </p>

        {error && <ErrorMessage mensaje={error} />}

        <div className="cart-layout">
          <div>
            {cartItems.map((item) => (
              <div key={item.id} className="order-line" style={{ fontSize: 16, padding: '10px 0' }}>
                <span>
                  {item.nombre} × {item.quantity}
                </span>
                <span>{formatPrice(item.precio * item.quantity)}</span>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h3>Total a pagar</h3>
            <div className="cart-summary-row">
              <span>Productos ({totalItems})</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="cart-summary-total">
              <span>Total</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>

            <button
              className="btn btn-primary btn-block"
              style={{ marginTop: 20 }}
              onClick={confirmarCompra}
              disabled={procesando}
            >
              {procesando ? 'Procesando...' : 'Confirmar compra'}
            </button>
            <Link to="/cart" className="btn btn-secondary btn-block" style={{ marginTop: 12 }}>
              Volver al carrito
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
