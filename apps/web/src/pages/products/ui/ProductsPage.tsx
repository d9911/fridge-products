import { useState } from 'react';
import { useSearchParams } from 'react-router';

import { byExpiry, filterProducts, STATUS_FILTERS, useProducts, type ProductFilter, type StatusFilter } from '@/entities/product';
import { useSession } from '@/entities/session';
import { openProductEditor } from '@/features/product-editor';
import { ProductFilters } from '@/features/product-filters';
import { useT } from '@/shared/i18n';
import { oneOf } from '@/shared/lib';
import { Button, EmptyState, PageHeader, Skeleton } from '@/shared/ui';
import { ProductsTable } from '@/widgets/products-table';

import s from './ProductsPage.module.scss';

const isStatus = oneOf(STATUS_FILTERS);

/** Filters live in the URL: a search can be shared or bookmarked. */
function useFilterParams(): [ProductFilter, (patch: Partial<ProductFilter>) => void] {
  const [params, setParams] = useSearchParams();
  const status = params.get('status');
  const category = Number(params.get('category'));
  const filter: ProductFilter = {
    q: params.get('q') ?? '',
    categoryId: category > 0 ? category : null,
    status: isStatus(status) ? status : 'actual',
  };
  const update = (patch: Partial<ProductFilter>) => {
    const next = { ...filter, ...patch };
    const out = new URLSearchParams();
    if (next.q) out.set('q', next.q);
    if (next.categoryId) out.set('category', String(next.categoryId));
    if (next.status !== ('actual' satisfies StatusFilter)) out.set('status', next.status);
    setParams(out, { replace: true });
  };
  return [filter, update];
}

export function ProductsPage() {
  const t = useT();
  const [today] = useState(() => new Date());
  const [filter, setFilter] = useFilterParams();
  const products = useProducts();
  const viewerId = useSession().data?.id;
  const shown = filterProducts(products.data ?? [], filter, today).sort(byExpiry);

  return (
    <div className={s.page}>
      <PageHeader
        title={t('products.title')}
        subtitle={products.data ? t('products.subtitle', { count: shown.length }) : undefined}
        action={
          <Button variant='primary' icon='plus' onClick={() => openProductEditor()}>
            {t('product.add')}
          </Button>
        }
      />
      <ProductFilters value={filter} onChange={setFilter} />
      {products.isPending ? (
        <Skeleton height='24rem' />
      ) : products.isError ? (
        <EmptyState icon='alert' title={t('state.error')} action={<Button onClick={() => void products.refetch()}>{t('state.retry')}</Button>} />
      ) : shown.length === 0 ? (
        <EmptyState icon='search' title={t('products.empty')} text={t('products.emptyHint')} />
      ) : (
        <ProductsTable products={shown} today={today} viewerId={viewerId} />
      )}
    </div>
  );
}
