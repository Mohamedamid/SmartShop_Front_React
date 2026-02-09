import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  withCredentials: true, // DAROURI: Pour les cookies de session Spring Boot
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor: Ila session salat (401), n9dro ndiro redirection auto
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Session expirée ou non autorisé");
      // Hna t9der t-clearer local storage ila knti mkhabbi chi haja
    }
    return Promise.reject(error);
  }
);

export default axiosClient;