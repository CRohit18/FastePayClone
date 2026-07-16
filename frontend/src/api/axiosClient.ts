import axios, {
  type AxiosRequestConfig,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import type { RefreshResponse } from "./authService";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";
const ACCESS_TOKEN_KEY = "accessToken";
const LEGACY_TOKEN_KEY = "token";

type RetryableRequestConfig = AxiosRequestConfig & {
  _retry?: boolean;
};

let refreshPromise: Promise<string | null> | null = null;

const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const isAuthEndpoint = (url?: string) => {
  if (!url) {
    return false;
  }

  return (
    url.includes("/auth/login") ||
    url.includes("/auth/logout") ||
    url.includes("/auth/refresh")
  );
};

const persistAccessToken = (token: string) => {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
  localStorage.setItem(LEGACY_TOKEN_KEY, token);
};

const clearSessionStorage = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(LEGACY_TOKEN_KEY);
  localStorage.removeItem("authUser");
};

const getFreshAccessToken = async () => {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post<RefreshResponse>("/auth/refresh")
      .then((response) => {
        persistAccessToken(response.data.accessToken);
        return response.data.accessToken;
      })
      .catch(() => null)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

const axiosClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token =
      localStorage.getItem(ACCESS_TOKEN_KEY) ??
      localStorage.getItem(LEGACY_TOKEN_KEY);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url;

    if (status !== 401 || !originalRequest) {
      return Promise.reject(error);
    }

    // Only 401 responses should attempt refresh.
    if (isAuthEndpoint(requestUrl)) {
      clearSessionStorage();

      if (requestUrl?.includes("/auth/refresh")) {
        window.location.replace("/");
      }

      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      clearSessionStorage();
      window.location.replace("/");
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const freshAccessToken = await getFreshAccessToken();

    if (!freshAccessToken) {
      clearSessionStorage();
      window.location.replace("/");
      return Promise.reject(error);
    }

    if (originalRequest.headers) {
      originalRequest.headers.Authorization = `Bearer ${freshAccessToken}`;
    }

    return axiosClient(originalRequest);
  },
);

export default axiosClient;
