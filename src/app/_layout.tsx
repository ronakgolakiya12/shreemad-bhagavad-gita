import { NotoSansGujarati_400Regular, NotoSansGujarati_700Bold } from '@expo-google-fonts/noto-sans-gujarati';
import { NotoSerifDevanagari_400Regular, NotoSerifDevanagari_700Bold, useFonts } from '@expo-google-fonts/noto-serif-devanagari';
import { Outfit_400Regular, Outfit_500Medium, Outfit_600SemiBold } from '@expo-google-fonts/outfit';
import { Mukta_400Regular, Mukta_600SemiBold } from '@expo-google-fonts/mukta';
import { HindVadodara_400Regular, HindVadodara_600SemiBold } from '@expo-google-fonts/hind-vadodara';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { BackButton } from '../components/BackButton';
import { HeaderTitle } from '../components/HeaderTitle';
import { useI18n } from '../i18n';
import { useTheme } from '../theme';

SplashScreen.preventAutoHideAsync();

if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const el = document.createElement('style');
  el.textContent = '[tabindex]:focus,[role=button]:focus,input:focus{outline:none !important}';
  document.head.appendChild(el);
}

export default function Layout() {
  const t = useTheme();
  const { t: tr } = useI18n();
  const [ready] = useFonts({ NotoSerifDevanagari_400Regular, NotoSerifDevanagari_700Bold, NotoSansGujarati_400Regular, NotoSansGujarati_700Bold, Outfit_400Regular, Outfit_500Medium, Outfit_600SemiBold, Mukta_400Regular, Mukta_600SemiBold, HindVadodara_400Regular, HindVadodara_600SemiBold });
  useEffect(() => { if (ready) SplashScreen.hideAsync(); }, [ready]);
  if (!ready) return null;
  return (
    <>
      <StatusBar style={t.dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerStyle: { backgroundColor: t.bg }, headerShadowVisible: false, headerTintColor: t.text, headerTitle: ({ children }) => <HeaderTitle>{children}</HeaderTitle>, headerTitleAlign: 'left', headerBackVisible: false, headerLeft: () => <BackButton />, contentStyle: { backgroundColor: t.bg }, animation: 'slide_from_right' }}>
        <Stack.Screen name="index" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="chapters" options={{ title: tr('appTitle'), headerLeft: () => null, animation: 'fade' }} />
        <Stack.Screen name="search" options={{ title: tr('search') }} />
        <Stack.Screen name="favorites" options={{ title: tr('favTitle') }} />
        <Stack.Screen name="settings" options={{ title: tr('settings') }} />
      </Stack>
    </>
  );
}
