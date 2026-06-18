import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { loginUsuario } from '../api/client.js';

function LoginPage({ auth, onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: 'carlos@email.com',
    password: 'password',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await loginUsuario(form);
      onLogin(data);
      navigate('/productos');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (auth.token) {
    return (
      <section className="narrow-panel">
        <h1>Sesion iniciada</h1>
        <p>{auth.email}</p>
        <button className="button" type="button" onClick={() => navigate('/productos')}>
          Ver productos
        </button>
      </section>
    );
  }

  return (
    <section className="narrow-panel">
      <h1>Ingresar</h1>
      {error && <p className="alert alert-error">{error}</p>}
      <form className="form-stack" onSubmit={handleSubmit}>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Contrasena
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>
        <button className="button" type="submit" disabled={loading}>
          <LogIn size={18} aria-hidden="true" />
          {loading ? 'Ingresando...' : 'Iniciar sesion'}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;
