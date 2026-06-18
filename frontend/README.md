# 🍎 Apple Store Argentina — Frontend (React)

Frontend del e-commerce de productos Apple, desarrollado en **React + Vite**.
Corresponde a la **3ra Actividad Obligatoria** de Aplicaciones Interactivas (UADE) y
consume la API REST del backend Spring Boot del mismo repositorio.

---

## ✅ Qué resuelve de la consigna

| Requisito de la consigna | Dónde está implementado |
|--------------------------|--------------------------|
| **Llamadas a endpoints con `useEffect`** | `pages/Home.jsx`, `pages/Products.jsx` (listado + categorías), `pages/ProductDetail.jsx` (detalle), `pages/Orders.jsx` (órdenes) |
| **Filtrado de productos** | `pages/Products.jsx` (chips de categoría + query param en la URL) |
| **Detalle de producto** | `pages/ProductDetail.jsx` con `useParams` |
| **Compra de producto** | `pages/Checkout.jsx` → `services/checkoutService.js` (crea carrito, carga items y hace `POST /checkout`) |
| **Navegación con React Router** | `App.jsx` (`Routes`), `Link`, `useNavigate`, `useParams`, `useSearchParams` |
| **Renderizado condicional `&&`, `\|\|`, ternarios** | en todas las páginas (estados de carga, error, vacío) |
| **Estados de carga y error** | `components/Loader.jsx`, `components/ErrorMessage.jsx` |
| **`useContext` para datos globales (CartProvider)** | `context/CartProvider.jsx` (estado `cartItems` + `addToCart`, `removeFromCart`, etc.) |
| **Auth global** | `context/AuthContext.jsx` (login/registro con JWT real) |

---

## 🧱 Estructura

```
frontend/
├── public/
│   └── apple-logo.svg
├── src/
│   ├── components/        # UI reutilizable (Navbar, Footer, ProductCard, Loader...)
│   ├── context/
│   │   ├── CartProvider.jsx   # 🛒 estado global del carrito (useContext)
│   │   └── AuthContext.jsx    # 🔐 sesión JWT global (useContext)
│   ├── pages/            # Home, Products, ProductDetail, Cart, Checkout, Login, Register, Orders
│   ├── services/         # capa de API (axios) por recurso
│   ├── utils/            # formato de precios/fechas, helper de imágenes
│   ├── App.jsx           # providers + rutas
│   ├── main.jsx
│   └── index.css         # estilos globales (estética apple.com)
├── Dockerfile            # build con Node + servido con Nginx
├── nginx.conf            # SPA + proxy /api -> backend
└── vite.config.js        # proxy /api -> localhost:8080 (dev)
```

---

## 🔌 Conexión con el backend

El frontend siempre llama a rutas **relativas** `/api/...`. No hace falta configurar URLs:

- **Desarrollo (`npm run dev`)** → el proxy de Vite (`vite.config.js`) reenvía `/api` a `http://localhost:8080`.
- **Producción (Docker)** → Nginx (`nginx.conf`) reenvía `/api` al contenedor `backend:8080`.

Esto evita problemas de **CORS** en ambos casos. (El backend además habilita CORS para `localhost:*` por si se apunta directo.)

### Autenticación

El login/registro guardan el **JWT** en `localStorage` y un interceptor de axios
(`services/api.js`) lo agrega como `Authorization: Bearer <token>` en cada request.

El **catálogo (productos, categorías, fotos) es público**; el **carrito, checkout y
órdenes requieren estar logueado**.

**Usuario de prueba (seed):** `admin@apple-ar.com` / `password`

---

## 🚀 Cómo correrlo

### Opción A — Todo con Docker Compose (recomendado)

Desde la **raíz del repositorio** (no desde `frontend/`):

```bash
docker compose up -d --build
```

- Frontend: http://localhost:8081
- Backend (API + Swagger): http://localhost:8080/swagger-ui.html
- MySQL: localhost:3306

### Opción B — Desarrollo local (hot reload)

1. Levantá el backend (ver README de la raíz) en `http://localhost:8080`.
2. En esta carpeta:

```bash
npm install
npm run dev
```

Abrí http://localhost:5173

---

## 🧰 Tecnologías

- React 19
- React Router DOM 7
- Vite 6
- Axios
- Nginx (producción)
