import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message =
        error.response.data?.error ||
        error.response.data?.detail ||
        "Erreur serveur";
      return Promise.reject(new Error(message));
    }
    if (error.request) {
      return Promise.reject(new Error("Erreur réseau. Vérifiez votre connexion."));
    }
    return Promise.reject(error);
  },
);

export default apiClient;
