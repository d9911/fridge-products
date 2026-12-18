import { SOON_DAYS, type InventoryStats } from '@/entities/product';
import { useFormat, useT, type MessageKey } from '@/shared/i18n';
import { useCountUp } from '@/shared/lib';
import { Icon, type IconName } from '@/shared/ui';

import s from './KpiRow.module.scss';

type Kpi = { label: MessageKey; hint: string; value: number; icon: IconName; format: (n: number) => string; tone: string };

function StatCard({ label, hint, value, icon, format, tone }: Kpi) {
  const t = useT();
  const shown = useCountUp(value);
  return (
    <article className={s.card}>
      <span className={`${s.tile} ${s[tone]}`}>
        <Icon name={icon} size={18} />
      </span>
      <strong className={s.value}>{format(Math.round(shown))}</strong>
      <span className={s.label}>{t(label)}</span>
      <span className={s.hint}>{hint}</span>
    </article>
  );
}

export function KpiRow({ stats }: { stats: InventoryStats }) {
  const t = useT();
  const f = useFormat();
  const kpis: Kpi[] = [
    {
      label: 'kpi.items',
      hint: t('kpi.itemsHint', { count: stats.products - stats.byFreshness.expired }),
      value: stats.items,
      icon: 'box',
      format: f.number,
      tone: 'cyan',
    },
    { label: 'kpi.soon', hint: t('kpi.soonHint', { days: SOON_DAYS }), value: stats.byFreshness.soon, icon: 'clock', format: f.number, tone: 'amber' },
    { label: 'kpi.expired', hint: t('kpi.expiredHint'), value: stats.byFreshness.expired, icon: 'alert', format: f.number, tone: 'red' },
    { label: 'kpi.value', hint: t('kpi.valueHint'), value: stats.value, icon: 'wallet', format: f.money, tone: 'violet' },
  ];
  return (
    <div className={s.row}>
      {kpis.map((k) => (
        <StatCard key={k.label} {...k} />
      ))}
    </div>
  );
}
