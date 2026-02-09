import axiosClient from '../api/axiosClient';

// Hna kan7atto ga3 les appels li 3la9a b l'auth
export const authService = {
  login: async (username, password) => {
    const { data } = await axiosClient.post('/auth/login', { username, password });
    return data;
  },

  logout: async () => {
    await axiosClient.post('/auth/logout');
  },

  getCurrentUser: async () => {
    // Note: Ton backend renvoie le ClientDTO sur /clients/me
    const { data } = await axiosClient.get('/clients/me');
    return data;
  }
};