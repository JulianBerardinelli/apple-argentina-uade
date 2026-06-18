import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="page">
    <div className="empty-state">
      <h2>404 — Página no encontrada</h2>
      <p>La página que buscás no existe o fue movida.</p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </div>
  </div>
);

export default NotFound;
