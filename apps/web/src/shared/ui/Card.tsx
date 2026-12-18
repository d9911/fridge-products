import s from './Card.module.scss';

import type { ReactNode } from 'react';

type Props = { title?: string; hint?: string; action?: ReactNode; className?: string; children: ReactNode };

/** White panel on the warm canvas. No border, no shadow: contrast does the work. */
export function Card({ title, hint, action, className, children }: Props) {
  return (
    <section className={[s.card, className].filter(Boolean).join(' ')}>
      {(title || action) && (
        <header className={s.head}>
          <div>
            {title && <h2 className={s.title}>{title}</h2>}
            {hint && <p className={s.hint}>{hint}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
