import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';
import { useTheme } from '../theme';

/** Back arrow that also works after a page reload (no history): falls back to the chapters list. */
export function BackButton() {
  const t = useTheme();
  const router = useRouter();
  return (
    <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/chapters'))} hitSlop={10} style={{ paddingHorizontal: 12, paddingVertical: 6 }}>
      <Ionicons name="arrow-back" size={24} color={t.text} />
    </Pressable>
  );
}
