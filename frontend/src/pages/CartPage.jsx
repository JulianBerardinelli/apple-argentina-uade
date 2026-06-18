import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartProvider.jsx';

function getImage(producto) {
  const url = producto.fotos?.[0]?.urlImagen;
  return url ? `${url}?wid=180&hei=180&fmt=jpeg&qlt=90` : '';
}

function CartPage() {
  const { cartItems, cartTotal, cartCount, removeFromCart } = useCart();

  return (
    <section>
      <div className="section-heading">
        <div>
          <h1>Carrito</h1>
          {cartItems.length > 0 && <p>{cartCount} productos agregados</p>}
        </div>
        <Link className="button button-outline" to="/productos">
          Seguir comprando
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty-state compact">Tu carrito esta vacio.</p>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                {getImage(item) ? (
                  <img src={getImage(item)} alt={item.nombre} />
                ) : (
                  <div className="product-image-placeholder small">Sin imagen</div>
                )}
                <div>
                  <h2>{item.nombre}</h2>
                  <p>Cantidad: {item.quantity}</p>
                  <strong>USD {(item.precio * item.quantity).toLocaleString('es-AR')}</strong>
                </div>
                <button className="icon-button danger" type="button" onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={17} aria-hidden="true" />
                  Quitar
                </button>
              </article>
            ))}
          </div>

          <aside className="summary-panel">
            <span>Total</span>
            <strong>USD {cartTotal.toLocaleString('es-AR')}</strong>
            <Link className="button" to="/checkout">
              Finalizar compra
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;
