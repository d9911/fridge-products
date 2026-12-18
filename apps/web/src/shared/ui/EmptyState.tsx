import s from './EmptyState.module.scss';
import { Icon, type IconName } from './Icon';

import type { ReactNode } from 'react';

type Props = { icon?: IconName; title: string; text?: string; action?: ReactNode };

export function EmptyState({ icon = 'box', title, text, action }: Props) {
  return (
    <div className={s.root}>
      <span className={s.tile}>
        <Icon name={icon} size={22} />
      </span>
      <p className={s.title}>{title}</p>
      {text && <p className={s.text}>{text}</p>}
      {action}
    </div>
  );
}
