import { memo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Line, Pattern, Rect } from 'react-native-svg';

function Grille({ height = 86 }) {
  const [w, setW] = useState(0);
  return (
    <View style={[styles.frame, { height }]} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      {w > 0 && (
        <Svg width={w - 16} height={height - 16}>
          <Defs>
            <Pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse">
              <Rect width="6" height="6" fill="#050505" />
              <Line x1="0" y1="0" x2="6" y2="0" stroke="#5A5A5A" strokeWidth="0.8" />
              <Line x1="0" y1="0" x2="0" y2="6" stroke="#5A5A5A" strokeWidth="0.8" />
            </Pattern>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#mesh)" />
          <Line x1={(w - 16) / 2} y1="0" x2={(w - 16) / 2} y2={height} stroke="#2A2A2A" strokeWidth="2" />
        </Svg>
      )}
    </View>
  );
}

export default memo(Grille);

const styles = StyleSheet.create({
  frame: {
    backgroundColor: '#6E6E6E',
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: '#9A9A9A',
    borderBottomWidth: 1,
    borderBottomColor: '#3A3A3A',
  },
});
