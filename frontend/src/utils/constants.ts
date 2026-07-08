export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

export const DEBOUNCE_DELAY_MS = 300;

export const ERROR_MESSAGES = {
  FETCH_TODOS: "Impossible de charger les tâches.",
  CREATE_TODO: "Impossible de créer la tâche.",
  UPDATE_TODO: "Impossible de modifier la tâche.",
  DELETE_TODO: "Impossible de supprimer la tâche.",
  TOGGLE_TODO: "Impossible de changer le statut de la tâche.",
  NETWORK_ERROR: "Erreur réseau. Vérifiez votre connexion.",
} as const;
