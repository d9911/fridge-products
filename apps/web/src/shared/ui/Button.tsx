import s from './Button.module.scss';
import { Icon, type IconName } from './Icon';

import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** primary: the one main action of a block. Never two side by side. */
  variant?: 'primary' | 'outline' | 'soft' | 'ghost';
  size?: 'md' | 'sm';
  icon?: IconName;
};

export function Button({ variant = 'soft', size = 'md', icon, className, children, type = 'button', ...rest }: Props) {
  const iconOnly = !children;
  return (
    <button type={type} className={[s.button, s[variant], s[size], iconOnly && s.iconOnly, className].filter(Boolean).join(' ')} {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      {children}
    </button>
  );
}
