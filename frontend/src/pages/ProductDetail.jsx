import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../context/CartProvider';
import { formatPrice, getProductImage, PLACEHOLDER_IMG, handleImgError } from '../utils/format';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fotoActiva, setFotoActiva] = useState(null);

  useEffect(() => {
    const cargarProducto = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await productService.getById(id);
        setProducto(data);
        setFotoActiva(getProductImage(data));
      } catch (err) {
        setError(
          err?.response?.status === 404
            ? 'No encontramos ese producto.'
            : 'No se pudo cargar el producto.'
        );
      } finally {
        setLoading(false);
      }
    };
    cargarProducto();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(producto);
    navigate('/cart');
  };

  if (loading) return <div className="page"><Loader mensaje="Cargando producto..." /></div>;
  if (error)
    return (
      <div className="page">
        <div className="container">
          <ErrorMessage mensaje={error} />
          <Link to="/products" className="btn btn-secondary">
            ← Volver a la tienda
          </Link>
        </div>
      </div>
    );
  if (!producto) return null;

  const sinStock = producto.stock <= 0;
  const fotos = producto.fotos && producto.fotos.length > 0 ? producto.fotos : [];

  return (
    <div className="page">
      <div className="container">
        <Link to="/products" className="btn-link" style={{ marginBottom: 24, display: 'inline-block' }}>
          ← Tienda
        </Link>

        <div className="detail">
          <div className="detail-gallery">
            <div className="detail-gallery-main">
              <img
                src={fotoActiva || PLACEHOLDER_IMG}
                alt={producto.nombre}
                onError={handleImgError}
              />
            </div>

            {fotos.length > 1 && (
              <div className="detail-thumbs">
                {fotos.map((f) => (
                  <button
                    key={f.id}
                    className="detail-thumb"
                    onClick={() => setFotoActiva(f.urlImagen)}
                  >
                    <img src={f.urlImagen} alt={producto.nombre} onError={handleImgError} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            {producto.categoria && (
              <span className="detail-cat">{producto.categoria.nombre}</span>
            )}
            <h1>{producto.nombre}</h1>
            <p className="detail-desc">{producto.descripcion}</p>
            <p className="detail-price">{formatPrice(producto.precio)}</p>

            <p className="detail-stock">
              {sinStock
                ? 'Sin stock por el momento'
                : `${producto.stock} unidades disponibles`}
            </p>

            <div className="detail-actions">
              <button
                className="btn btn-primary"
                onClick={handleAddToCart}
                disabled={sinStock}
              >
                {sinStock ? 'No disponible' : 'Agregar al carrito'}
              </button>
              <Link to="/cart" className="btn btn-secondary">
                Ver carrito
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
