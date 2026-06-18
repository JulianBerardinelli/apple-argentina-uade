import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const DESTACADAS = [
  { nombre: 'Mac', tagline: 'Potencia que vuela.' },
  { nombre: 'iPhone', tagline: 'Diseñado para impresionar.' },
  { nombre: 'iPad', tagline: 'Creatividad sin límites.' },
  { nombre: 'Apple Watch', tagline: 'Tu salud, en tu muñeca.' },
];

const Home = () => {
  const [destacados, setDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const productos = await productService.getAll();
        setDestacados(productos.slice(0, 3));
      } catch (err) {
        console.error('No se pudieron cargar los destacados', err);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Apple Store</h1>
        <p>Lo último de Apple, ahora en Argentina.</p>
        <div className="hero-links">
          <Link to="/products">Explorar la tienda ›</Link>
          <Link to="/products">Ver novedades ›</Link>
        </div>
      </section>

      <section className="container">
        <div className="tiles">
          {DESTACADAS.map((cat) => (
            <Link
              key={cat.nombre}
              to={`/products?categoria=${encodeURIComponent(cat.nombre)}`}
              className="tile"
            >
              <h3>{cat.nombre}</h3>
              <p>{cat.tagline}</p>
              <span className="tile-cta">Comprar ›</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container" style={{ marginTop: 56 }}>
        <h2 className="section-title">Destacados</h2>
        <p className="section-subtitle">Algunos de nuestros favoritos.</p>

        {loading ? (
          <Loader mensaje="Cargando destacados..." />
        ) : (
          <div className="product-grid">
            {destacados.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
