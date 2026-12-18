import { useT } from '@/shared/i18n';
import { Icon, type IconName } from '@/shared/ui';

import { daysLeft, freshness } from '../model/freshness';

import s from './FreshnessBadge.module.scss';

import type { Freshness } from '../model/types';

const ICON = { fresh: 'check', soon: 'clock', expired: 'alert', unknown: 'calendar' } as const satisfies Record<Freshness, IconName>;

/** Status as an icon on a tinted pill: no colored dots, the text stays ink. */
export function FreshnessBadge({ expiresAt, today }: { expiresAt: string | null; today: Date }) {
  const t = useT();
  const f = freshness(expiresAt, today);
  const d = daysLeft(expiresAt, today);
  const text = d === null ? t('fresh.unknown') : d === 0 ? t('days.today') : d > 0 ? t('days.left', { n: d }) : t('days.ago', { n: -d });
  return (
    <span className={`${s.badge} ${s[f]}`} title={t(`fresh.${f}`)}>
      <Icon name={ICON[f]} size={14} />
      {text}
    </span>
  );
}
