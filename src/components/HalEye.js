import { useEffect, useId, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, LinearGradient, RadialGradient, Stop } from 'react-native-svg';
import { TONES } from '../theme';

/**
 * Olho do HALL EVO.
 * mode: 'idle' | 'listen' | 'think' | 'alert'
 */
export default function HalEye({ size = 220, tone = 'blue', mode = 'idle', halo: showHalo = true }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const c = TONES[tone];
  const glow = useRef(new Animated.Value(0)).current;
  const core = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    glow.setValue(0);
    core.setValue(0);
    let anim;

    if (mode === 'alert') {
      const blink = (v) =>
        Animated.sequence([
          Animated.timing(v, { toValue: 1, duration: 90, useNativeDriver: true }),
          Animated.delay(260),
          Animated.timing(v, { toValue: 0, duration: 140, useNativeDriver: true }),
          Animated.delay(240),
        ]);
      anim = Animated.loop(Animated.parallel([blink(glow), blink(core)]));
    } else {
      const period = { idle: 4200, listen: 1600, think: 900 }[mode] ?? 4200;
      const wave = (v, p) =>
        Animated.sequence([
          Animated.timing(v, { toValue: 1, duration: p / 2, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
          Animated.timing(v, { toValue: 0, duration: p / 2, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        ]);
      anim = Animated.loop(Animated.parallel([wave(glow, period), wave(core, period * 0.92)]));
    }
    anim.start();
    return () => anim.stop();
  }, [mode, glow, core]);

  const range = {
    idle: { glow: [0.35, 0.85], core: [0.94, 1.04] },
    listen: { glow: [0.55, 1], core: [0.96, 1.1] },
    think: { glow: [0.45, 1], core: [0.9, 1.08] },
    alert: { glow: [0.08, 1], core: [0.8, 1.12] },
  }[mode];

  const glowOpacity = glow.interpolate({ inputRange: [0, 1], outputRange: range.glow });
  const coreScale = core.interpolate({ inputRange: [0, 1], outputRange: range.core });
  const haloOpacity = glow.interpolate({ inputRange: [0, 1], outputRange: [range.glow[0] * 0.4, range.glow[1] * 0.55] });

  const halo = size * 1.7;
  const ring = size * 0.075;
  const lens = size / 2 - ring;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* halo externo (maior que o olho, sem afetar o layout) */}
      {showHalo && (
      <Animated.View
        pointerEvents="none"
        style={[
          styles.center,
          { position: 'absolute', width: halo, height: halo, left: (size - halo) / 2, top: (size - halo) / 2, opacity: haloOpacity },
        ]}
      >
        <Svg width={halo} height={halo}>
          <Defs>
            <RadialGradient id={`h${id}`} cx="50%" cy="50%" r="50%">
              <Stop offset="0.45" stopColor={c.bright} stopOpacity="0.55" />
              <Stop offset="1" stopColor={c.bright} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={halo / 2} cy={halo / 2} r={halo / 2} fill={`url(#h${id})`} />
        </Svg>
      </Animated.View>
      )}

      {/* anel metálico + lente base */}
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id={`r${id}`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#A8A8A8" />
            <Stop offset="0.5" stopColor="#6A6A6A" />
            <Stop offset="1" stopColor="#3C3C3C" />
          </LinearGradient>
          <RadialGradient id={`l${id}`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={c.mid} />
            <Stop offset="0.55" stopColor={c.deep} />
            <Stop offset="1" stopColor="#000" />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#r${id})`} />
        <Circle cx={size / 2} cy={size / 2} r={lens + 1.5} fill="#050505" />
        <Circle cx={size / 2} cy={size / 2} r={lens} fill={`url(#l${id})`} />
      </Svg>

      {/* brilho pulsante da lente */}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.center, { opacity: glowOpacity }]}>
        <Svg width={lens * 2} height={lens * 2}>
          <Defs>
            <RadialGradient id={`g${id}`} cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={c.bright} />
              <Stop offset="0.35" stopColor={c.mid} stopOpacity="0.9" />
              <Stop offset="0.8" stopColor={c.deep} stopOpacity="0.4" />
              <Stop offset="1" stopColor="#000" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={lens} cy={lens} r={lens} fill={`url(#g${id})`} />
        </Svg>
      </Animated.View>

      {/* núcleo */}
      <Animated.View pointerEvents="none" style={[styles.center, { transform: [{ scale: coreScale }] }]}>
        <Svg width={size * 0.34} height={size * 0.34}>
          <Defs>
            <RadialGradient id={`c${id}`} cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={c.core} />
              <Stop offset="0.5" stopColor={c.bright} />
              <Stop offset="1" stopColor={c.bright} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={size * 0.17} cy={size * 0.17} r={size * 0.17} fill={`url(#c${id})`} />
        </Svg>
      </Animated.View>

      {/* ponto central e reflexo da lente */}
      <Svg width={size} height={size} style={StyleSheet.absoluteFill} pointerEvents="none">
        <Circle cx={size / 2} cy={size / 2} r={size * 0.028} fill="#FFFFFF" />
        <Ellipse
          cx={size * 0.36}
          cy={size * 0.3}
          rx={size * 0.11}
          ry={size * 0.05}
          fill="#FFFFFF"
          opacity={0.08}
          transform={`rotate(-35 ${size * 0.36} ${size * 0.3})`}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
});
