import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { MONO } from '../theme';

const palette = (critical) =>
  critical ? { bg: '#6E1410', fg: '#FFD0C8', dim: 'rgba(255,208,200,0.25)' } : { bg: '#25479A', fg: '#DCE6FF', dim: 'rgba(220,230,255,0.22)' };

function Frame({ fg, dim }) {
  return (
    <>
      <Rect x="8" y="6" width="84" height="74" fill="none" stroke={fg} strokeWidth="0.5" opacity="0.7" />
      {[0, 1, 2, 3].map((i) => (
        <Line key={i} x1="8" x2="92" y1={6 + 74 * ((i + 1) / 5)} y2={6 + 74 * ((i + 1) / 5)} stroke={dim} strokeWidth="0.3" />
      ))}
    </>
  );
}

function Tile({ size, critical, label, value, children }) {
  const c = palette(critical);
  return (
    <View style={[styles.tile, { width: size, height: size, backgroundColor: c.bg }]}>
      <Svg width={size} height={size * 0.82} viewBox="0 0 100 82">
        <Frame fg={c.fg} dim={c.dim} />
        {children(c)}
      </Svg>
      <View style={styles.tags}>
        <Text style={[styles.tag, { backgroundColor: c.fg, color: c.bg }]}>{label}</Text>
        <Text style={[styles.tagLine, { borderColor: c.fg, color: c.fg }]}>{value}</Text>
      </View>
    </View>
  );
}

const linePath = (data, min, max) =>
  data
    .map((v, i) => {
      const x = 8 + (i / (data.length - 1)) * 84;
      const y = 80 - ((v - min) / (max - min)) * 70;
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

function CpuTile({ size, critical, history, usage }) {
  const curves = 9;
  const pts = 36;
  const amp = 0.35 + usage / 140;
  return (
    <Tile size={size} critical={critical} label="CPU" value={`${usage.toFixed(0)}%`}>
      {(c) =>
        Array.from({ length: curves }, (_, k) => {
          let d = '';
          for (let i = 0; i < pts; i++) {
            const u = i / (pts - 1);
            const peak =
              Math.exp(-((u - 0.3) ** 2) / 0.012) * (1 - k / curves) +
              Math.exp(-((u - 0.62) ** 2) / 0.02) * 0.55 * (0.4 + k / curves) +
              Math.exp(-((u - 0.86) ** 2) / 0.005) * 0.2;
            const noise = ((history[(i + k * 3) % history.length] ?? 50) / 100) * 0.1;
            const y = 76 - k * 3 - (peak + noise) * 52 * amp;
            d += `${i ? 'L' : 'M'}${(8 + u * 84).toFixed(1)} ${y.toFixed(1)} `;
          }
          return <Path key={k} d={d} fill="none" stroke={c.fg} strokeWidth="0.6" opacity={0.3 + (k / curves) * 0.7} />;
        })
      }
    </Tile>
  );
}

function CoresTile({ size, critical, cores }) {
  const w = 84 / cores.length;
  return (
    <Tile size={size} critical={critical} label="CORES" value={`${cores.length}`}>
      {(c) =>
        cores.map((v, i) => {
          const h = (v / 100) * 70;
          return <Rect key={i} x={8 + i * w + w * 0.2} y={80 - h} width={w * 0.6} height={h} fill={c.fg} opacity={0.4 + (v / 100) * 0.6} />;
        })
      }
    </Tile>
  );
}

function TempTile({ size, critical, tempHistory, temp }) {
  const min = 30;
  const max = 100;
  const limitY = 80 - ((85 - min) / (max - min)) * 70;
  const d = linePath(tempHistory, min, max);
  return (
    <Tile size={size} critical={critical} label="TEMP" value={`${temp.toFixed(0)}°C`}>
      {(c) => (
        <>
          <Path d={`${d} L92 80 L8 80 Z`} fill={c.fg} opacity="0.12" />
          <Path d={d} fill="none" stroke={c.fg} strokeWidth="1" />
          <Line x1="8" x2="92" y1={limitY} y2={limitY} stroke={c.fg} strokeWidth="0.6" strokeDasharray="2 2" />
        </>
      )}
    </Tile>
  );
}

function MemTile({ size, critical, ram, gpu }) {
  const arc = (r, pct) => {
    const len = 2 * Math.PI * r;
    return { strokeDasharray: `${(len * pct) / 100} ${len}` };
  };
  return (
    <Tile size={size} critical={critical} label="MEM" value={`${ram.toFixed(0)}%`}>
      {(c) => (
        <>
          {[28, 18].map((r) => (
            <Circle key={r} cx="50" cy="43" r={r} fill="none" stroke={c.dim} strokeWidth="5" />
          ))}
          <Circle cx="50" cy="43" r="28" fill="none" stroke={c.fg} strokeWidth="5" transform="rotate(-90 50 43)" {...arc(28, ram)} />
          <Circle cx="50" cy="43" r="18" fill="none" stroke={c.fg} strokeWidth="5" opacity="0.6" transform="rotate(-90 50 43)" {...arc(18, gpu)} />
          <Circle cx="50" cy="43" r="2" fill={c.fg} />
        </>
      )}
    </Tile>
  );
}

function HardwarePanel({ hw, width }) {
  const gap = 10;
  const size = (width - gap) / 2;
  const p = { size, critical: hw.critical };
  return (
    <View style={[styles.grid, { width, gap }]}>
      <CpuTile {...p} history={hw.history} usage={hw.usage} />
      <CoresTile {...p} cores={hw.cores} />
      <TempTile {...p} tempHistory={hw.tempHistory} temp={hw.temp} />
      <MemTile {...p} ram={hw.ram} gpu={hw.gpu} />
    </View>
  );
}

export default memo(HardwarePanel);

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  tile: { alignItems: 'center', justifyContent: 'center' },
  tags: { flexDirection: 'row', gap: 8, marginTop: -2 },
  tag: { fontFamily: MONO, fontWeight: '900', fontSize: 11, paddingHorizontal: 7, paddingVertical: 1, letterSpacing: 1 },
  tagLine: { fontFamily: MONO, fontWeight: '700', fontSize: 11, paddingHorizontal: 7, borderWidth: 1, minWidth: 44, textAlign: 'center' },
});
