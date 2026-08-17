import { apiClient } from '@services/api/client';

import type {
LoginCredentials,
LoginResponse,
User,
} from '../types/auth.types';

export async function loginRequest(
  credentials: LoginCredentials
): Promise<LoginResponse> {
const response = await apiClient.post<LoginResponse>(
  '/auth/login',
  credentials
);

return response.data;
}

export async function getCurrentUser(): Promise<User> {
const response = await apiClient.get<User>('/auth/me');

return response.data;
}