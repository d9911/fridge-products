import s from './charts.module.scss';

export type Bar = { key: string; label: string; value: number; highlight?: boolean };

type Props = { bars: readonly Bar[]; summary: string; height?: number; formatValue?: (n: number) => string };

/** Vertical bars in CSS: crisp at any width, labels stay real text. */
export function BarChart({ bars, summary, height = 180, formatValue = String }: Props) {
  const max = Math.max(1, ...bars.map((b) => b.value));
  return (
    <figure className={s.figure} role='img' aria-label={summary}>
      <div className={s.bars} style={{ height }}>
        {bars.map((b, i) => (
          <div key={b.key} className={s.barSlot} title={`${b.label}: ${formatValue(b.value)}`}>
            {b.value > 0 && <span className={s.barValue}>{formatValue(b.value)}</span>}
            <span
              className={`${s.bar} ${b.highlight ? s.barHot : ''}`}
              style={{ height: `${Math.max(b.value ? 6 : 2, (b.value / max) * 100)}%`, animationDelay: `${i * 25}ms` }}
            />
          </div>
        ))}
      </div>
      <div className={s.axis} aria-hidden>
        {bars.map((b) => (
          <span key={b.key}>{b.label}</span>
        ))}
      </div>
    </figure>
  );
}
