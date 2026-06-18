import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error } = useAuth();

  // A dónde volver después de loguearse (ej: venía del checkout).
  const destino = location.state?.from || '/';

  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(credentials);
    if (ok) navigate(destino, { replace: true });
  };

  return (
    <div className="page">
      <div className="auth-wrap">
        <div className="auth-card">
          <h1>Iniciar sesión</h1>
          <p className="auth-sub">Ingresá para finalizar tu compra.</p>

          {error && <ErrorMessage mensaje={error} />}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                required
                disabled={loading}
                placeholder="admin@apple-ar.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input
                type="password"
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                disabled={loading}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
              style={{ marginTop: 8 }}
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          <p className="auth-foot">
            ¿No tenés cuenta? <Link to="/register">Crear una</Link>
          </p>

          <div className="auth-hint">
            <strong>Usuario de prueba:</strong> admin@apple-ar.com / password
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
