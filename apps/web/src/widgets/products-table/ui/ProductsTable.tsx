import { CategoryTile } from '@/entities/category';
import { FreshnessBadge, ProductThumb, type Product } from '@/entities/product';
import { EatButton } from '@/features/eat-product';
import { openProductEditor } from '@/features/product-editor';
import { useFormat, useT } from '@/shared/i18n';
import { Button } from '@/shared/ui';

import s from './ProductsTable.module.scss';

type Props = { products: readonly Product[]; today: Date; viewerId: number | undefined };

/** A table on wide screens, stacked cards on phones (same markup, CSS decides). */
export function ProductsTable({ products, today, viewerId }: Props) {
  const t = useT();
  const f = useFormat();
  return (
    <div className={s.wrap}>
      <table className={s.table}>
        <thead>
          <tr>
            <th>{t('table.product')}</th>
            <th>{t('table.category')}</th>
            <th className={s.num}>{t('table.quantity')}</th>
            <th className={s.num}>{t('table.price')}</th>
            <th>{t('table.expires')}</th>
            <th>{t('table.owner')}</th>
            <th>
              <span className='visually-hidden'>{t('table.actions')}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td className={s.product}>
                <ProductThumb image={p.image} fallback={<CategoryTile name={p.categoryName} />} />
                <span>
                  <strong>{p.name}</strong>
                  {p.description && <small>{p.description}</small>}
                </span>
              </td>
              <td data-label={t('table.category')} className={s.category}>
                <span>{p.categoryName ?? t('product.noCategory')}</span>
              </td>
              <td data-label={t('table.quantity')} className={s.num}>
                {p.quantity}
              </td>
              <td data-label={t('table.price')} className={s.num}>
                {p.price === null ? '—' : f.money(p.price)}
              </td>
              <td data-label={t('table.expires')}>
                <span className={s.expiry}>
                  <FreshnessBadge expiresAt={p.expiresAt} today={today} />
                  {p.expiresAt && <small>{f.date(p.expiresAt)}</small>}
                </span>
              </td>
              <td data-label={t('table.owner')} className={s.owner}>
                {p.ownerId === viewerId ? t('product.you') : (p.ownerName ?? '—')}
              </td>
              <td className={s.actions}>
                {p.canManage && (
                  <>
                    <Button size='sm' variant='ghost' icon='edit' aria-label={`${t('product.edit')}: ${p.name}`} onClick={() => openProductEditor(p)} />
                    <EatButton id={p.id} name={p.name} />
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
