import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts as useInterFonts,
} from '@expo-google-fonts/inter';
import {
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { setBaseUrl } from '@workspace/api-client-react';
import { AuthProvider } from '@/contexts/AuthContext';

// Set API base URL once at module level
setBaseUrl(`https://${process.env.EXPO_PUBLIC_DOMAIN}`);

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30000, retry: 1 } },
});

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="homework-scanner" options={{ headerShown: true, title: 'Vazifa tekshiruvi', headerStyle: { backgroundColor: '#0D0C1A' }, headerTintColor: '#F8FAFC' }} />
      <Stack.Screen name="video/index" options={{ headerShown: true, title: 'Video darslar', headerStyle: { backgroundColor: '#0D0C1A' }, headerTintColor: '#F8FAFC' }} />
      <Stack.Screen name="video/[id]" options={{ headerShown: true, title: 'Video', headerStyle: { backgroundColor: '#0D0C1A' }, headerTintColor: '#F8FAFC' }} />
      <Stack.Screen name="scheduler" options={{ headerShown: true, title: 'Mening rejam', headerStyle: { backgroundColor: '#0D0C1A' }, headerTintColor: '#F8FAFC' }} />
      <Stack.Screen name="gamification" options={{ headerShown: true, title: 'Yutuqlar', headerStyle: { backgroundColor: '#0D0C1A' }, headerTintColor: '#F8FAFC' }} />
      <Stack.Screen name="parent" options={{ headerShown: true, title: 'Ota-ona paneli', headerStyle: { backgroundColor: '#0D0C1A' }, headerTintColor: '#F8FAFC' }} />
      <Stack.Screen name="coming-soon/[feature]" options={{ headerShown: true, title: 'Tez kunda', headerStyle: { backgroundColor: '#0D0C1A' }, headerTintColor: '#F8FAFC' }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [interLoaded, interError] = useInterFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const [sgLoaded, sgError] = useFonts({
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
  });

  const fontsLoaded = interLoaded && sgLoaded;
  const fontError = interError ?? sgError;

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <GestureHandlerRootView style={{ flex: 1 }}>
              <KeyboardProvider>
                <RootLayoutNav />
              </KeyboardProvider>
            </GestureHandlerRootView>
          </AuthProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
