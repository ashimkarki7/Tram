const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export const secureStorage = {
    async setAccessToken(token: string) {
        localStorage.setItem(ACCESS_TOKEN_KEY, token);
    },

    async getAccessToken() {
        return localStorage.getItem(ACCESS_TOKEN_KEY);
    },

    async setRefreshToken(token: string) {
        localStorage.setItem(REFRESH_TOKEN_KEY, token);
    },

    async getRefreshToken() {
        return localStorage.getItem(REFRESH_TOKEN_KEY);
    },

    async clearAuth(): Promise<void> {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        localStorage.removeItem(REFRESH_TOKEN_KEY);
    },
};