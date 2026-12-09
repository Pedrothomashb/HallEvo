import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import HalEye from '../components/HalEye';
import { COLORS } from '../theme';

const EYE = 220;
const ORBIT = 300;

function Orbit({ duration, reverse, dash, r, opacity }) {
  const spin = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.loop(
      Animated.timing(spin, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true })
    );
    a.start();
    return () => a.stop();
  }, [spin, duration]);
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: reverse ? ['360deg', '0deg'] : ['0deg', '360deg'] });
  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.center, { transform: [{ rotate }] }]}>
      <Svg width={ORBIT} height={ORBIT}>
        <Circle
          cx={ORBIT / 2}
          cy={ORBIT / 2}
          r={r}
          fill="none"
          stroke={COLORS.blue}
          strokeWidth="2"
          strokeDasharray={dash}
          strokeLinecap="round"
          opacity={opacity}
        />
      </Svg>
    </Animated.View>
  );
}

export default function ThinkingScreen() {
  return (
    <View style={styles.wrap}>
      <View style={{ width: ORBIT, height: ORBIT, alignItems: 'center', justifyContent: 'center' }}>
        <Orbit duration={3200} r={ORBIT / 2 - 6} dash="60 14 6 14" opacity={0.8} />
        <Orbit duration={5200} reverse r={ORBIT / 2 - 18} dash="2 8" opacity={0.5} />
        <HalEye size={EYE} mode="think" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', justifyContent: 'center' },
});
