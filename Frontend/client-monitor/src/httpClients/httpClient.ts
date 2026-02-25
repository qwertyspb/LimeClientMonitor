import keycloak from "@/helpers/keycloak";
import axios from "axios";

export const httpClient = axios.create({
  baseURL: process.env.API_BASE_URL || "http://localhost:5238",
  headers: {
    "Allow-Origin-Header": "*",
  },
});

// Добавляем interceptor для автоматической подстановки токена
httpClient.interceptors.request.use(
  async (config) => {
    if (keycloak.token) {
      config.headers.set("Authorization", `Bearer ${keycloak.token}`);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Обработка 401
httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      try {
        await keycloak.updateToken(30);
        return httpClient(error.config);
      } catch {
        await keycloak.logout();
      }
    }
    return Promise.reject(error);
  },
);
