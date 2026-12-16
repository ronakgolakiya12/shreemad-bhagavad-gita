import Svg, { Circle, G, Path } from 'react-native-svg';

/** Subtle mandala watermark used on cards/backgrounds. */
export function Mandala({ size = 160, color = '#D4AF37', opacity = 0.12 }: { size?: number; color?: string; opacity?: number }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <Svg width={size} height={size} viewBox="-50 -50 100 100" opacity={opacity} pointerEvents="none">
      <G stroke={color} strokeWidth={0.8} fill="none">
        {[46, 34, 20, 8].map((r) => <Circle key={r} r={r} />)}
        {petals.map((a) => <Path key={a} d="M0 -8 Q9 -26 0 -46 Q-9 -26 0 -8Z" rotation={a} />)}
      </G>
    </Svg>
  );
}
