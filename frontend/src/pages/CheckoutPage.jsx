import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard } from 'lucide-react';
import { checkoutCarrito, crearCarrito, crearItemCarrito } from '../api/client.js';
import { useCart } from '../context/CartProvider.jsx';

function CheckoutPage({ auth }) {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orden, setOrden] = useState(null);

  const handleCheckout = async () => {
    if (!auth.token) {
      navigate('/login');
      return;
    }

    if (!auth.usuarioId) {
      setError('No se pudo identificar el usuario logueado. Volve a iniciar sesion.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const carrito = await crearCarrito(auth.usuarioId, auth.token);
      await Promise.all(
        cartItems.map((item) =>
          crearItemCarrito(
            {
              carritoId: carrito.id,
              productoId: item.id,
              cantidad: item.quantity,
            },
            auth.token,
          ),
        ),
      );

      const respuesta = await checkoutCarrito(carrito.id, auth.token);
      setOrden(respuesta.data);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0 && !orden) {
    return (
      <section className="empty-state">
        <h1>Checkout</h1>
        <p>No hay productos para comprar.</p>
        <Link className="button" to="/productos">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-layout">
      <div>
        <h1>Checkout</h1>
        {error && <p className="alert alert-error">{error}</p>}
        {orden ? (
          <div className="alert alert-ok">
            Compra confirmada. Orden #{orden.id} por USD {orden.total.toLocaleString('es-AR')}.
          </div>
        ) : (
          <>
            <div className="checkout-items">
              {cartItems.map((item) => (
                <div className="checkout-line" key={item.id}>
                  <span>{item.nombre}</span>
                  <strong>
                    {item.quantity} x USD {item.precio.toLocaleString('es-AR')}
                  </strong>
                </div>
              ))}
            </div>
            <button className="button" type="button" onClick={handleCheckout} disabled={loading || !auth.token}>
              <CreditCard size={18} aria-hidden="true" />
              {loading ? 'Procesando...' : 'Confirmar compra'}
            </button>
            {!auth.token && <p className="muted">Necesitas iniciar sesion para confirmar.</p>}
          </>
        )}
      </div>

      <aside className="summary-panel">
        <span>Total a pagar</span>
        <strong>USD {(orden?.total || cartTotal).toLocaleString('es-AR')}</strong>
      </aside>
    </section>
  );
}

export default CheckoutPage;
