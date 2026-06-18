import api from './api';

export const checkoutService = {
  crearCarrito: async (usuarioId) => {
    const { data } = await api.post('/carritos', { usuarioId });
    return data;
  },

  agregarItem: async (carritoId, productoId, cantidad) => {
    const { data } = await api.post('/items-carrito', {
      carritoId,
      productoId,
      cantidad,
    });
    return data;
  },

  confirmarCheckout: async (carritoId) => {
    const { data } = await api.post(`/carritos/${carritoId}/checkout`);
    return data.data;
  },

  // La compra son 3 pasos: crear carrito, cargar los items y confirmar el checkout.
  comprar: async (usuarioId, cartItems) => {
    const carrito = await checkoutService.crearCarrito(usuarioId);
    for (const item of cartItems) {
      await checkoutService.agregarItem(carrito.id, item.id, item.quantity);
    }
    return checkoutService.confirmarCheckout(carrito.id);
  },

  getOrdenesByUsuario: async (usuarioId) => {
    const { data } = await api.get(`/ordenes/usuario/${usuarioId}`);
    return data;
  },
};
