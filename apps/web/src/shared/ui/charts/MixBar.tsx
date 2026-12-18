import s from './charts.module.scss';

export type MixPart = { key: string; label: string; value: number; color: string };

/** One horizontal bar split into parts, with counts under it. */
export function MixBar({ parts, summary }: { parts: readonly MixPart[]; summary: string }) {
  const sum = parts.reduce((a, p) => a + p.value, 0) || 1;
  return (
    <figure className={s.figure} role='img' aria-label={summary}>
      <div className={s.mix}>
        {parts.map((p) => p.value > 0 && <span key={p.key} style={{ flexGrow: p.value / sum, background: p.color }} title={`${p.label}: ${p.value}`} />)}
      </div>
      <ul className={s.mixLegend}>
        {parts.map((p) => (
          <li key={p.key}>
            <span className={s.swatch} style={{ background: p.color }} />
            {p.label}
            <strong>{p.value}</strong>
          </li>
        ))}
      </ul>
    </figure>
  );
}
