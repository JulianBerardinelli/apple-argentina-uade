import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartProvider.jsx';
import Header from './components/Header.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import ProductListPage from './pages/ProductListPage.jsx';

function getStoredAuth() {
  const token = localStorage.getItem('token') || '';
  const email = localStorage.getItem('email') || '';
  const role = localStorage.getItem('role') || '';
  const usuarioId = localStorage.getItem('usuarioId') || '';

  return { token, email, role, usuarioId: usuarioId ? Number(usuarioId) : null };
}

function App() {
  const [auth, setAuth] = useState(getStoredAuth);

  const handleLogin = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('email', data.email);
    localStorage.setItem('role', data.role);
    localStorage.setItem('usuarioId', String(data.usuarioId || ''));
    setAuth(data);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('role');
    localStorage.removeItem('usuarioId');
    setAuth({ token: '', email: '', role: '', usuarioId: null });
  };

  return (
    <CartProvider>
      <BrowserRouter>
        <Header auth={auth} onLogout={handleLogout} />
        <main className="page-shell">
          <Routes>
            <Route path="/" element={<Navigate to="/productos" replace />} />
            <Route path="/login" element={<LoginPage auth={auth} onLogin={handleLogin} />} />
            <Route path="/productos" element={<ProductListPage token={auth.token} />} />
            <Route path="/productos/:id" element={<ProductDetailPage token={auth.token} />} />
            <Route path="/carrito" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage auth={auth} />} />
            <Route path="*" element={<Navigate to="/productos" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
