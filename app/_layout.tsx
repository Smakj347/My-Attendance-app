import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { Background } from '@react-navigation/elements';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen name='index' options={{title: 'Home'}}></Stack.Screen>
       <Stack.Screen name='about' options={{title: 'About'}}></Stack.Screen>
       <Stack.Screen name='contact' options={{title: 'Contact', headerShown:false}}></Stack.Screen>
        <Stack.Screen name='(dashboard)' options={{headerShown:false}}></Stack.Screen>
        <Stack.Screen name='loginPage' options={{title: 'Login', headerShown:false}}></Stack.Screen>
        <Stack.Screen name='mainPage' options={{title: 'Main Page', headerShown:false}}></Stack.Screen>

      </Stack>
      <StatusBar style="auto" />
      
    </ThemeProvider>
  );
}
