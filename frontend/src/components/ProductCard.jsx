import { Link } from 'react-router-dom';
import { getProductImage, formatPrice, handleImgError } from '../utils/format';

const ProductCard = ({ producto }) => {
  return (
    <Link to={`/products/${producto.id}`} className="product-card">
      <div className="product-card-img">
        <img
          src={getProductImage(producto)}
          alt={producto.nombre}
          loading="lazy"
          onError={handleImgError}
        />
      </div>
      {producto.categoria && (
        <span className="product-card-cat">{producto.categoria.nombre}</span>
      )}
      <h3 className="product-card-name">{producto.nombre}</h3>
      <p className="product-card-desc">{producto.descripcion}</p>
      <p className="product-card-price">{formatPrice(producto.precio)}</p>
      <span className="btn btn-primary">Ver más</span>
    </Link>
  );
};

export default ProductCard;
