import s from './Segmented.module.scss';

type Option<T extends string> = { value: T; label: string };
type Props<T extends string> = { label: string; value: T; options: readonly Option<T>[]; onChange: (value: T) => void };

/** Tab track: muted pill, the selected tab is a white pill. */
export function Segmented<T extends string>({ label, value, options, onChange }: Props<T>) {
  return (
    <div className={s.track} role='radiogroup' aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type='button' role='radio' aria-checked={o.value === value} className={s.tab} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
