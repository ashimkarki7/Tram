//
// import { StatusBar } from 'expo-status-bar';
// import 'react-native-reanimated';
// import {Stack} from 'expo-router'
//
// import { Text, StyleSheet,Alert } from 'react-native'
// import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
//
//
// function RootNavigator() {
//
// const status = false;
// const isAuthenticated = status === 'authenticated';
//
//
// return (
//   <Stack screenOptions={ {headerShown:false}}>
//   <Stack.Protected guard={!isAuthenticated}>
//   <Stack.Screen name={'Auth'}/>
//   </Stack.Protected>
//
//   </Stack>
// )
// }
//
//
// export default function RootLayout() {
//
//
// const status = false;
// const isAuthenticated = status === 'authenticated';
//
//
//   return (
//  <RootNavigator />
//
//     // // <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
//     // //   <Stack>
//     // //     <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
//     // //     <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
//     // //   </Stack>
//
//     // {/*</ThemeProvider>*/}
//   );
// }
//
//
// const styles = StyleSheet.create({
// container: {
// flex: 1,
// backgroundColor: 'white',
// // alignItems: 'center',
// // justifyContent: 'center',
// }
// })


import 'react-native-reanimated';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '@/src/providers/AuthProvider'

function RootNavigator() {
// Temporary.
// Later this will come from AuthProvider/AuthStore.
const status: 'authenticated' | 'unauthenticated' =
  'unauthenticated';

const isAuthenticated = status === 'authenticated';

return (
  <Stack screenOptions={{ headerShown: false }}>
  {/* Public routes */}
  <Stack.Protected guard={!isAuthenticated}>
  <Stack.Screen name="(auth)" />
  </Stack.Protected>

  {/* Private routes */}
  <Stack.Protected guard={isAuthenticated}>
  <Stack.Screen name="(app)" />
  </Stack.Protected>
  </Stack>
);
}

export default function RootLayout() {
return (
  <SafeAreaProvider>
  <AuthProvider>
  <RootNavigator />
  <StatusBar style="auto" />
  </AuthProvider>

  </SafeAreaProvider>
);
}