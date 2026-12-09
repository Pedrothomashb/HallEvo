import { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const BARS = 61;

export default function Waveform({ height = 120, color = '#FFFFFF', active = true }) {
  const values = useMemo(() => Array.from({ length: BARS }, () => new Animated.Value(0.04)), []);
  const t = useRef(0);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      t.current += 1;
      // envelope de "fala": sílabas + pausas
      const syll = Math.max(0, Math.sin(t.current * 0.9) * 0.6 + Math.sin(t.current * 0.37) * 0.5);
      const pause = Math.random() < 0.08 ? 0.1 : 1;
      const env = Math.min(1, 0.15 + syll) * pause;
      const centers = [0.2 + Math.random() * 0.15, 0.5, 0.8 - Math.random() * 0.15];

      Animated.parallel(
        values.map((v, i) => {
          const x = i / (BARS - 1);
          const shape = centers.reduce((acc, m) => acc + Math.exp(-((x - m) ** 2) / 0.006), 0);
          const target = Math.min(1, 0.04 + env * (0.25 + shape * 0.7) * (0.35 + Math.random() * 0.65));
          return Animated.timing(v, { toValue: target, duration: 110, useNativeDriver: true });
        })
      ).start();
    }, 120);
    return () => clearInterval(id);
  }, [active, values]);

  return (
    <View style={[styles.row, { height }]}>
      {values.map((v, i) => (
        <Animated.View
          key={i}
          style={[
            styles.bar,
            { height, backgroundColor: color, opacity: i % 2 ? 0.55 : 1, transform: [{ scaleY: v }] },
          ]}
        />
      ))}
      <View style={[styles.axis, { top: height / 2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  bar: { width: 2, marginHorizontal: 1, borderRadius: 1 },
  axis: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#FFFFFF', opacity: 0.25 },
});
