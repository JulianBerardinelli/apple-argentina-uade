import api from './api';

export const productService = {
  getAll: async () => {
    const { data } = await api.get('/productos');
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/productos/${id}`);
    return data;
  },

  getCategories: async () => {
    const { data } = await api.get('/categorias');
    return data;
  },
};
