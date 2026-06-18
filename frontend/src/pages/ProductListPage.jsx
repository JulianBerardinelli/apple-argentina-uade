import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getCategorias, getProductos } from '../api/client.js';

function getImage(producto) {
  const url = producto.fotos?.[0]?.urlImagen;
  return url ? `${url}?wid=520&hei=420&fmt=jpeg&qlt=90` : '';
}

function ProductListPage({ token }) {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaId, setCategoriaId] = useState('todas');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setProductos([]);
      setCategorias([]);
      setLoading(false);
      return;
    }

    let activo = true;
    setLoading(true);
    setError('');

    Promise.all([getProductos(token), getCategorias(token)])
      .then(([productosData, categoriasData]) => {
        if (activo) {
          setProductos(productosData);
          setCategorias(categoriasData);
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
  }, [token]);

  const productosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return productos.filter((producto) => {
      const nombre = producto.nombre || '';
      const descripcion = producto.descripcion || '';
      const coincideTexto =
        nombre.toLowerCase().includes(texto) ||
        descripcion.toLowerCase().includes(texto);
      const coincideCategoria =
        categoriaId === 'todas' || String(producto.categoria?.id) === categoriaId;

      return coincideTexto && coincideCategoria;
    });
  }, [busqueda, categoriaId, productos]);

  if (!token) {
    return (
      <section className="empty-state">
        <h1>Catalogo Apple</h1>
        <p>Inicia sesion para cargar productos desde la API.</p>
        <Link className="button" to="/login">
          Iniciar sesion
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="section-heading">
        <div>
          <h1>Catalogo Apple</h1>
          {productosFiltrados.length > 0 && (
            <p>{productosFiltrados.length} productos disponibles</p>
          )}
        </div>
        <div className="filters">
          <label className="search-box">
            <Search size={18} aria-hidden="true" />
            <input
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
              placeholder="Buscar producto"
            />
          </label>
          <select value={categoriaId} onChange={(event) => setCategoriaId(event.target.value)}>
            <option value="todas">Todas las categorias</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className="status-text">Cargando productos...</p>
      ) : error ? (
        <p className="alert alert-error">{error}</p>
      ) : productosFiltrados.length === 0 ? (
        <p className="empty-state compact">No se encontraron productos.</p>
      ) : (
        <div className="product-grid">
          {productosFiltrados.map((producto) => (
            <Link className="product-card" to={`/productos/${producto.id}`} key={producto.id}>
              {getImage(producto) ? (
                <img src={getImage(producto)} alt={producto.nombre} />
              ) : (
                <div className="product-image-placeholder">Sin imagen</div>
              )}
              <div className="product-card-body">
                <span className="tag">{producto.categoria?.nombre || 'Sin categoria'}</span>
                <h2>{producto.nombre}</h2>
                <p>{producto.descripcion}</p>
                <strong>USD {producto.precio.toLocaleString('es-AR')}</strong>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductListPage;
