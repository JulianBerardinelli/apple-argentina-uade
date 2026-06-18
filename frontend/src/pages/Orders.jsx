import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { checkoutService } from '../services/checkoutService';
import { useAuth } from '../context/AuthContext';
import { formatPrice, formatDate } from '../utils/format';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const Orders = () => {
  const { user } = useAuth();
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarOrdenes = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await checkoutService.getOrdenesByUsuario(user.id);
        setOrdenes(data);
      } catch (err) {
        setError(
          err?.response?.data?.message || 'No se pudieron cargar tus órdenes.'
        );
      } finally {
        setLoading(false);
      }
    };
    cargarOrdenes();
  }, [user.id]);

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">Mis órdenes</h1>
        <p className="section-subtitle">Historial de tus compras.</p>

        {error ? (
          <ErrorMessage mensaje={error} />
        ) : loading ? (
          <Loader mensaje="Cargando órdenes..." />
        ) : ordenes.length === 0 ? (
          <div className="empty-state">
            <h2>Todavía no tenés compras</h2>
            <p>Cuando finalices una compra, aparecerá acá.</p>
            <Link to="/products" className="btn btn-primary">
              Ir a la tienda
            </Link>
          </div>
        ) : (
          ordenes.map((orden) => (
            <div key={orden.id} className="order-card">
              <div className="order-head">
                <h3>Orden #{orden.id}</h3>
                <span className="badge">{orden.estado}</span>
              </div>

              <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, marginBottom: 14 }}>
                {formatDate(orden.fechaOrden)}
              </p>

              {orden.detalles?.map((det) => (
                <div key={det.id} className="order-line">
                  <span>
                    {det.producto?.nombre || 'Producto'} × {det.cantidad}
                  </span>
                  <span>{formatPrice(det.subtotal)}</span>
                </div>
              ))}

              <div className="order-total">Total: {formatPrice(orden.total)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
