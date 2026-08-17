import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export const secureStorage = {
getAccessToken(): Promise<string | null> {
return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
},

setAccessToken(token: string): Promise<void> {
return SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
},

getRefreshToken(): Promise<string | null> {
return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
},

setRefreshToken(token: string): Promise<void> {
return SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token);
},

async clearAuth(): Promise<void> {
await Promise.all([
SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
]);
},
};