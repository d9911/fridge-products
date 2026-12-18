import s from './Field.module.scss';

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';

type Wrap = { label: string; hideLabel?: boolean; className?: string };

function Label({ label, hideLabel, className, children }: Wrap & { children: ReactNode }) {
  return (
    <label className={[s.field, className].filter(Boolean).join(' ')}>
      <span className={hideLabel ? 'visually-hidden' : s.label}>{label}</span>
      {children}
    </label>
  );
}

export function TextField({ label, hideLabel, className, ...input }: Wrap & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Label label={label} hideLabel={hideLabel} className={className}>
      <input className={s.control} {...input} />
    </Label>
  );
}

export function SelectField({ label, hideLabel, className, children, ...select }: Wrap & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Label label={label} hideLabel={hideLabel} className={className}>
      <select className={`${s.control} ${s.select}`} {...select}>
        {children}
      </select>
    </Label>
  );
}
