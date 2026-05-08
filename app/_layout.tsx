import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Colors } from '@/constants/colors';
import { PaywallModal } from '@/components/auth/PaywallModal';
import { useAuthStore } from '@/store/authStore';

export default function RootLayout() {
  const { showPaywall, paywallTrigger, dismissPaywall } = useAuthStore();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" backgroundColor={Colors.background} />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(app)" />
        </Stack>
        <PaywallModal
          visible={showPaywall}
          onClose={dismissPaywall}
          trigger={paywallTrigger}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
