const ErrorMessage = ({ mensaje = 'Ocurrió un error.' }) => (
  <div className="alert alert-error">⚠️ {mensaje}</div>
);

export default ErrorMessage;
