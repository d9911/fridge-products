import { SOON_DAYS, type InventoryStats } from '@/entities/product';
import { useFormat, useT } from '@/shared/i18n';
import { AreaChart, BarChart, Card, DonutChart, MixBar } from '@/shared/ui';

type Props = { stats: InventoryStats };

const describe = (items: { label: string; value: number }[]) => items.map((i) => `${i.label}: ${i.value}`).join(', ');

export function ExpiryTimeline({ stats }: Props) {
  const t = useT();
  const f = useFormat();
  const bars = stats.timeline.map((d, i) => ({
    key: d.date,
    label: i === 0 ? t('days.today') : f.date(d.date, { day: 'numeric' }),
    value: d.count,
    highlight: i <= SOON_DAYS,
  }));
  return (
    <Card title={t('chart.timeline')} hint={t('chart.timelineHint')}>
      <BarChart bars={bars} summary={describe(bars)} />
    </Card>
  );
}

export function CategoryMix({ stats }: Props) {
  const t = useT();
  const slices = stats.byCategory.map((c) => ({ key: String(c.id), label: c.name ?? t('product.noCategory'), value: c.count }));
  const total = slices.reduce((a, x) => a + x.value, 0);
  return (
    <Card title={t('chart.categories')} hint={t('chart.categoriesHint')}>
      <DonutChart slices={slices} summary={describe(slices)} total={String(total)} totalLabel={t('chart.total')} />
    </Card>
  );
}

export function IntakeTrend({ stats }: Props) {
  const t = useT();
  const f = useFormat();
  const points = stats.intake.map((d) => ({ key: d.date, label: f.date(d.date), value: d.count }));
  return (
    <Card title={t('chart.intake')} hint={t('chart.intakeHint')}>
      <AreaChart points={points} summary={describe(points)} />
    </Card>
  );
}

export function FreshnessMix({ stats }: Props) {
  const t = useT();
  const { fresh, soon, expired, unknown } = stats.byFreshness;
  const parts = [
    { key: 'fresh', label: t('fresh.fresh'), value: fresh, color: 'var(--status-fresh-bar)' },
    { key: 'soon', label: t('fresh.soon'), value: soon, color: 'var(--status-soon-bar)' },
    { key: 'expired', label: t('fresh.expired'), value: expired, color: 'var(--status-expired-bar)' },
    { key: 'unknown', label: t('fresh.unknown'), value: unknown, color: 'var(--hairline-strong)' },
  ];
  return (
    <Card title={t('chart.freshness')}>
      <MixBar parts={parts} summary={describe(parts)} />
    </Card>
  );
}
