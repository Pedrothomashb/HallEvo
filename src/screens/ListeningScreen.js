import { StyleSheet, View } from 'react-native';
import HalEye from '../components/HalEye';
import Waveform from '../components/Waveform';

export default function ListeningScreen() {
  return (
    <View style={styles.wrap}>
      <HalEye size={240} mode="listen" />
      <Waveform height={120} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 36 },
});
