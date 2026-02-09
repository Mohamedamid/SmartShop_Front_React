import api from "./api";

const PRODUCT_API = "/products";

export const productService = {
  // 1. Jib Produits (Avec Pagination par défaut)
  getAll: async (page = 0, size = 10) => {
    // Backend kay-rje3 Page<Product>, donc data fiha content, totalPages, etc.
    const response = await api.get(`${PRODUCT_API}?page=${page}&size=${size}`);
    return response.data;
  },

  // 2. Jib wahed b ID
  getById: async (id) => {
    const response = await api.get(`${PRODUCT_API}/${id}`);
    return response.data;
  },

  // 3. Créer
  create: async (productData) => {
    const response = await api.post(PRODUCT_API, productData);
    return response.data;
  },

  // 4. Modifier
  update: async (id, productData) => {
    const response = await api.put(`${PRODUCT_API}/${id}`, productData);
    return response.data;
  },

  // 5. Supprimer
  delete: async (id) => {
    const response = await api.delete(`${PRODUCT_API}/${id}`);
    return response.data;
  },
};