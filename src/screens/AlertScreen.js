import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import HalEye from '../components/HalEye';
import useFakeHardware from '../hooks/useFakeHardware';
import { COLORS } from '../theme';

export default function AlertScreen() {
  const hw = useFakeHardware(true);
  const flash = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(flash, { toValue: 1, duration: 90, useNativeDriver: true }),
        Animated.delay(260),
        Animated.timing(flash, { toValue: 0, duration: 140, useNativeDriver: true }),
        Animated.delay(240),
      ])
    );
    a.start();
    return () => a.stop();
  }, [flash]);

  return (
    <View style={styles.wrap}>
      <Animated.View pointerEvents="none" style={[styles.vignette, { opacity: flash }]} />
      <HalEye size={250} tone="red" mode="alert" />
      <Text style={styles.readout}>
        CPU: {hw.cpuModel} - {hw.temp.toFixed(0)}°C{'\n'}USAGE: {hw.usage.toFixed(0)}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 40 },
  vignette: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 3,
    borderColor: COLORS.red,
    backgroundColor: 'rgba(255,40,30,0.06)',
  },
  readout: { color: COLORS.red, fontWeight: '800', fontSize: 16, lineHeight: 24, textAlign: 'center' },
});
