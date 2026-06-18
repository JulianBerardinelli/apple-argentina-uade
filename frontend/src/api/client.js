const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

async function apiRequest(path, { method = 'GET', token, body } = {}) {
  const headers = { Accept: 'application/json' };

  if (body) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

async function getErrorMessage(response) {
  try {
    const data = await response.json();
    return data.message || data.error || `Error ${response.status}`;
  } catch {
    return `Error ${response.status}`;
  }
}

export function loginUsuario(credentials) {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: credentials,
  });
}

export function getProductos(token) {
  return apiRequest('/api/productos', { token });
}

export function getProducto(id, token) {
  return apiRequest(`/api/productos/${id}`, { token });
}

export function getCategorias(token) {
  return apiRequest('/api/categorias', { token });
}

export function crearCarrito(usuarioId, token) {
  return apiRequest('/api/carritos', {
    method: 'POST',
    token,
    body: { usuarioId },
  });
}

export function crearItemCarrito(item, token) {
  return apiRequest('/api/items-carrito', {
    method: 'POST',
    token,
    body: item,
  });
}

export function checkoutCarrito(carritoId, token) {
  return apiRequest(`/api/carritos/${carritoId}/checkout`, {
    method: 'POST',
    token,
  });
}
