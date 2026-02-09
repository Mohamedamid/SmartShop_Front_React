import api from "./api";

const CLIENT_API = "/clients";

export const clientService = {
  // 1. Jib la liste (Pagination + Search optionnel)
  getAll: async (page = 0, size = 10, search = "") => {
    // Backend khasso ykoun ki9bel param search
    const url = search 
      ? `${CLIENT_API}?page=${page}&size=${size}&search=${search}`
      : `${CLIENT_API}?page=${page}&size=${size}`;
    const response = await api.get(url);
    return response.data;
  },

  // 2. Jib Client wahed b details dyalo (Orders, Stats...)
  getById: async (id) => {
    const response = await api.get(`${CLIENT_API}/${id}`);
    return response.data;
  },

  // 3. Créer
  create: async (clientData) => {
    const response = await api.post(CLIENT_API, clientData);
    return response.data;
  },

  // 4. Modifier
  update: async (id, clientData) => {
    const response = await api.put(`${CLIENT_API}/${id}`, clientData);
    return response.data;
  },

  // 5. Supprimer
  delete: async (id) => {
    const response = await api.delete(`${CLIENT_API}/${id}`);
    return response.data;
  },

  // 6. Jib les détails spécifiques (stats, commandes récentes...) - optionnel si getById est déjà complet
  getDetails: async (id) => {
    const response = await api.get(`/clients/${id}/details`);
    return response.data;
  }
};