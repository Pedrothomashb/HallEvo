import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StatusBar as RNStatusBar, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Grille from './src/components/Grille';
import IdleScreen from './src/screens/IdleScreen';
import HardwareScreen from './src/screens/HardwareScreen';
import ListeningScreen from './src/screens/ListeningScreen';
import ThinkingScreen from './src/screens/ThinkingScreen';
import AlertScreen from './src/screens/AlertScreen';
import { COLORS, MONO } from './src/theme';

const SCREENS = [
  { key: 'idle', label: 'PADRÃO', Comp: IdleScreen },
  { key: 'hw', label: 'HARDWARE', Comp: HardwareScreen },
  { key: 'listen', label: 'OUVIR', Comp: ListeningScreen },
  { key: 'think', label: 'PENSAR', Comp: ThinkingScreen },
  { key: 'alert', label: 'ALERTA', Comp: AlertScreen, danger: true },
];

function Logo() {
  return (
    <View style={styles.logo}>
      <View style={styles.logoLeft}>
        <Text style={styles.logoText}>HALL</Text>
      </View>
      <View style={styles.logoRight}>
        <Text style={styles.logoText}>EVO</Text>
      </View>
    </View>
  );
}

export default function App() {
  const [current, setCurrent] = useState('idle');
  const fade = useRef(new Animated.Value(1)).current;
  const { Comp } = SCREENS.find((s) => s.key === current);

  useEffect(() => {
    fade.setValue(0);
    const a = Animated.timing(fade, { toValue: 1, duration: 320, useNativeDriver: true });
    a.start();
    return () => a.stop();
  }, [current, fade]);

  const go = (key) => key !== current && setCurrent(key);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Logo />
      </View>

      {/* só a tela aberta fica montada / ativa */}
      <Animated.View style={[styles.content, { opacity: fade }]}>
        <Comp key={current} />
      </Animated.View>

      <Grille height={64} />

      <View style={styles.selector}>
        {SCREENS.map((s) => {
          const active = s.key === current;
          const led = s.danger ? COLORS.red : COLORS.blue;
          return (
            <Pressable
              key={s.key}
              onPress={() => go(s.key)}
              style={({ pressed }) => [styles.key, active && styles.keyActive, pressed && { opacity: 0.6 }]}
            >
              <View
                style={[
                  styles.led,
                  { backgroundColor: active ? led : '#1C2228' },
                  active && { shadowColor: led, shadowOpacity: 1, shadowRadius: 6, elevation: 4 },
                ]}
              />
              <Text style={[styles.keyLabel, active && { color: COLORS.text }]} numberOfLines={1}>
                {s.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const TOP = Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 24) + 10 : 54;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    paddingTop: TOP,
    paddingHorizontal: 18,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: { flexDirection: 'row', borderWidth: 3, borderColor: '#FFFFFF' },
  logoLeft: { backgroundColor: COLORS.blue, paddingHorizontal: 10, paddingVertical: 2, borderRightWidth: 3, borderColor: '#FFF' },
  logoRight: { backgroundColor: '#000', paddingHorizontal: 12, paddingVertical: 2 },
  logoText: { color: '#FFF', fontSize: 22, fontWeight: '900', letterSpacing: 1 },
  content: { flex: 1 },
  selector: {
    flexDirection: 'row',
    backgroundColor: '#0E1013',
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 30 : 14,
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: '#1E2329',
  },
  key: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#15191E',
    borderWidth: 1,
    borderColor: '#23292F',
    gap: 3,
  },
  keyActive: { backgroundColor: '#0A0C0E', borderColor: '#3A434C' },
  led: { width: 18, height: 3, borderRadius: 2, marginBottom: 3 },
  keyLabel: { fontFamily: MONO, color: COLORS.textDim, fontSize: 9, letterSpacing: 1, fontWeight: '700' },
});
