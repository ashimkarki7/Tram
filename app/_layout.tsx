
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { Text, StyleSheet } from 'react-native'
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';


export default function RootLayout() {

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
    <Text style={{ fontSize: 32 }}>Traff</Text>
    {/*<StatusBar style="auto" />*/}
    </SafeAreaView>
    </SafeAreaProvider>

    // // <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
    // //   <Stack>
    // //     <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    // //     <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
    // //   </Stack>

    // {/*</ThemeProvider>*/}
  );
}


const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: 'green',
// alignItems: 'center',
// justifyContent: 'center',
}
})