import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import HalEye from '../components/HalEye';
import HardwarePanel from '../components/HardwarePanel';
import useFakeHardware from '../hooks/useFakeHardware';

export default function HardwareScreen() {
  const [stress, setStress] = useState(false);
  const hw = useFakeHardware(stress);
  const { width } = useWindowDimensions();

  return (
    <ScrollView contentContainerStyle={styles.wrap} showsVerticalScrollIndicator={false}>
      <View style={styles.top}>
        <Pressable onLongPress={() => setStress((s) => !s)}>
          <HalEye size={96} halo={false} tone={hw.critical ? 'red' : 'blue'} mode={hw.critical ? 'alert' : 'idle'} />
        </Pressable>
      </View>

      <HardwarePanel hw={hw} width={width - 32} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingVertical: 12, gap: 18 },
  top: { alignItems: 'center' },
});
