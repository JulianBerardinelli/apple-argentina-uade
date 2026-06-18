import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { getProducto } from '../api/client.js';
import { useCart } from '../context/CartProvider.jsx';

function getImage(producto) {
  const url = producto?.fotos?.[0]?.urlImagen;
  return url ? `${url}?wid=700&hei=560&fmt=jpeg&qlt=90` : '';
}

function ProductDetailPage({ token }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setProducto(null);
      setLoading(false);
      return;
    }

    let activo = true;
    setLoading(true);
    setError('');

    getProducto(id, token)
      .then((data) => {
        if (activo) {
          setProducto(data);
        }
      })
      .catch((err) => {
        if (activo) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (activo) {
          setLoading(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [id, token]);

  const handleAddToCart = () => {
    addToCart(producto);
    navigate('/carrito');
  };

  if (!token) {
    return (
      <section className="empty-state">
        <h1>Detalle del producto</h1>
        <p>Inicia sesion para consultar el producto en la API.</p>
        <Link className="button" to="/login">
          Iniciar sesion
        </Link>
      </section>
    );
  }

  if (loading) {
    return <p className="status-text">Cargando producto...</p>;
  }

  if (error) {
    return <p className="alert alert-error">{error}</p>;
  }

  if (!producto) {
    return <p className="empty-state compact">No se encontro el producto.</p>;
  }

  const sinStock = producto.stock <= 0;

  return (
    <section className="detail-layout">
      <Link className="back-link" to="/productos">
        <ArrowLeft size={18} aria-hidden="true" />
        Volver al catalogo
      </Link>

      <div className="detail-grid">
        <div className="detail-image">
          {getImage(producto) ? (
            <img src={getImage(producto)} alt={producto.nombre} />
          ) : (
            <div className="product-image-placeholder large">Sin imagen</div>
          )}
        </div>

        <div className="detail-info">
          <span className="tag">{producto.categoria?.nombre || 'Sin categoria'}</span>
          <h1>{producto.nombre}</h1>
          <p>{producto.descripcion}</p>
          <strong className="detail-price">USD {producto.precio.toLocaleString('es-AR')}</strong>
          <p className={sinStock ? 'stock stock-empty' : 'stock'}>{sinStock ? 'Sin stock' : `Stock: ${producto.stock}`}</p>
          <button className="button" type="button" onClick={handleAddToCart} disabled={sinStock}>
            <ShoppingCart size={18} aria-hidden="true" />
            {sinStock ? 'No disponible' : 'Agregar al carrito'}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
