import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading, error } = useAuth();

  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(form);
    if (ok) navigate('/');
  };

  return (
    <div className="page">
      <div className="auth-wrap">
        <div className="auth-card">
          <h1>Crear cuenta</h1>
          <p className="auth-sub">Unite a la Apple Store.</p>

          {error && <ErrorMessage mensaje={error} />}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" name="nombre" value={form.nombre} onChange={handleChange} required disabled={loading} />
            </div>
            <div className="form-group">
              <label htmlFor="apellido">Apellido</label>
              <input id="apellido" name="apellido" value={form.apellido} onChange={handleChange} required disabled={loading} />
            </div>
            <div className="form-group">
              <label htmlFor="username">Usuario</label>
              <input id="username" name="username" value={form.username} onChange={handleChange} required disabled={loading} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input type="email" id="email" name="email" value={form.email} onChange={handleChange} required disabled={loading} />
            </div>
            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input type="password" id="password" name="password" value={form.password} onChange={handleChange} required disabled={loading} />
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ marginTop: 8 }}>
              {loading ? 'Creando cuenta...' : 'Crear cuenta'}
            </button>
          </form>

          <p className="auth-foot">
            ¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
