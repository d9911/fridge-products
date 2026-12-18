import { CategoryTile } from '@/entities/category';
import { byExpiry, freshness, FreshnessBadge, ProductThumb, type Product } from '@/entities/product';
import { EatButton } from '@/features/eat-product';
import { useT } from '@/shared/i18n';
import { Card, EmptyState } from '@/shared/ui';

import s from './ExpiringList.module.scss';

/** Rows shown on the dashboard. */
const LIMIT = 6;

/** What to eat first: expiring soon, soonest on top. */
export function ExpiringList({ products, today }: { products: readonly Product[]; today: Date }) {
  const t = useT();
  const urgent = products
    .filter((p) => freshness(p.expiresAt, today) === 'soon')
    .sort(byExpiry)
    .slice(0, LIMIT);

  return (
    <Card title={t('list.expiring')}>
      {urgent.length === 0 ? (
        <EmptyState icon='check' title={t('list.expiringEmpty')} />
      ) : (
        <ul className={s.list}>
          {urgent.map((p) => (
            <li key={p.id} className={s.row}>
              <ProductThumb image={p.image} fallback={<CategoryTile name={p.categoryName} />} />
              <span className={s.text}>
                <strong>{p.name}</strong>
                <small>
                  {p.quantity} × {p.categoryName ?? t('product.noCategory')}
                </small>
              </span>
              <FreshnessBadge expiresAt={p.expiresAt} today={today} />
              {p.canManage && <EatButton id={p.id} name={p.name} compact />}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
