import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Mandala } from '../components/Mandala';
import { useAppStore } from '../store/useAppStore';
import { fonts, palette } from '../theme';

const MIN_MS = 2200;

export default function SplashScreen() {
  const router = useRouter();
  const hydrated = useAppStore((s) => s.hydrated);
  const fade = useRef(new Animated.Value(0)).current; // whole screen
  const zoom = useRef(new Animated.Value(0)).current; // slow cinematic push-in
  const rise = useRef(new Animated.Value(0)).current; // title block
  const bar = useRef(new Animated.Value(0)).current; // loading line
  const start = useRef(Date.now()).current;
  const leaving = useRef(false);

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }).start();
    Animated.timing(zoom, { toValue: 1, duration: 4000, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
    Animated.timing(rise, { toValue: 1, duration: 1100, delay: 400, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    Animated.timing(bar, { toValue: 1, duration: MIN_MS, easing: Easing.inOut(Easing.quad), useNativeDriver: true }).start();
  }, [fade, zoom, rise, bar]);

  useEffect(() => {
    if (!hydrated || leaving.current) return;
    leaving.current = true;
    const wait = Math.max(0, MIN_MS - (Date.now() - start));
    const id = setTimeout(() => Animated.timing(fade, { toValue: 0, duration: 450, useNativeDriver: true }).start(() => router.replace('/chapters')), wait);
    return () => clearTimeout(id);
  }, [hydrated, fade, router, start]);

  return (
    <Animated.View style={[styles.root, { opacity: fade }]}>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale: zoom.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] }) }] }]}>
        <Image source={require('../assets/images/krishna-arjuna-splash.png')} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="left center" />
      </Animated.View>
      <LinearGradient colors={['rgba(14,24,48,0.35)', 'rgba(14,24,48,0)', 'rgba(14,24,48,0.55)', 'rgba(14,24,48,0.95)']} locations={[0, 0.35, 0.65, 1]} style={StyleSheet.absoluteFill} />

      <Animated.View style={[styles.block, { opacity: rise, transform: [{ translateY: rise.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] }]}>
        <Mandala size={64} opacity={0.9} />
        <Text style={styles.title}>श्रीमद्‌भगवद्‌गीता</Text>
        <View style={styles.orn}>
          <View style={styles.line} /><Text style={styles.dot}>◆</Text><View style={styles.line} />
        </View>
        <Text style={styles.sub}>श्रीकृष्ण अर्जुन संवाद</Text>
      </Animated.View>

      <View style={styles.track}>
        <Animated.View style={[styles.fill, { transform: [{ scaleX: bar }] }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.navy },
  block: { position: 'absolute', left: 24, right: 24, bottom: 120, alignItems: 'center' },
  title: { color: palette.gold, fontFamily: fonts.devaBold, fontSize: 38, lineHeight: 64, textAlign: 'center', marginTop: 6, textShadowColor: 'rgba(0,0,0,0.7)', textShadowRadius: 14, textShadowOffset: { width: 0, height: 2 } },
  orn: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 6 },
  line: { width: 54, height: 1, backgroundColor: palette.gold, opacity: 0.7 },
  dot: { color: palette.gold, fontSize: 10 },
  sub: { color: palette.cream, fontFamily: fonts.deva, fontSize: 16, lineHeight: 28, opacity: 0.9, letterSpacing: 0.5 },
  track: { position: 'absolute', bottom: 64, alignSelf: 'center', width: 120, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,248,233,0.2)', overflow: 'hidden' },
  fill: { flex: 1, backgroundColor: palette.gold, transformOrigin: 'left' } as object,
});
