import { useId } from 'react';

import s from './charts.module.scss';

export type Point = { key: string; label: string; value: number };

type Props = { points: readonly Point[]; summary: string; height?: number; ticks?: number };

const W = 600; // drawing width in viewBox units; the SVG stretches to its box

/** Catmull-Rom through every point, drawn as cubic Béziers; y is clamped so the curve never dips below zero. */
function smoothPath(xy: readonly (readonly [number, number])[]) {
  const bottom = Math.max(...xy.map(([, y]) => y));
  return xy
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [x0, y0] = xy[i - 2] ?? xy[i - 1]!;
      const [x1, y1] = xy[i - 1]!;
      const [x3, y3] = xy[i + 1] ?? [x, y];
      const c1 = [x1 + (x - x0) / 6, Math.min(bottom, y1 + (y - y0) / 6)];
      const c2 = [x - (x3 - x1) / 6, Math.min(bottom, y - (y3 - y1) / 6)];
      return `C${c1.join(',')} ${c2.join(',')} ${x},${y}`;
    })
    .join(' ');
}

/** Smooth area with a cyan wash and a blue line. */
export function AreaChart({ points, summary, height = 180, ticks = 5 }: Props) {
  const id = useId();
  const max = Math.max(1, ...points.map((p) => p.value));
  const step = points.length > 1 ? W / (points.length - 1) : W;
  const xy = points.map((p, i) => [i * step, height - 8 - (p.value / max) * (height - 24)] as const);
  const line = smoothPath(xy);
  const every = Math.max(1, Math.ceil((points.length - 1) / (ticks - 1)));
  const tickLabels = points.filter((_, i) => i % every === 0 || i === points.length - 1);

  return (
    <figure className={s.figure} role='img' aria-label={summary}>
      <svg className={s.area} viewBox={`0 0 ${W} ${height}`} preserveAspectRatio='none' style={{ height }}>
        <defs>
          <linearGradient id={id} x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor='var(--primary)' stopOpacity='.35' />
            <stop offset='1' stopColor='var(--primary)' stopOpacity='0' />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1='0' x2={W} y1={height * f} y2={height * f} className={s.grid} />
        ))}
        <path d={`${line} L${W},${height} L0,${height} Z`} fill={`url(#${id})`} />
        <path d={line} className={s.line} vectorEffect='non-scaling-stroke' />
      </svg>
      <div className={s.ticks} aria-hidden>
        {tickLabels.map((p) => (
          <span key={p.key}>{p.label}</span>
        ))}
      </div>
    </figure>
  );
}
