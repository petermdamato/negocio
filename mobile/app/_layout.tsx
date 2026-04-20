import FontAwesome from '@expo/vector-icons/FontAwesome';
import { ArchivoBlack_400Regular } from '@expo-google-fonts/archivo-black';
import { Lato_400Regular, Lato_700Bold } from '@expo-google-fonts/lato';
import { ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/components/useColorScheme';
import { AppDataProvider } from '@/contexts/AppDataContext';
import { NegocioNavigationDark, NegocioNavigationLight } from '@/theme/navigationTheme';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Lato_400Regular,
    Lato_700Bold,
    ArchivoBlack_400Regular,
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <AppDataProvider>
      <RootLayoutNav />
    </AppDataProvider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? NegocioNavigationDark : NegocioNavigationLight;

  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="assistant"
          options={{
            title: 'Negosh',
            presentation: 'modal',
            headerTintColor: theme.colors.primary,
          }}
        />
        <Stack.Screen
          name="privacy"
          options={{
            title: 'Privacy',
            presentation: 'modal',
            headerTintColor: theme.colors.primary,
          }}
        />
        <Stack.Screen
          name="terms"
          options={{
            title: 'Terms',
            presentation: 'modal',
            headerTintColor: theme.colors.primary,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
