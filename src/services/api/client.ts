import axios, {
AxiosError,
type InternalAxiosRequestConfig,
} from 'axios';

import { secureStorage } from '@/src/services/storage/secure-storage';




export const apiClient = axios.create({
baseURL: process.env.EXPO_PUBLIC_API_URL,
timeout: 15_000,
headers: {
'Content-Type': 'application/json',
},
});

apiClient.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig
  ): Promise<InternalAxiosRequestConfig> => {
  const accessToken = await secureStorage.getAccessToken();

  if (accessToken) {
  config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
  }
);

apiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
  if (error.response?.status === 401) {
  await secureStorage.clearAuth();
  }

  return Promise.reject(error);
  }
);