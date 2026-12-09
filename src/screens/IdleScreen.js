import { StyleSheet, View } from 'react-native';
import HalEye from '../components/HalEye';

export default function IdleScreen() {
  return (
    <View style={styles.wrap}>
      <HalEye size={250} mode="idle" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
