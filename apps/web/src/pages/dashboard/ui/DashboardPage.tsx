import { useState } from 'react';

import { inventoryStats, useProducts } from '@/entities/product';
import { useSession } from '@/entities/session';
import { openProductEditor } from '@/features/product-editor';
import { featureEnabled } from '@/shared/config';
import { useFormat, useT, type MessageKey } from '@/shared/i18n';
import { Button, EmptyState, PageHeader, Skeleton } from '@/shared/ui';
import { ExpiringList } from '@/widgets/expiring-list';
import { CategoryMix, ExpiryTimeline, FreshnessMix, IntakeTrend } from '@/widgets/inventory-charts';
import { KpiRow } from '@/widgets/kpi-row';

import s from './DashboardPage.module.scss';

function greetingKey(hour: number): MessageKey {
  if (hour < 5) return 'greeting.night';
  if (hour < 12) return 'greeting.morning';
  if (hour < 18) return 'greeting.day';
  return hour < 23 ? 'greeting.evening' : 'greeting.night';
}

export function DashboardPage() {
  const t = useT();
  const f = useFormat();
  const [today] = useState(() => new Date());
  const user = useSession().data;
  const products = useProducts();

  const add = (
    <Button variant='primary' icon='plus' onClick={() => openProductEditor()}>
      {t('product.add')}
    </Button>
  );

  if (products.isError) {
    return (
      <EmptyState
        icon='alert'
        title={t('state.error')}
        text={products.error.message}
        action={<Button onClick={() => void products.refetch()}>{t('state.retry')}</Button>}
      />
    );
  }

  const list = products.data ?? [];
  const stats = inventoryStats(list, today);
  const charts = featureEnabled('dashboardCharts');

  return (
    <div className={s.page}>
      <PageHeader
        eyebrow={f.date(today, { weekday: 'long', day: 'numeric', month: 'long' })}
        title={t(greetingKey(today.getHours()), { name: user?.name ?? '' })}
        subtitle={t('dash.subtitle', { soon: stats.byFreshness.soon, expired: stats.byFreshness.expired })}
        action={add}
      />
      {products.isPending ? (
        <div className={s.loading}>
          <Skeleton height='9rem' />
          <Skeleton height='20rem' />
        </div>
      ) : (
        <>
          <KpiRow stats={stats} />
          {charts && (
            <div className={s.wide}>
              <ExpiryTimeline stats={stats} />
              <CategoryMix stats={stats} />
            </div>
          )}
          <div className={s.wide}>
            <div className={s.stack}>
              {charts && <IntakeTrend stats={stats} />}
              <FreshnessMix stats={stats} />
            </div>
            <ExpiringList products={list} today={today} />
          </div>
        </>
      )}
    </div>
  );
}
