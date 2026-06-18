const Loader = ({ mensaje = 'Cargando...' }) => (
  <div className="loader">
    <div className="spinner" />
    <p>{mensaje}</p>
  </div>
);

export default Loader;
