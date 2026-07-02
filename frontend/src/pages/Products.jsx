import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const Products = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // El filtro de categoría se guarda en la URL (?categoria=iPhone).
  const [searchParams, setSearchParams] = useSearchParams();
  const categoriaActiva = searchParams.get('categoria') || 'Todos';

  useEffect(() => {
    const cargarDatos = async () => {
      setLoading(true);
      setError(null);
      try {
        const [prods, cats] = await Promise.all([
          productService.getAll(),
          productService.getCategories(),
        ]);
        setProductos(prods);
        setCategorias(cats);
      } catch (err) {
        setError(
          err?.response?.data?.message ||
            'No se pudieron cargar los productos. Intentá de nuevo.'
        );
      } finally {
        setLoading(false);
      }
    };
    cargarDatos();
  }, []);

  const seleccionarCategoria = (nombre) => {
    if (nombre === 'Todos') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: nombre });
    }
  };

  // Filtro por categoría + orden alfabético.
  const productosFiltrados = productos
    .filter((p) => categoriaActiva === 'Todos' || p.categoria?.nombre === categoriaActiva)
    .sort((a, b) => a.nombre.localeCompare(b.nombre));

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">Tienda</h1>
        <p className="section-subtitle">
          Encontrá el producto Apple perfecto para vos.
        </p>

        {!loading && !error && (
          <div className="filters">
            <button
              className={`filter-chip ${
                categoriaActiva === 'Todos' ? 'active' : ''
              }`}
              onClick={() => seleccionarCategoria('Todos')}
            >
              Todos
            </button>
            {categorias.map((cat) => (
              <button
                key={cat.id}
                className={`filter-chip ${
                  categoriaActiva === cat.nombre ? 'active' : ''
                }`}
                onClick={() => seleccionarCategoria(cat.nombre)}
              >
                {cat.nombre}
              </button>
            ))}
          </div>
        )}

        {error ? (
          <ErrorMessage mensaje={error} />
        ) : loading ? (
          <Loader mensaje="Cargando productos..." />
        ) : productosFiltrados.length === 0 ? (
          <div className="empty-state">
            <h2>No hay productos en esta categoría</h2>
            <p>Probá con otra categoría.</p>
          </div>
        ) : (
          <div className="product-grid">
            {productosFiltrados.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
