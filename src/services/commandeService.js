import api from "./api";

const API_URL = "/commandes";
const PAIEMENT_API = "/paiements";

export const commandeService = {
  // 1. Récupérer toutes les commandes
  getAll: async () => {
    const response = await api.get(API_URL);
    return response.data;
  },

  // 2. Récupérer une commande par ID
  getById: async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
  },

  // 3. Créer une commande
  create: async (commandeData) => {
    // commandeData = { clientId, items: [{productId, quantite}], codePromo }
    const response = await api.post(API_URL, commandeData);
    return response.data;
  },

  // 4. Annuler une commande
  cancel: async (id) => {
    const response = await api.patch(`${API_URL}/${id}/cancel`);
    return response.data;
  },

  // 5. Confirmer une commande
  confirm: async (id) => {
    const response = await api.patch(`${API_URL}/${id}/confirm`);
    return response.data;
  },

  // 6. Ajouter un paiement
  addPaiement: async (paiementData) => {
    // paiementData = { commandeId, montant, typePaiement, reference }
    const response = await api.post(PAIEMENT_API, paiementData);
    return response.data;
  }
};