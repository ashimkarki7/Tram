import type { PropsWithChildren } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './AuthProvider';
import { QueryProvider } from './QueryProvider';

export function AppProviders({ children }: PropsWithChildren) {
return (
  <GestureHandlerRootView style={{ flex: 1 }}>
  <SafeAreaProvider>
  <QueryProvider>
  <AuthProvider>{children}</AuthProvider>
  </QueryProvider>
  </SafeAreaProvider>
  </GestureHandlerRootView>
);
}