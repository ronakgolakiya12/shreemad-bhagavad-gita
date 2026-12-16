import { NotoSansGujarati_400Regular, NotoSansGujarati_700Bold } from '@expo-google-fonts/noto-sans-gujarati';
import { NotoSerifDevanagari_400Regular, NotoSerifDevanagari_700Bold, useFonts } from '@expo-google-fonts/noto-serif-devanagari';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { fonts, useTheme } from '../theme';

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const t = useTheme();
  const [ready] = useFonts({ NotoSerifDevanagari_400Regular, NotoSerifDevanagari_700Bold, NotoSansGujarati_400Regular, NotoSansGujarati_700Bold });
  useEffect(() => { if (ready) SplashScreen.hideAsync(); }, [ready]);
  if (!ready) return null;
  return (
    <>
      <StatusBar style={t.dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerStyle: { backgroundColor: t.card }, headerTintColor: t.text, headerTitleStyle: { fontFamily: fonts.devaBold, fontSize: 18 }, headerTitleAlign: 'left', contentStyle: { backgroundColor: t.bg }, animation: 'slide_from_right' }}>
        <Stack.Screen name="index" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="chapters" options={{ title: '', headerBackVisible: false, animation: 'fade' }} />
        <Stack.Screen name="search" options={{ title: 'खोजें' }} />
        <Stack.Screen name="favorites" options={{ title: 'प्रिय व इतिहास' }} />
        <Stack.Screen name="settings" options={{ title: 'सेटिंग्स' }} />
      </Stack>
    </>
  );
}
