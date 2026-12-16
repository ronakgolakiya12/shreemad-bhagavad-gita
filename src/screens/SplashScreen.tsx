import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { fonts, palette } from '../theme';

const MIN_MS = 1800;

export default function SplashScreen() {
  const router = useRouter();
  const hydrated = useAppStore((s) => s.hydrated);
  const opacity = useRef(new Animated.Value(0)).current;
  const start = useRef(Date.now()).current;
  const leaving = useRef(false);

  useEffect(() => { Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }).start(); }, [opacity]);

  useEffect(() => {
    if (!hydrated || leaving.current) return;
    leaving.current = true;
    const wait = Math.max(0, MIN_MS - (Date.now() - start));
    const id = setTimeout(() => Animated.timing(opacity, { toValue: 0, duration: 400, useNativeDriver: true }).start(() => router.replace('/chapters')), wait);
    return () => clearTimeout(id);
  }, [hydrated, opacity, router, start]);

  return (
    <Animated.View style={[styles.root, { opacity }]}>
      <Image source={require('../assets/images/krishna-arjuna-splash.png')} style={StyleSheet.absoluteFill} contentFit="cover" />
      <LinearGradient colors={['rgba(14,24,48,0.55)', 'transparent', 'rgba(14,24,48,0.85)']} style={StyleSheet.absoluteFill} />
      <View style={styles.top}>
        <Text style={styles.title}>श्रीमद्‌भगवद्‌गीता</Text>
      </View>
      <ActivityIndicator color={palette.gold} style={styles.spinner} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.navy },
  top: { marginTop: 110, alignItems: 'center' },
  title: { color: palette.cream, fontSize: 40, lineHeight: 64, fontFamily: fonts.devaBold, textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 12 },
  spinner: { position: 'absolute', bottom: 70, alignSelf: 'center' },
});
