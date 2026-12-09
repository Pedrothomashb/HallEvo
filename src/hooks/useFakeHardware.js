import { useEffect, useRef, useState } from 'react';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const walk = (v, step, min, max, target) =>
  clamp(v + (Math.random() - 0.5) * step + (target != null ? (target - v) * 0.25 : 0), min, max);
const series = (n, base, spread) => Array.from({ length: n }, () => base + Math.random() * spread);

export const HIGH_USAGE = 90;
export const HIGH_TEMP = 85;
const N = 40;
const CORES = 12;

/** Dados de hardware falsos. forceHigh empurra tudo para a zona crítica. */
export default function useFakeHardware(forceHigh = false) {
  const [hw, setHw] = useState(() => ({
    cpuModel: 'HAL-9000',
    usage: forceHigh ? 93 : 46,
    temp: forceHigh ? 88 : 58,
    ram: forceHigh ? 90 : 61,
    gpu: forceHigh ? 89 : 38,
    clock: 3.4,
    cores: series(CORES, forceHigh ? 85 : 25, 40),
    history: series(N, 40, 20),
    tempHistory: series(N, 55, 6),
    ramHistory: series(N, 58, 8),
  }));
  const high = useRef(forceHigh);
  high.current = forceHigh;

  useEffect(() => {
    const id = setInterval(() => {
      setHw((p) => {
        const h = high.current;
        const usage = walk(p.usage, 14, 4, 100, h ? 96 : 52);
        const temp = walk(p.temp, 3, 35, 99, h ? 92 : 40 + usage * 0.35);
        const ram = walk(p.ram, 4, 20, 99, h ? 94 : 62);
        return {
          ...p,
          usage,
          temp,
          ram,
          gpu: walk(p.gpu, 10, 2, 100, h ? 91 : 40),
          clock: clamp(2.2 + usage / 50 + (Math.random() - 0.5) * 0.2, 1.2, 5.2),
          cores: p.cores.map((c) => walk(c, 30, 0, 100, usage)),
          history: [...p.history.slice(1), usage],
          tempHistory: [...p.tempHistory.slice(1), temp],
          ramHistory: [...p.ramHistory.slice(1), ram],
        };
      });
    }, 900);
    return () => clearInterval(id);
  }, []);

  const critical = hw.usage >= HIGH_USAGE || hw.temp >= HIGH_TEMP;
  return { ...hw, critical };
}
