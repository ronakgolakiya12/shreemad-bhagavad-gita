import { NotoSansGujarati_400Regular, NotoSansGujarati_700Bold } from '@expo-google-fonts/noto-sans-gujarati';
import { NotoSerifDevanagari_400Regular, NotoSerifDevanagari_700Bold, useFonts } from '@expo-google-fonts/noto-serif-devanagari';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { HeaderTitle } from '../components/HeaderTitle';
import { useI18n } from '../i18n';
import { useTheme } from '../theme';

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const t = useTheme();
  const { t: tr } = useI18n();
  const [ready] = useFonts({ NotoSerifDevanagari_400Regular, NotoSerifDevanagari_700Bold, NotoSansGujarati_400Regular, NotoSansGujarati_700Bold });
  useEffect(() => { if (ready) SplashScreen.hideAsync(); }, [ready]);
  if (!ready) return null;
  return (
    <>
      <StatusBar style={t.dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerStyle: { backgroundColor: t.bg }, headerShadowVisible: false, headerTintColor: t.text, headerTitle: ({ children }) => <HeaderTitle>{children}</HeaderTitle>, headerTitleAlign: 'left', contentStyle: { backgroundColor: t.bg }, animation: 'slide_from_right' }}>
        <Stack.Screen name="index" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="chapters" options={{ title: '', headerBackVisible: false, animation: 'fade' }} />
        <Stack.Screen name="search" options={{ title: tr('search') }} />
        <Stack.Screen name="favorites" options={{ title: tr('favTitle') }} />
        <Stack.Screen name="settings" options={{ title: tr('settings') }} />
      </Stack>
    </>
  );
}
