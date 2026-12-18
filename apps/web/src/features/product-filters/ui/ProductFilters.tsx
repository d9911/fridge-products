import { useCategories } from '@/entities/category';
import { STATUS_FILTERS, type ProductFilter, type StatusFilter } from '@/entities/product';
import { useT, type MessageKey } from '@/shared/i18n';
import { Icon, Segmented, SelectField } from '@/shared/ui';

import s from './ProductFilters.module.scss';

const STATUS_LABEL = { actual: 'filter.actual', soon: 'filter.soon', expired: 'filter.expired', all: 'filter.all' } as const satisfies Record<
  StatusFilter,
  MessageKey
>;

type Props = { value: ProductFilter; onChange: (patch: Partial<ProductFilter>) => void };

/** Search by name and by category (TZ R4), plus the freshness status. */
export function ProductFilters({ value, onChange }: Props) {
  const t = useT();
  const categories = useCategories().data ?? [];
  return (
    <div className={s.bar}>
      <label className={s.search}>
        <Icon name='search' size={18} />
        <span className='visually-hidden'>{t('filter.search')}</span>
        <input type='search' value={value.q} placeholder={t('filter.search')} onChange={(e) => onChange({ q: e.target.value })} />
      </label>
      <SelectField
        label={t('product.category')}
        hideLabel
        className={s.category}
        value={value.categoryId ?? ''}
        onChange={(e) => onChange({ categoryId: e.target.value ? Number(e.target.value) : null })}
      >
        <option value=''>{t('filter.allCategories')}</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </SelectField>
      <Segmented
        label={t('filter.status')}
        value={value.status}
        onChange={(status) => onChange({ status })}
        options={STATUS_FILTERS.map((v) => ({ value: v, label: t(STATUS_LABEL[v]) }))}
      />
    </div>
  );
}
