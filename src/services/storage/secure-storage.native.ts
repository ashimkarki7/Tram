
import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export const secureStorage = {
    async setAccessToken(token: string) {
        await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
    },

    async getAccessToken() {
        return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
    },

    async setRefreshToken(token: string) {
        await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token);
    },

    async getRefreshToken() {
        return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
    },

    async clearAuth(): Promise<void> {
        await Promise.all([
            SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
            SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
        ]);
    },
};