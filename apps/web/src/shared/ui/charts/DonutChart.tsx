import s from './charts.module.scss';

export type Slice = { key: string; label: string; value: number };

type Props = { slices: readonly Slice[]; summary: string; total: string; totalLabel: string };

const R = 42; // ring radius in viewBox units
const C = 2 * Math.PI * R;

/** Pastel ring with the total in the middle and a legend beside it. */
export function DonutChart({ slices, summary, total, totalLabel }: Props) {
  const sum = slices.reduce((a, x) => a + x.value, 0) || 1;
  // Where each arc starts along the ring: running total of the arcs before it.
  const lengths = slices.map((x) => (x.value / sum) * C);
  const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, l) => a + l, 0));
  return (
    <figure className={s.donutWrap} role='img' aria-label={summary}>
      <div className={s.donut}>
        <svg viewBox='0 0 100 100'>
          <circle cx='50' cy='50' r={R} className={s.ringTrack} />
          {slices.map((x, i) => (
            <circle
              key={x.key}
              cx='50'
              cy='50'
              r={R}
              className={s.ring}
              stroke={`var(--chart-${(i % 6) + 1})`}
              strokeDasharray={`${Math.max(0, (lengths[i] ?? 0) - 1.5)} ${C}`}
              strokeDashoffset={-(starts[i] ?? 0)}
            />
          ))}
        </svg>
        <div className={s.donutCenter}>
          <strong>{total}</strong>
          <span>{totalLabel}</span>
        </div>
      </div>
      <ul className={s.legend}>
        {slices.map((x, i) => (
          <li key={x.key}>
            <span className={s.swatch} style={{ background: `var(--chart-${(i % 6) + 1})` }} />
            <span className={s.legendLabel}>{x.label}</span>
            <span className={s.legendValue}>{x.value}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
