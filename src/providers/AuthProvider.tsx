// src/providers/AuthProvider.tsx

import {
createContext,
type PropsWithChildren,
useCallback,
useContext,
useEffect,
useMemo,
useState,
} from 'react';

import { secureStorage } from '@services/storage/secure-storage';
import { getCurrentUser, loginRequest } from '@features/auth/api/auth.api';
import type {
AuthStatus,
LoginCredentials,
User,
} from '@/features/auth/types/auth.types';

type AuthContextValue = AuthStatus & {
login(credentials: LoginCredentials): Promise<void>;
logout(): Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
const [authState, setAuthState] = useState<AuthStatus>({
status: 'loading',
user: null,
});

const restoreSession = useCallback(async () => {
try {
const accessToken = await secureStorage.getAccessToken();

if (!accessToken) {
setAuthState({
status: 'unauthenticated',
user: null,
});
return;
}

const user = await getCurrentUser();

setAuthState({
status: 'authenticated',
user,
});
} catch {
await secureStorage.clearAuth();

setAuthState({
status: 'unauthenticated',
user: null,
});
}
}, []);

useEffect(() => {
void restoreSession();
}, [restoreSession]);

const login = useCallback(async (credentials: LoginCredentials) => {
const response = await loginRequest(credentials);

await Promise.all([
secureStorage.setAccessToken(response.accessToken),
secureStorage.setRefreshToken(response.refreshToken),
]);

setAuthState({
status: 'authenticated',
user: response.user,
});
}, []);

const logout = useCallback(async () => {
await secureStorage.clearAuth();

setAuthState({
status: 'unauthenticated',
user: null,
});
}, []);

const value = useMemo<AuthContextValue>(
  () => ({
  ...authState,
  login,
  logout,
  }),
  [authState, login, logout]
);

return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
const context = useContext(AuthContext);

if (!context) {
throw new Error('useAuth must be used inside AuthProvider');
}

return context;
}