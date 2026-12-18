import s from './PageHeader.module.scss';

import type { ReactNode } from 'react';

type Props = { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode };

export function PageHeader({ eyebrow, title, subtitle, action }: Props) {
  return (
    <header className={s.header}>
      <div>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <h1 className={s.title}>{title}</h1>
        {subtitle && <p className={s.subtitle}>{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}
